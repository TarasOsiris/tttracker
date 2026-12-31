package xyz.tleskiv.tt.previews.fakes

import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import xyz.tleskiv.tt.data.model.Opponent
import xyz.tleskiv.tt.livematch.LiveMatch
import xyz.tleskiv.tt.livematch.LiveMatchFormat
import xyz.tleskiv.tt.livematch.MatchSide
import xyz.tleskiv.tt.service.LiveMatchDraft
import xyz.tleskiv.tt.viewmodel.livematch.LiveScoreScreenViewModel
import kotlin.time.Clock
import kotlin.uuid.Uuid

class FakeLiveScoreScreenViewModel(match: LiveMatch? = sampleMatch()) : LiveScoreScreenViewModel() {
	override val match: StateFlow<LiveMatch?> = MutableStateFlow(match)
	override val opponents: StateFlow<List<Opponent>> = MutableStateFlow(emptyList())

	override fun start(opponentName: String, opponentId: Uuid?, format: LiveMatchFormat, firstServer: MatchSide) {}
	override fun addPoint(side: MatchSide) {}
	override fun undo() {}
	override fun swapSides() = Unit
	override fun setOpponent(name: String, id: Uuid?) = Unit
	override fun discard() {}
	override fun prepareSave(onReady: (LiveMatchDraft) -> Unit) {}

	companion object {
		private val wonGame = "MO".repeat(7) + "MMMM"
		private val lostGame = "MO".repeat(9) + "OO"
		private const val OPEN_GAME = "MMOMMOMOMM"

		fun sampleMatch() = match(wonGame + lostGame + OPEN_GAME)
		fun wonMatch() = match(wonGame + lostGame + wonGame + wonGame)

		private fun match(points: String) = LiveMatch(
			id = "preview",
			opponentName = "Maria Schmidt",
			format = LiveMatchFormat(),
			firstServer = MatchSide.ME,
			startedAt = Clock.System.now(),
			points = points
		)
	}
}
