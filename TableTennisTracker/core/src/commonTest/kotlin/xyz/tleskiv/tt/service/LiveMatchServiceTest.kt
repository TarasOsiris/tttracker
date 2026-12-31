package xyz.tleskiv.tt.service

import io.kotest.matchers.maps.shouldBeEmpty
import io.kotest.matchers.shouldBe
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.flowOf
import kotlinx.coroutines.runBlocking
import kotlinx.datetime.LocalDateTime
import kotlinx.datetime.TimeZone
import kotlinx.datetime.atStartOfDayIn
import kotlinx.datetime.toLocalDateTime
import xyz.tleskiv.tt.data.model.Match
import xyz.tleskiv.tt.data.model.Opponent
import xyz.tleskiv.tt.data.model.TrainingSession
import xyz.tleskiv.tt.data.model.enums.Handedness
import xyz.tleskiv.tt.data.model.enums.PlayingStyle
import xyz.tleskiv.tt.data.model.enums.SessionType
import xyz.tleskiv.tt.livematch.LiveMatchFormat
import xyz.tleskiv.tt.livematch.MatchSide
import xyz.tleskiv.tt.service.impl.LiveMatchServiceImpl
import kotlin.test.AfterTest
import kotlin.test.Test
import kotlin.time.Duration.Companion.days
import kotlin.time.Duration.Companion.hours
import kotlin.time.Duration.Companion.minutes
import kotlin.time.Instant
import kotlin.uuid.Uuid

private class StoredSessions(private val sessions: List<TrainingSession>) : TrainingSessionService {
	override val allSessions: Flow<List<TrainingSession>> = flowOf(sessions)
	override suspend fun getAllSessions() = sessions
	override suspend fun getSessionById(id: Uuid) = sessions.firstOrNull { it.id == id }
	override suspend fun addSession(
		dateTime: LocalDateTime, durationMinutes: Int, rpe: Int, sessionType: SessionType?,
		notes: String?, matches: List<MatchInput>, healthWorkoutId: String?
	): Uuid = Uuid.random()

	override suspend fun editSession(
		id: Uuid, dateTime: LocalDateTime, durationMinutes: Int, rpe: Int,
		sessionType: SessionType?, notes: String?, matches: List<MatchInput>?
	) = Unit

	override suspend fun setHealthWorkout(id: Uuid, workoutId: String?) = Unit
	override suspend fun deleteSession(id: Uuid) = Unit
	override suspend fun deleteAllSessions() = Unit
}

private class StoredOpponents(private val opponents: List<Opponent>) : OpponentService {
	override val allOpponents: Flow<List<Opponent>> = flowOf(opponents)
	override suspend fun getAllOpponents() = opponents
	override suspend fun getOpponentById(id: Uuid) = opponents.firstOrNull { it.id == id }
	override suspend fun addOpponent(
		name: String, club: String?, rating: Double?, handedness: Handedness?, style: PlayingStyle?, notes: String?
	): Uuid = Uuid.random()

	override suspend fun updateOpponent(
		id: Uuid, name: String, club: String?, rating: Double?,
		handedness: Handedness?, style: PlayingStyle?, notes: String?
	) = Unit

	override suspend fun deleteOpponent(id: Uuid) = Unit
	override suspend fun deleteAllOpponents() = Unit
}

class LiveMatchServiceTest {

	private val start = Instant.fromEpochMilliseconds(1_800_000_000_000)
	private val format = LiveMatchFormat(bestOf = 3)
	private val opponentName = "Alex"

	private val repository = InMemoryMetadataRepository()
	private val analytics = RecordingAnalyticsService()
	private val clock = MovableClock(start)
	private val job = Job()

	@AfterTest
	fun stopPersisting() = job.cancel()

	private fun service(sessions: List<TrainingSession> = emptyList(), opponents: List<Opponent> = emptyList()) =
		LiveMatchServiceImpl(
			repository, StoredSessions(sessions), StoredOpponents(opponents), analytics,
			CoroutineScope(Dispatchers.Unconfined + job), clock
		)

	private fun LiveMatchService.startMatch(name: String = opponentName) = start(name, null, format, MatchSide.OPPONENT)

	private fun LiveMatchService.winGame() = repeat(format.pointsPerGame) { addPoint(MatchSide.ME) }

	private fun opponent(name: String = opponentName) = Opponent(
		id = Uuid.random(), name = name, club = null, rating = null,
		handedness = null, style = null, notes = null, createdAt = 0, updatedAt = 0
	)

	private fun session(type: SessionType, at: Instant = start, matches: List<Match> = emptyList()) = TrainingSession(
		id = Uuid.random(),
		date = at.toLocalDateTime(TimeZone.currentSystemDefault()).date.atStartOfDayIn(TimeZone.UTC).toEpochMilliseconds(),
		durationMinutes = 60,
		rpe = 5,
		sessionType = type,
		notes = null,
		matches = matches,
		createdAt = at.toEpochMilliseconds(),
		updatedAt = at.toEpochMilliseconds()
	)

