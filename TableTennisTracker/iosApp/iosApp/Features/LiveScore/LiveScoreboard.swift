import Shared
import SwiftUI

/// Two halves of the screen, one for each player: a tap anywhere on a half gives that player the point.
struct LiveScoreboard: View {
    let match: LiveMatch
    let onPoint: (MatchSide) -> Void
    let onUndo: () -> Void
    let onSwap: () -> Void

    private var isSwapped: Bool { match.isSwapped }
    private var sides: [MatchSide] { isSwapped ? [.opponent, .me] : [.me, .opponent] }

    var body: some View {
        GeometryReader { geometry in
            let isLandscape = geometry.size.width > geometry.size.height
            let layout = isLandscape ? AnyLayout(HStackLayout(spacing: 8)) : AnyLayout(VStackLayout(spacing: 8))
            layout {
                panel(for: sides[0])
                controls(isLandscape: isLandscape)
                panel(for: sides[1])
            }
        }
        .padding(8)
        .sensoryFeedback(.impact, trigger: match.points)
        .onAppear { UIApplication.shared.isIdleTimerDisabled = true }
        .onDisappear { UIApplication.shared.isIdleTimerDisabled = false }
    }

    private func panel(for side: MatchSide) -> some View {
        LiveScoreSidePanel(match: match, side: side) { onPoint(side) }
    }

    @ViewBuilder private func controls(isLandscape: Bool) -> some View {
        if isLandscape {
            VStack(spacing: 12) {
                finishedGames
                undoButton
                swapButton(systemImage: "arrow.left.arrow.right")
            }
            .frame(width: 136)
        } else {
            HStack(spacing: 12) {
                finishedGames.frame(maxWidth: .infinity, alignment: .leading)
                swapButton(systemImage: "arrow.up.arrow.down")
                undoButton
            }
            .padding(.horizontal, 8)
        }
    }

    private var finishedGames: some View {
        Text(match.score.finishedGames.map { game in
            isSwapped ? "\(game.opponents)–\(game.mine)" : "\(game.mine)–\(game.opponents)"
        }.joined(separator: "   "))
        .font(.headline)
        .monospacedDigit()
        .minimumScaleFactor(0.7)
    }

    private var undoButton: some View {
        Button(L.liveScoreUndo, systemImage: "arrow.uturn.backward", action: onUndo)
            .buttonStyle(.bordered)
            .controlSize(.large)
            .lineLimit(1)
            .minimumScaleFactor(0.7)
            .disabled(match.points.isEmpty)
            .accessibilityIdentifier("liveScore.undo")
    }

    private func swapButton(systemImage: String) -> some View {
        Button(L.liveScoreSwapSides, systemImage: systemImage, action: onSwap)
            .labelStyle(.iconOnly)
            .buttonStyle(.bordered)
            .controlSize(.large)
    }
}

private struct LiveScoreSidePanel: View {
    let match: LiveMatch
    let side: MatchSide
    let action: () -> Void

    private var isMine: Bool { side == .me }
    private var isServing: Bool { match.score.server == side }
    private var points: Int { Int(match.score.currentGame.of(side: side)) }
    private var games: Int { Int(match.score.games(side: side)) }

    var body: some View {
        Button(action: action) {
            VStack(spacing: 0) {
                HStack(spacing: 8) {
                    Text(match.name(of: side)).font(.title2.weight(.semibold)).lineLimit(1)
                    if isServing { serveTag }
                    Spacer(minLength: 0)
                }
                Text(points, format: .integer)
                    .font(.system(size: 200, weight: .bold, design: .rounded))
                    .monospacedDigit()
                    .lineLimit(1)
                    .minimumScaleFactor(0.2)
                    .contentTransition(.numericText(value: Double(points)))
                    .animation(.snappy(duration: 0.2), value: points)
                    .frame(maxWidth: .infinity, maxHeight: .infinity)
                HStack {
                    Spacer()
                    Text(games, format: .integer).font(.largeTitle.weight(.semibold)).monospacedDigit()
                }
            }
            .padding(16)
            .background(background, in: RoundedRectangle(cornerRadius: 28))
            .contentShape(RoundedRectangle(cornerRadius: 28))
        }
        .buttonStyle(.plain)
        .accessibilityElement(children: .ignore)
        .accessibilityLabel(match.name(of: side))
        .accessibilityValue(accessibilityValue)
        .accessibilityHint(L.liveScoreAddPoint)
        .accessibilityAddTraits(.isButton)
        .accessibilityIdentifier(isMine ? "liveScore.mySide" : "liveScore.opponentSide")
    }

    private var background: AnyShapeStyle {
        isMine ? AnyShapeStyle(.tint.opacity(0.22)) : AnyShapeStyle(Color(.secondarySystemFill))
    }

    private var serveTag: some View {
        Text(L.liveScoreServe)
            .font(.subheadline.weight(.semibold))
            .lineLimit(1)
            .foregroundStyle(Color(.systemBackground))
            .padding(.horizontal, 10)
            .padding(.vertical, 4)
            .background(Color.primary, in: Capsule())
    }

    private var accessibilityValue: String {
        let parts = [points.formatted(), L.liveScoreGamesWonFormat(games)] + (isServing ? [L.liveScoreServe] : [])
        return parts.joined(separator: ", ")
    }
}
