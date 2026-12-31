import Foundation
import Shared

/// View-facing training session.
struct SessionItem: Identifiable, Hashable {
    let id: String
    let day: Date
    let createdAt: Int64
    let durationMinutes: Int
    let kind: SessionKind?
    let rpe: Int
    let notes: String?
    let matches: [MatchItem]
    let healthWorkoutId: String?

    var title: String { kind?.label ?? L.sessionDefaultTitle }

    /// "Alex 3 - 1 · Maria 0 - 3", or `nil` for a session without matches. Each part is isolated, because
    /// Arabic digits beside a Latin name would otherwise swap the two sides of a score.
    var matchResults: String? {
        matches.map { "\(isolated($0.opponentName)) \(isolated($0.scoreText))" }.joined(separator: " · ").nilIfBlank
    }

    private func isolated(_ text: String) -> String { "\u{2068}\(text)\u{2069}" }
}

extension SessionItem {
    init?(_ model: TrainingSession) {
        guard let day = model.date.sessionDay else { return nil }
        id = model.id.stringId
        self.day = day
        createdAt = model.createdAt
        durationMinutes = Int(model.durationMinutes)
        kind = SessionKind(model.sessionType)
        rpe = Int(model.rpe)
        notes = model.notes?.nilIfBlank
        matches = model.matches.map(MatchItem.init)
        healthWorkoutId = model.healthWorkoutId
    }
}