	@Test
	fun newService_afterTheAppWasClosed_restoresTheSameMatch() {
		val first = service()
		first.startMatch()
		first.addPoint(MatchSide.ME)
		first.addPoint(MatchSide.OPPONENT)

		service().match.value shouldBe first.match.value
	}

	@Test
	fun newService_afterAFailedRead_keepsTheStoredMatch() {
		service().startMatch()
		repository.failsToRead = true
		service().match.value shouldBe null

		repository.failsToRead = false

		service().match.value?.opponentName shouldBe opponentName
	}

	@Test
	fun newService_withAMatchAlreadyInTheJournal_dropsIt() {
		val first = service()
		first.startMatch()
		val saved = Match(
			id = Uuid.parse(first.match.value?.id.orEmpty()), sessionId = Uuid.random(), opponent = opponent(),
			myGamesWon = 2, opponentGamesWon = 0, games = null, isDoubles = false, isRanked = false,
			competitionLevel = null, rpe = null, notes = null, createdAt = 0, updatedAt = 0
		)

		val second = service(sessions = listOf(session(SessionType.MATCH_PLAY, matches = listOf(saved))))

		second.match.value shouldBe null
		repository.stored.shouldBeEmpty()
	}

	@Test
	fun draft_withTwoOpponentsOfOneName_linksTheChosenOne() = runBlocking<Unit> {
		val chosen = opponent()
		val service = service(opponents = listOf(opponent(), chosen))
		service.start(opponentName, chosen.id, format, MatchSide.ME)

		service.draft()?.match?.opponentId shouldBe chosen.id
	}

	@Test
	fun setOpponent_withAnotherName_forgetsTheChosenOne() {
		val typedName = "Alexander"
		val service = service()
		service.start(opponentName, Uuid.random(), format, MatchSide.ME)

		service.setOpponent(typedName, null)

		service.match.value?.opponentId shouldBe null
	}

	@Test
	fun draft_afterALatePointIsUndone_keepsTheDurationOfTheMatch() = runBlocking<Unit> {
		val played = 20.minutes
		val pause = 10.hours
		val service = service()
		service.startMatch()
		clock.advance(played)
		service.winGame()
		clock.advance(pause)
		service.addPoint(MatchSide.ME)

		service.undo()

		service.draft()?.durationMinutes shouldBe played.inWholeMinutes.toInt()
	}

	@Test
	fun undo_afterAPoint_dropsIt() {
		val service = service()
		service.startMatch()
		service.addPoint(MatchSide.ME)

		service.undo()

		service.match.value?.points shouldBe ""
	}

	@Test
	fun discard_clearsTheStoredMatch() {
		val service = service()
		service.startMatch()

		service.discard()

		service.match.value shouldBe null
		repository.stored.shouldBeEmpty()
	}

	@Test
	fun draft_withFinishedMatch_carriesResultGameScoresAndRoundedDuration() = runBlocking<Unit> {
		val played = 22.minutes
		val expectedMinutes = 25
		val expectedNotes = "11–0, 11–0"
		val service = service()
		service.startMatch()
		service.winGame()
		clock.advance(played)
		service.winGame()

		val draft = service.draft()

		draft?.match?.myGamesWon shouldBe format.gamesToWin
		draft?.match?.opponentGamesWon shouldBe 0
		draft?.match?.notes shouldBe expectedNotes
		draft?.durationMinutes shouldBe expectedMinutes
		draft?.sessionId shouldBe null
	}

	@Test
	fun draft_withKnownOpponentInAnotherCase_linksThatOpponent() = runBlocking<Unit> {
		val known = opponent()
		val service = service(opponents = listOf(known))
		service.startMatch(name = " ${opponentName.uppercase()} ")

		val draft = service.draft()

		draft?.match?.opponentId shouldBe known.id
		draft?.match?.opponentName shouldBe opponentName
	}

	@Test
	fun draft_withMatchSessionOnTheSameDay_joinsIt() = runBlocking<Unit> {
		val matchSession = session(SessionType.MATCH_PLAY)
		val otherSessions = listOf(session(SessionType.TECHNIQUE), session(SessionType.MATCH_PLAY, start - 2.days))
		val service = service(sessions = otherSessions + matchSession)
		service.startMatch()

		service.draft()?.sessionId shouldBe matchSession.id
	}

	@Test
	fun draft_withOnlyTrainingOnTheSameDay_createsASession() = runBlocking<Unit> {
		val service = service(sessions = listOf(session(SessionType.TECHNIQUE)))
		service.startMatch()

		service.draft()?.sessionId shouldBe null
	}

	@Test
	fun sessionSaved_withTheLiveMatch_dropsIt() {
		val service = service()
		service.startMatch()
		val matchId = service.match.value?.id.orEmpty()

		service.sessionSaved(listOf(matchId))

		service.match.value shouldBe null
	}

	@Test
	fun sessionSaved_withoutTheLiveMatch_keepsIt() {
		val otherMatchId = "another"
		val service = service()
		service.startMatch()

		service.sessionSaved(listOf(otherMatchId))

		service.match.value?.opponentName shouldBe opponentName
	}
}
