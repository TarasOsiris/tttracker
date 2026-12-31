package xyz.tleskiv.tt.viewmodel.livematch

import kotlinx.coroutines.flow.StateFlow
import xyz.tleskiv.tt.data.model.Opponent
import xyz.tleskiv.tt.livematch.LiveMatch
import xyz.tleskiv.tt.livematch.LiveMatchFormat
import xyz.tleskiv.tt.livematch.MatchSide
import xyz.tleskiv.tt.service.LiveMatchDraft
import xyz.tleskiv.tt.viewmodel.ViewModelBase
import kotlin.uuid.Uuid

abstract class LiveScoreScreenViewModel : ViewModelBase() {
	abstract val match: StateFlow<LiveMatch?>
	abstract val opponents: StateFlow<List<Opponent>>

	abstract fun start(opponentName: String, opponentId: Uuid?, format: LiveMatchFormat, firstServer: MatchSide)

	abstract fun addPoint(side: MatchSide)

	abstract fun undo()

	abstract fun swapSides()

	abstract fun setOpponent(name: String, id: Uuid?)

	abstract fun discard()

	/** Finds the session this match belongs to, for the caller to open its form. */
	abstract fun prepareSave(onReady: (LiveMatchDraft) -> Unit)
}
