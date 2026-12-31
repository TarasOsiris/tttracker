import Foundation
import Observation
import Shared

/// Backs the Live Score screen. The match itself lives in `:core`, which stores every point, so the
/// screen can close and come back to it at any time.
@MainActor
@Observable
final class LiveScoreModel {
    private(set) var match: LiveMatch?
    private(set) var opponents: [Opponent] = []

    @ObservationIgnored private let service: any LiveMatchService
    @ObservationIgnored private let subscriptions = FlowSubscriptions()

    init(
        service: any LiveMatchService = Services.liveMatch,
        opponents: any OpponentService = Services.opponents
    ) {
        self.service = service
        subscriptions.insert(
            KotlinFlow.observeOptional(service.match, as: LiveMatch.self) { [weak self] in self?.match = $0 }
        )
        subscriptions.insert(
            KotlinFlow.observe(opponents.allOpponents, as: [Shared.Opponent].self) { [weak self] all in
                self?.opponents = all.map(Opponent.init)
            }
        )
    }

    func start(opponentName: String, opponent: Opponent?, bestOf: Int, pointsPerGame: Int, firstServer: MatchSide) {
        service.start(
            opponentName: opponentName,
            opponentId: opponent?.id.kotlinUuid,
            format: LiveMatchFormat(bestOf: Int32(bestOf), pointsPerGame: Int32(pointsPerGame)),
            firstServer: firstServer
        )
    }

    func addPoint(_ side: MatchSide) { service.addPoint(side: side) }
    func undo() { service.undo() }
    func swapSides() { service.swapSides() }
    func setOpponent(_ name: String, _ opponent: Opponent?) { service.setOpponent(name: name, id: opponent?.id.kotlinUuid) }
    func discard() { service.discard() }

    /// The form to save the match with: a new session, or the match session already logged that day.
    func saveTarget() async -> LiveMatchSaveTarget? {
        guard let draft = try? await service.draft(), let day = draft.date.date else { return nil }
        return LiveMatchSaveTarget(sessionId: draft.sessionId?.stringId, day: day)
    }
}

struct LiveMatchSaveTarget: Identifiable {
    let sessionId: String?
    let day: Date

    var id: Date { day }
}
