package xyz.tleskiv.tt.viewmodel.impl.livematch

import androidx.lifecycle.viewModelScope
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch
import xyz.tleskiv.tt.data.model.Opponent
import xyz.tleskiv.tt.livematch.LiveMatch
import xyz.tleskiv.tt.livematch.LiveMatchFormat
import xyz.tleskiv.tt.livematch.MatchSide
import xyz.tleskiv.tt.service.LiveMatchDraft
import xyz.tleskiv.tt.service.LiveMatchService
import xyz.tleskiv.tt.service.OpponentService
import xyz.tleskiv.tt.viewmodel.livematch.LiveScoreScreenViewModel
import kotlin.uuid.Uuid

class LiveScoreScreenViewModelImpl(
	private val liveMatchService: LiveMatchService,
	opponentService: OpponentService
) : LiveScoreScreenViewModel() {

	override val match: StateFlow<LiveMatch?> = liveMatchService.match

	override val opponents: StateFlow<List<Opponent>> = opponentService.allOpponents
		.stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), emptyList())

	override fun start(opponentName: String, opponentId: Uuid?, format: LiveMatchFormat, firstServer: MatchSide) =
		liveMatchService.start(opponentName, opponentId, format, firstServer)

	override fun addPoint(side: MatchSide) = liveMatchService.addPoint(side)

	override fun undo() = liveMatchService.undo()

	override fun swapSides() = liveMatchService.swapSides()

	override fun setOpponent(name: String, id: Uuid?) = liveMatchService.setOpponent(name, id)

	override fun discard() = liveMatchService.discard()

	override fun prepareSave(onReady: (LiveMatchDraft) -> Unit) {
		viewModelScope.launch { liveMatchService.draft()?.let(onReady) }
	}
}
