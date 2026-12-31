package xyz.tleskiv.tt.livematch

import io.kotest.matchers.collections.shouldContainExactly
import io.kotest.matchers.shouldBe
import kotlin.test.Test
import kotlin.time.Instant

class LiveMatchTest {

	private val start = Instant.fromEpochMilliseconds(1_800_000_000_000)

	private fun match(points: String = "", bestOf: Int = 5, pointsPerGame: Int = 11) = LiveMatch(
		id = "live",
		opponentName = "Alex",
		format = LiveMatchFormat(bestOf, pointsPerGame),
		firstServer = MatchSide.ME,
		startedAt = start,
		points = points
	)

	private fun game(mine: Int, opponents: Int): String {
		val shared = minOf(mine, opponents)
		val rest = if (mine > opponents) "M".repeat(mine - shared) else "O".repeat(opponents - shared)
		return "MO".repeat(shared) + rest
	}

	private fun game(points: GamePoints): String = game(points.mine, points.opponents)

	private fun serversWhilePlaying(points: String, pointsPerGame: Int = 11): String =
		points.indices.map { match(points.take(it), pointsPerGame = pointsPerGame).score.server.code }.joinToString("")

	@Test
	fun score_atStart_isEmptyAndFirstServerServes() {
		val score = match().score

		score.currentGame shouldBe GamePoints()
		score.server shouldBe MatchSide.ME
		score.winner shouldBe null
		score.hasResult shouldBe false
	}

	@Test
	fun score_atElevenSeven_finishesTheGameAndStartsTheNext() {
		val won = GamePoints(mine = 11, opponents = 7)
		val expectedMyGames = 1
		val expectedOpponentGames = 0

		val score = match(game(won)).score

		score.finishedGames shouldContainExactly listOf(won)
		score.currentGame shouldBe GamePoints()
		score.myGames shouldBe expectedMyGames
		score.opponentGames shouldBe expectedOpponentGames
	}

	@Test
	fun score_atElevenTen_keepsTheGameOpen() {
		val open = GamePoints(mine = 11, opponents = 10)

		val score = match(game(open)).score

		score.finishedGames shouldBe emptyList()
		score.currentGame shouldBe open
	}

	@Test
	fun score_withTwoPointLeadAfterDeuce_finishesTheGame() {
		val lost = GamePoints(mine = 12, opponents = 14)
		val expectedOpponentGames = 1

		val score = match(game(lost)).score

		score.finishedGames shouldContainExactly listOf(lost)
		score.opponentGames shouldBe expectedOpponentGames
	}

	@Test
	fun score_inGameToTwentyOne_staysOpenAtEleven() {
		val open = GamePoints(mine = 11, opponents = 3)

		val score = match(game(open), pointsPerGame = LiveMatchFormat.LONG_GAME_POINTS).score

		score.currentGame shouldBe open
	}

	@Test
	fun score_afterThreeGamesOfFive_hasWinner() {
		val expectedMyGames = 3
		val expectedOpponentGames = 1

		val score = match(game(11, 7) + game(9, 11) + game(11, 5) + game(11, 8)).score

		score.winner shouldBe MatchSide.ME
		score.myGames shouldBe expectedMyGames
		score.opponentGames shouldBe expectedOpponentGames
	}

	@Test
	fun server_beforeDeuce_changesEveryTwoPoints() {
		val points = "MMMMMMM"
		val expectedServers = "MMOOMMO"

		serversWhilePlaying(points) shouldBe expectedServers
	}

	@Test
	fun server_fromTenAll_changesEveryPoint() {
		val pointsToDeuce = game(mine = 10, opponents = 10)
		val afterDeuce = "MOMO"
		val expectedServersFromDeuce = "MOMO"

		serversWhilePlaying(pointsToDeuce + afterDeuce).drop(pointsToDeuce.length) shouldBe expectedServersFromDeuce
	}

	@Test
	fun server_inGameToTwentyOne_changesEveryFivePoints() {
		val points = "MOMOMOMOMOM"
		val expectedServers = "MMMMMOOOOOM"

		serversWhilePlaying(points, pointsPerGame = LiveMatchFormat.LONG_GAME_POINTS) shouldBe expectedServers
	}

	@Test
	fun server_inSecondGame_startsWithTheOtherPlayer() {
		match(game(11, 7)).score.server shouldBe MatchSide.OPPONENT
	}

	@Test
	fun withPoint_afterTheMatchIsWon_changesNothing() {
		val won = match(game(11, 0), bestOf = 1)

		won.withPoint(MatchSide.OPPONENT, start) shouldBe won
	}

	@Test
	fun withoutLastPoint_afterAGameEnds_reopensThatGame() {
		val expectedGame = GamePoints(mine = 10, opponents = 7)

		val score = match(game(11, 7)).withoutLastPoint().score

		score.finishedGames shouldBe emptyList()
		score.currentGame shouldBe expectedGame
	}

	@Test
	fun withoutLastPoint_atStart_changesNothing() {
		match().withoutLastPoint() shouldBe match()
	}

	@Test
	fun gameScoresText_listsFinishedGamesWithMyPointsFirst() {
		val expectedText = "11–7, 9–11"

		match(game(11, 7) + game(9, 11) + "MM").gameScoresText() shouldBe expectedText
	}

	@Test
	fun hasResult_withLevelGames_returnsFalse() {
		match(game(11, 7) + game(9, 11)).score.hasResult shouldBe false
	}
}
