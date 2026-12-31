import Shared
import SwiftUI

/// The end of a match: the score, the opponent's name the journal needs, and what to do with it.
struct LiveMatchResult: View {
    let match: LiveMatch
    let opponents: [Opponent]
    let onOpponentChange: (String, Opponent?) -> Void
    let onSave: () -> Void
    let onKeepPlaying: () -> Void
    let onDiscard: () -> Void

    private var hint: String? {
        if !match.score.hasResult { return L.liveScoreLevelHint }
        return match.opponentName.nilIfBlank == nil ? L.liveScoreNameHint : nil
    }

    private var headline: String {
        switch match.score.winner {
        case .me: L.liveScoreYouWon
        case .opponent: L.liveScoreOpponentWon(match.name(of: .opponent))
        default: L.liveScoreMatchEnded
        }
    }

    private var name: Binding<String> {
        Binding(get: { match.opponentName }, set: { onOpponentChange($0, nil) })
    }

    var body: some View {
        Form {
            Section {
                VStack(spacing: 8) {
                    Text(headline).font(.title2.weight(.semibold)).multilineTextAlignment(.center)
                    Text(match.gamesText).font(.system(size: 64, weight: .bold, design: .rounded)).monospacedDigit()
                    if !match.score.finishedGames.isEmpty {
                        Text(match.gameScoresText()).font(.headline).foregroundStyle(.secondary).monospacedDigit()
                    }
                }
                .frame(maxWidth: .infinity)
                .accessibilityElement(children: .combine)
            }
            .listRowBackground(Color.clear)

            Section {
                OpponentNameRows(name: name, suggestions: opponents.suggestions(for: match.opponentName)) {
                    onOpponentChange($0.name, $0)
                }
            } footer: {
                if let hint { Text(hint) }
            }

            Section {
                Button(action: onSave) {
                    Text(L.liveScoreSave).fontWeight(.semibold).frame(maxWidth: .infinity)
                }
                .disabled(hint != nil)
                .accessibilityIdentifier("liveScore.save")
                Button(action: onKeepPlaying) {
                    Text(match.score.winner == nil ? L.liveScoreKeepPlaying : L.liveScoreUndo)
                        .frame(maxWidth: .infinity)
                }
                Button(role: .destructive, action: onDiscard) {
                    Text(L.liveScoreDiscard).frame(maxWidth: .infinity)
                }
                .accessibilityIdentifier("liveScore.discard")
            }
        }
    }
}
