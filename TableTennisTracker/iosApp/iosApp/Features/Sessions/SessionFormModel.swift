import Foundation
import Observation
import Shared

/// Backs both creating and editing a session, the way `CreateSessionScreenViewModel.InputData` is
/// shared between the two Compose screens.
@MainActor
@Observable
final class SessionFormModel {
    /// `VALID_DURATION_RANGE` is private to the Kotlin ViewModel, so it is restated rather than read.
    static let durationRange = 10...300
    static let durationSliderRange = Double(durationRange.lowerBound)...Double(durationRange.upperBound)
    static let notesLimit = 1000

    var day: Date

    /// Stored as `Double` because both are driven by a `Slider`, which only binds to a floating
    /// point value. Keeping the conversion here rather than in a binding built in the view body
    /// leaves the form with nothing but layout in it.
    var duration = 60.0
    var intensity = 5.0

    var kind: SessionKind = .technique
    var notes = ""
    var matches: [PendingMatch] = []

    /// The Apple Health workout a new session was imported from, linked to it on save.
    private(set) var healthWorkout: HealthWorkout?

    /// Whether the session being edited is linked to a workout, which keeps its values out of analytics.
    @ObservationIgnored private var isLinkedToHealth = false

    /// A match session is mostly its matches, so the form asks for them right after the type.
    var putsMatchesFirst: Bool { kind.kotlin.isMatchBased }

    var durationMinutes: Int { Int(duration.rounded()) }
    var rpe: Int { Int(intensity.rounded()) }

    private(set) var isLoading: Bool

    /// Set by the first Save, so a double tap cannot add the session (and its matches) twice.
    private(set) var isSaving = false

    /// The last action that did not go through, if it has not been dismissed yet.
    var failure: OperationFailure?

    let isEditing: Bool

    /// Linking an existing session is done from its details, so only a new one imports. A scored match
    /// already brings its day and duration, and the form shows it first.
    var canImportFromHealth: Bool { !isEditing && !isFromLiveMatch && health.isAvailable }

    var canSave: Bool { Self.durationRange.contains(durationMinutes) && !isSaving }

    @ObservationIgnored private let editing: KotlinUuid?
    @ObservationIgnored private let sessions: any TrainingSessionService
    @ObservationIgnored private let defaults: any UserPreferencesService
    @ObservationIgnored private let analytics: any AnalyticsService
    @ObservationIgnored private let reviewPrompt: any ReviewPromptService
    @ObservationIgnored private let health: HealthStore
    @ObservationIgnored private let liveMatch: any LiveMatchService

    /// Whether the form opens with the match from the Live Score screen filled in.
    @ObservationIgnored private let isFromLiveMatch: Bool

    init(
        sessionId: String? = nil,
        day: Date = .now,
        isFromLiveMatch: Bool = false,
        sessions: any TrainingSessionService = Services.sessions,
        defaults: any UserPreferencesService = Services.sessionDefaults,
        analytics: any AnalyticsService = Services.analytics,
        reviewPrompt: any ReviewPromptService = Services.reviewPrompt,
        health: HealthStore = .shared,
        liveMatch: any LiveMatchService = Services.liveMatch
    ) {
        // Resolve the id once, so an unparseable one cannot fall through to the create path and add
        // a second session instead of editing the one that was tapped.
        editing = sessionId?.kotlinUuid
        isEditing = sessionId != nil
        isLoading = sessionId != nil || isFromLiveMatch
        self.day = day
        self.sessions = sessions
        self.defaults = defaults
        self.analytics = analytics
        self.reviewPrompt = reviewPrompt
        self.health = health
        self.liveMatch = liveMatch
        self.isFromLiveMatch = isFromLiveMatch
    }

    func load() async {
        defer { isLoading = false }
        await loadSession()
        guard isFromLiveMatch, let draft = try? await liveMatch.draft() else { return }
        if !isEditing {
            kind = .matchPlay
            duration = Double(draft.durationMinutes)
        }
        upsert(PendingMatch(draft.match))
    }

