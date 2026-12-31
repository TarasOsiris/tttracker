package xyz.tleskiv.tt.service.impl

import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.getAndUpdate
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch
import kotlinx.datetime.TimeZone
import kotlinx.datetime.toLocalDateTime
import xyz.tleskiv.tt.data.model.TrainingSession
import xyz.tleskiv.tt.di.components.AnalyticsService
import xyz.tleskiv.tt.livematch.LiveMatch
import xyz.tleskiv.tt.livematch.LiveMatchFormat
import xyz.tleskiv.tt.livematch.MatchSide
import xyz.tleskiv.tt.model.mappers.toPendingMatch
import xyz.tleskiv.tt.repo.MetadataRepository
import xyz.tleskiv.tt.service.LiveMatchDraft
import xyz.tleskiv.tt.service.LiveMatchService
import xyz.tleskiv.tt.service.OpponentService
import xyz.tleskiv.tt.service.TrainingSessionService
import xyz.tleskiv.tt.util.catchingFailures
import xyz.tleskiv.tt.util.ext.day
import kotlin.math.ceil
import kotlin.time.Clock
import kotlin.time.Instant
import kotlin.uuid.Uuid

class LiveMatchServiceImpl(
	private val metadataRepository: MetadataRepository,
	private val sessionService: TrainingSessionService,
	private val opponentService: OpponentService,
	private val analyticsService: AnalyticsService,
	scope: CoroutineScope,
	private val clock: Clock = Clock.System
) : LiveMatchService {

	private val _match = MutableStateFlow<LiveMatch?>(null)
	override val match: StateFlow<LiveMatch?> = _match.asStateFlow()

	init {
		scope.launch {
			// A failed read leaves both null, so the stored match is not mistaken for a discarded one and deleted.
			var stored = catchingFailures(null) { readStored() }
			val unsaved = stored?.takeUnless { catchingFailures(false) { isInJournal(it) } }
			_match.update { it ?: unsaved }
			_match.collect { match ->
				if (match == stored) return@collect
				catchingFailures(Unit) {
					store(match)
					stored = match
				}
			}
		}
	}

	override fun start(opponentName: String, opponentId: Uuid?, format: LiveMatchFormat, firstServer: MatchSide) {
		val now = clock.now()
		_match.value = LiveMatch(
			id = Uuid.random().toString(),
			opponentName = opponentName.trim(),
			opponentId = opponentId,
			format = format,
			firstServer = firstServer,
			startedAt = now
		)
		analyticsService.capture("live_match_started", format.properties())
	}

	override fun addPoint(side: MatchSide) {
		val now = clock.now()
		val before = _match.getAndUpdate { it?.withPoint(side, now) } ?: return
		val after = before.withPoint(side, now)
		if (before.score.winner == null && after.score.winner != null) {
			analyticsService.capture("live_match_completed", after.format.properties())
		}
	}

	override fun undo() = _match.update { it?.withoutLastPoint() }

	override fun swapSides() = _match.update { it?.copy(isSwapped = !it.isSwapped) }

	override fun setOpponent(name: String, id: Uuid?) = _match.update { it?.withOpponent(name, id) }

	override fun discard() {
		val discarded = _match.getAndUpdate { null } ?: return
		analyticsService.capture("live_match_discarded", mapOf("points" to discarded.points.length))
	}

	override suspend fun draft(): LiveMatchDraft? {
		val match = _match.value ?: return null
		val name = match.opponentName.trim()
		val opponents = opponentService.getAllOpponents()
		val opponent = opponents.firstOrNull { it.id == match.opponentId }
			?: opponents.firstOrNull { it.name.equals(name, ignoreCase = true) }
		val date = match.lastPointAt.toLocalDateTime(TimeZone.currentSystemDefault()).date
		val session = sessionService.getAllSessions()
			.filter { it.isMatchSession && it.day == date }
			.maxByOrNull { it.createdAt }
		return LiveMatchDraft(match.toPendingMatch(opponent), date, match.sessionMinutes(), session?.id)
	}

	override fun sessionSaved(matchIds: List<String>) {
		val saved = _match.value?.takeIf { it.id in matchIds } ?: return
		_match.value = null
		analyticsService.capture("live_match_saved", saved.format.properties() + ("games" to saved.score.finishedGames.size))
	}

	/** The app can close between storing the session and dropping the live match, which then must not come back. */
	private suspend fun isInJournal(match: LiveMatch): Boolean =
		sessionService.getAllSessions().any { session -> session.matches.any { it.id.toString() == match.id } }

	private suspend fun readStored(): LiveMatch? {
		val stored = metadataRepository.getValues(ALL_KEYS)
		return LiveMatch(
			id = stored[KEY_ID] ?: return null,
			opponentName = stored[KEY_OPPONENT].orEmpty(),
			opponentId = stored[KEY_OPPONENT_ID]?.let(Uuid::parseOrNull),
			format = LiveMatchFormat(
				bestOf = stored[KEY_BEST_OF]?.toIntOrNull() ?: return null,
				pointsPerGame = stored[KEY_POINTS_PER_GAME]?.toIntOrNull() ?: return null
			),
			firstServer = stored[KEY_FIRST_SERVER]?.singleOrNull()?.let(MatchSide::fromCode) ?: return null,
			startedAt = stored[KEY_STARTED_AT]?.toInstant() ?: return null,
			points = stored[KEY_POINTS].orEmpty(),
			pointSeconds = stored[KEY_POINT_SECONDS].orEmpty().split(',').mapNotNull { it.toLongOrNull() },
			isSwapped = stored[KEY_IS_SWAPPED].toBoolean()
		)
	}

	private suspend fun store(match: LiveMatch?) {
		if (match == null) return metadataRepository.update(deletedKeys = ALL_KEYS)
		metadataRepository.update(
			mapOf(
				KEY_ID to match.id,
				KEY_OPPONENT to match.opponentName,
				KEY_OPPONENT_ID to match.opponentId?.toString().orEmpty(),
				KEY_BEST_OF to match.format.bestOf.toString(),
				KEY_POINTS_PER_GAME to match.format.pointsPerGame.toString(),
				KEY_FIRST_SERVER to match.firstServer.code.toString(),
				KEY_STARTED_AT to match.startedAt.toEpochMilliseconds().toString(),
				KEY_POINTS to match.points,
				KEY_POINT_SECONDS to match.pointSeconds.joinToString(","),
				KEY_IS_SWAPPED to match.isSwapped.toString()
			)
		)
	}

	private fun LiveMatchFormat.properties(): Map<String, Any> =
		mapOf("best_of" to bestOf, "points_per_game" to pointsPerGame)

	private val TrainingSession.isMatchSession: Boolean
		get() = matches.isNotEmpty() || sessionType?.isMatchBased == true

	private fun LiveMatch.sessionMinutes(): Int {
		val minutes = playedTime.inWholeSeconds / 60.0
		return (ceil(minutes / DURATION_STEP) * DURATION_STEP).toInt().coerceIn(MIN_DURATION, MAX_DURATION)
	}

	private fun String.toInstant(): Instant? = toLongOrNull()?.let(Instant::fromEpochMilliseconds)

	private companion object {
		const val KEY_ID = "live_match.id"
		const val KEY_OPPONENT = "live_match.opponent"
		const val KEY_OPPONENT_ID = "live_match.opponent_id"
		const val KEY_BEST_OF = "live_match.best_of"
		const val KEY_POINTS_PER_GAME = "live_match.points_per_game"
		const val KEY_FIRST_SERVER = "live_match.first_server"
		const val KEY_STARTED_AT = "live_match.started_at"
		const val KEY_POINTS = "live_match.points"
		const val KEY_POINT_SECONDS = "live_match.point_seconds"
		const val KEY_IS_SWAPPED = "live_match.is_swapped"

		val ALL_KEYS = listOf(
			KEY_ID, KEY_OPPONENT, KEY_OPPONENT_ID, KEY_BEST_OF, KEY_POINTS_PER_GAME,
			KEY_FIRST_SERVER, KEY_STARTED_AT, KEY_POINTS, KEY_POINT_SECONDS, KEY_IS_SWAPPED
		)

		/** Steps and limits of the session form's duration slider. */
		const val DURATION_STEP = 5
		const val MIN_DURATION = 10
		const val MAX_DURATION = 300
	}
}
