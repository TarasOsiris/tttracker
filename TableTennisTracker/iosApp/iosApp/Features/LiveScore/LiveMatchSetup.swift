import Shared
import SwiftUI

struct LiveMatchSetup: View {
    let opponents: [Opponent]
    let onStart: (
        _ opponentName: String, _ opponent: Opponent?, _ bestOf: Int, _ pointsPerGame: Int, _ firstServer: MatchSide
    ) -> Void

    @State private var opponentName = ""
    @State private var chosenOpponent: Opponent?
    @State private var bestOf = Int(LiveMatchFormat.companion.DEFAULT_BEST_OF)
    @State private var pointsPerGame = Int(LiveMatchFormat.companion.DEFAULT_POINTS_PER_GAME)
    @State private var firstServer = MatchSide.me

    var body: some View {
        Form {
            Section {
                OpponentNameRows(
                    title: L.liveScoreOpponentOptional,
                    name: $opponentName,
                    suggestions: opponents.suggestions(for: opponentName)
                ) { opponent in
                    opponentName = opponent.name
                    chosenOpponent = opponent
                }
            }
            choiceSection(L.liveScoreFirstServe, selection: $firstServer, choices: [.me, .opponent]) { side in
                side == .me ? L.labelMe : opponentName.nilIfBlank ?? L.labelOpponent
            }
            choiceSection(
                L.liveScoreBestOf,
                selection: $bestOf,
                choices: LiveMatchFormat.companion.BEST_OF_CHOICES.map(\.intValue)
            ) { $0.formatted() }
            choiceSection(
                L.liveScorePointsPerGame,
                selection: $pointsPerGame,
                choices: LiveMatchFormat.companion.POINTS_CHOICES.map(\.intValue)
            ) { $0.formatted() }
        }
        .safeAreaInset(edge: .bottom) {
            Button {
                let opponent = chosenOpponent?.name == opponentName ? chosenOpponent : nil
                onStart(opponentName, opponent, bestOf, pointsPerGame, firstServer)
            } label: {
                Text(L.liveScoreStart).frame(maxWidth: .infinity)
            }
            .buttonStyle(.borderedProminent)
            .controlSize(.large)
            .padding(.horizontal, 20)
            .padding(.vertical, 12)
            .accessibilityIdentifier("liveScore.start")
        }
    }

    private func choiceSection<Choice: Hashable>(
        _ title: String,
        selection: Binding<Choice>,
        choices: [Choice],
        label: @escaping (Choice) -> String
    ) -> some View {
        Section(title) {
            Picker(title, selection: selection) {
                ForEach(choices, id: \.self) { Text(label($0)).tag($0) }
            }
            .pickerStyle(.segmented)
            .labelsHidden()
        }
    }
}
