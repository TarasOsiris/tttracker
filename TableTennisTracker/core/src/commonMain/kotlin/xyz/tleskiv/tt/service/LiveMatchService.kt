package xyz.tleskiv.tt.service

import kotlinx.coroutines.flow.StateFlow
import kotlinx.datetime.LocalDate
import xyz.tleskiv.tt.livematch.LiveMatch
import xyz.tleskiv.tt.livematch.LiveMatchFormat
import xyz.tleskiv.tt.livematch.MatchSide
import xyz.tleskiv.tt.viewmodel.sessions.PendingMatch
import kotlin.uuid.Uuid

/**
 * The one match being scored point by point, if any. It is stored after every point, so it survives the system
 * closing the app, and it is dropped only once its session is saved or the user discards it.
 */
interface LiveMatchService {
	val match: StateFlow<LiveMatch?>

	/** [opponentId] is the opponent picked from the list, or null for a typed name. */
	fun start(opponentName: String, opponentId: Uuid?, format: LiveMatchFormat, firstServer: MatchSide)

	fun addPoint(side: MatchSide)

	fun undo()

	fun swapSides()

	fun setOpponent(name: String, id: Uuid?)

	fun discard()

	/** What the session form starts from, or null when no match is being scored. */
	suspend fun draft(): LiveMatchDraft?

	/** Call after a session is stored: drops the live match if [matchIds] has it. */
	fun sessionSaved(matchIds: List<String>)
}

data class LiveMatchDraft(
	val match: PendingMatch,
	val date: LocalDate,
	val durationMinutes: Int,
	/** A match session already logged on [date], which this match joins; null to create a session. */
	val sessionId: Uuid?
)
