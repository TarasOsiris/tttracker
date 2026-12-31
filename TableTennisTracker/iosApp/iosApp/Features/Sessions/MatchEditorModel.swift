import Foundation
import Observation
import Shared

@MainActor
@Observable
final class MatchEditorModel {
    var opponentName: String
    var myGamesWon: Int
    var opponentGamesWon: Int
    var isDoubles: Bool
    var isRanked: Bool
    var competition: Competition?
    var notes: String

    private(set) var opponents: [Opponent] = []

    let isEditing: Bool

    @ObservationIgnored private let id: String
    @ObservationIgnored private var opponentId: String?
    @ObservationIgnored private let subscriptions = FlowSubscriptions()

    var canSave: Bool { !opponentName.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty }

    var suggestions: [Opponent] { opponents.suggestions(for: opponentName) }

    init(editing match: PendingMatch?, opponents service: any OpponentService = Services.opponents) {
        isEditing = match != nil
        id = match?.id ?? UUID().uuidString
        opponentId = match?.opponentId
        opponentName = match?.opponentName ?? ""
        myGamesWon = match?.myGamesWon ?? 0
        opponentGamesWon = match?.opponentGamesWon ?? 0
        isDoubles = match?.isDoubles ?? false
        isRanked = match?.isRanked ?? false
        competition = match?.competition
        notes = match?.notes ?? ""

        subscriptions.insert(
            KotlinFlow.observe(service.allOpponents, as: [Shared.Opponent].self) { [weak self] all in
                self?.opponents = all.map(Opponent.init)
            }
        )
    }

    /// Picking a suggestion links the match to that opponent; typing over it unlinks again, so a new
    /// name is created rather than silently retargeting the previous opponent.
    func choose(_ opponent: Opponent) {
        opponentName = opponent.name
        opponentId = opponent.id
    }

    func nameChanged() {
        guard let opponentId, let linked = opponents.first(where: { $0.id == opponentId }) else { return }
        if linked.name != opponentName { self.opponentId = nil }
    }

    func result() -> PendingMatch {
        PendingMatch(
            id: id,
            opponentName: opponentName.trimmingCharacters(in: .whitespacesAndNewlines),
            opponentId: opponentId,
            myGamesWon: myGamesWon,
            opponentGamesWon: opponentGamesWon,
            isDoubles: isDoubles,
            isRanked: isRanked,
            competition: competition,
            notes: notes.nilIfBlank
        )
    }
}
