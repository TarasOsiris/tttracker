import Shared
import SwiftUI

/// A match scored point by point: its setup, the scoreboard, then the result to save.
struct LiveScoreScreen: View {
    let onClose: () -> Void

    /// Called once the match is in the journal, with whether that made a new session.
    let onSaved: (Bool) -> Void

    @StateModel private var model = LiveScoreModel()
    @State private var isEnded = false
    @State private var isDiscarding = false
    @State private var saveTarget: LiveMatchSaveTarget?

    var body: some View {
        NavigationStack {
            content
                .navigationBarTitleDisplayMode(.inline)
                .toolbar {
                    ToolbarItem(placement: .cancellationAction) {
                        CloseButton(action: onClose).accessibilityIdentifier("liveScore.close")
                    }
                }
        }
        .accessibilityIdentifier("screen.liveScore")
        .sheet(item: $saveTarget) { target in
            SessionFormScreen(sessionId: target.sessionId, day: target.day, isFromLiveMatch: true) {
                onSaved(target.sessionId == nil)
            }
        }
        .alert(L.liveScoreDiscardTitle, isPresented: $isDiscarding) {
            Button(L.liveScoreDiscard, role: .destructive) {
                model.discard()
                onClose()
            }
            .accessibilityIdentifier("liveScore.discardConfirm")
            Button(L.actionCancel, role: .cancel) {}
        } message: {
            Text(L.liveScoreDiscardMessage)
        }
    }

    @ViewBuilder private var content: some View {
        if let match = model.match {
            if isEnded || match.score.winner != nil {
                LiveMatchResult(
                    match: match,
                    opponents: model.opponents,
                    onOpponentChange: model.setOpponent,
                    onSave: save,
                    onKeepPlaying: keepPlaying,
                    onDiscard: { isDiscarding = true }
                )
                .navigationTitle(L.liveScoreTitle)
            } else {
                LiveScoreboard(match: match, onPoint: model.addPoint, onUndo: model.undo, onSwap: model.swapSides)
                    .navigationTitle(L.liveScoreGameFormat(match.score.finishedGames.count + 1))
                    .toolbar {
                        ToolbarItem(placement: .topBarTrailing) {
                            Button(L.liveScoreEndMatch) { isEnded = true }
                                .accessibilityIdentifier("liveScore.end")
                        }
                    }
            }
        } else {
            LiveMatchSetup(opponents: model.opponents, onStart: model.start)
                .navigationTitle(L.liveScoreTitle)
        }
    }

    private func save() {
        Task { saveTarget = await model.saveTarget() }
    }

    private func keepPlaying() {
        isEnded = false
        if model.match?.score.winner != nil { model.undo() }
    }
}