    private func loadSession() async {
        guard let editing else { return await seedFromDefaults() }
        if let session = try? await sessions.getSessionById(id: editing), let item = SessionItem(session) {
            day = item.day
            duration = Double(item.durationMinutes)
            kind = item.kind ?? .other
            intensity = Double(item.rpe)
            notes = item.notes ?? ""
            matches = item.matches.map(PendingMatch.init)
            isLinkedToHealth = item.healthWorkoutId != nil
        }
    }

    /// Returns `true` when the session was stored, so the sheet only dismisses on success.
    func save() async -> Bool {
        guard canSave, let dateTime = day.kotlinLocalDateTimeAtNoon else {
            if !isSaving { failure = OperationFailure() }
            return false
        }
        isSaving = true
        let matches = matches
        do {
            if let editing {
                // Always the full list: `editSession` updates the matches it is given by id, adds the
                // new ones and deletes the rest, so a partial list would drop matches.
                try await sessions.editSession(
                    id: editing,
                    dateTime: dateTime,
                    durationMinutes: Int32(durationMinutes),
                    rpe: Int32(rpe),
                    sessionType: kind.kotlin,
                    notes: notes.nilIfBlank,
                    matches: matches.map(\.input)
                )
                analytics.capture(event: "session_edited", properties: eventProperties(matchCount: matches.count))
            } else {
                _ = try await sessions.addSession(
                    dateTime: dateTime,
                    durationMinutes: Int32(durationMinutes),
                    rpe: Int32(rpe),
                    sessionType: kind.kotlin,
                    notes: notes.nilIfBlank,
                    matches: matches.map(\.input),
                    healthWorkoutId: healthWorkout?.id
                )
                analytics.capture(event: "session_created", properties: eventProperties(matchCount: matches.count))
                if healthWorkout != nil { analytics.capture(event: "health_workout_imported", properties: nil) }
                try? await reviewPrompt.recordSessionCreated()
            }
            liveMatch.sessionSaved(matchIds: matches.map(\.id))
            return true
        } catch {
            isSaving = false
            failure = OperationFailure(error)
            return false
        }
    }

    /// Fills the form from a workout: its day and length, and the effort rated on Apple Watch as RPE.
    func importWorkout(_ workout: HealthWorkout) async {
        healthWorkout = workout
        day = workout.start
        duration = ((Double(workout.durationMinutes) / 5).rounded() * 5).clamped(to: Self.durationSliderRange)
        if let effort = await health.effortScore(of: workout) {
            intensity = Double(effort).clamped(to: 1...10)
        }
    }

    func removeHealthWorkout() {
        healthWorkout = nil
    }

    func upsert(_ match: PendingMatch) {
        if let index = matches.firstIndex(where: { $0.id == match.id }) {
            matches[index] = match
        } else {
            matches.append(match)
        }
    }

    func remove(_ match: PendingMatch) {
        matches.removeAll { $0.id == match.id }
    }

    private func seedFromDefaults() async {
        guard let preferences = try? await defaults.getAllPreferences() else { return }
        duration = Double(preferences.defaultSessionDurationMinutes)
        intensity = Double(preferences.defaultRpe)
        kind = SessionKind(preferences.defaultSessionType) ?? .technique
        notes = preferences.defaultNotes
    }

    /// Built by `:core`, the same as the Kotlin ViewModels, so the PostHog funnels stay comparable
    /// and a linked session's health-derived duration and RPE never reach analytics on either.
    private func eventProperties(matchCount: Int) -> [String: Any] {
        SessionEventsKt.sessionEventProperties(
            sessionType: kind.kotlin,
            durationMinutes: Int32(durationMinutes),
            rpe: Int32(rpe),
            matchCount: Int32(matchCount),
            isLinkedToHealth: healthWorkout != nil || isLinkedToHealth
        )
    }
}

private extension Comparable {
    func clamped(to range: ClosedRange<Self>) -> Self { min(max(self, range.lowerBound), range.upperBound) }
}
