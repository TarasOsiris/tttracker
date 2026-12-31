import Shared

extension LiveMatch {
    func name(of side: MatchSide) -> String {
        side == .me ? L.labelMe : opponentName.nilIfBlank ?? L.labelOpponent
    }

    var gamesText: String { L.matchScoreFormat(Int(score.myGames), Int(score.opponentGames)) }

    /// "Anna · 1 - 0 · 7 - 5": the opponent, the games, and the points of the game under way.
    var summaryText: String {
        let points = L.matchScoreFormat(Int(score.currentGame.mine), Int(score.currentGame.opponents))
        let parts = [name(of: .opponent), gamesText] + (score.winner == nil ? [points] : [])
        return parts.joined(separator: " · ")
    }
}
