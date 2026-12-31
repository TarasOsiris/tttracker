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
		val score = match(game(mine = 11, opponents = 7)).score

		score.finishedGames shouldContainExactly listOf(GamePoints(11, 7))
		score.currentGame shouldBe GamePoints()
		score.myGames shouldBe 1
		score.opponentGames shouldBe 0
	}

	@Test
	fun score_atElevenTen_keepsTheGameOpen() {
		val score = match(game(mine = 11, opponents = 10)).score

		score.finishedGames shouldBe emptyList()
		score.currentGame shouldBe GamePoints(11, 10)
	}

	@Test
	fun score_withTwoPointLeadAfterDeuce_finishesTheGame() {
		val score = match(game(mine = 12, opponents = 14)).score

		score.finishedGames shouldContainExactly listOf(GamePoints(12, 14))
		score.opponentGames shouldBe 1
	}

	@Test
	fun score_inGameToTwentyOne_staysOpenAtEleven() {
		val score = match(game(mine = 11, opponents = 3), pointsPerGame = 21).score

		score.currentGame shouldBe GamePoints(11, 3)
	}

	@Test
	fun score_afterThreeGamesOfFive_hasWinner() {
		val score = match(game(11, 7) + game(9, 11) + game(11, 5) + game(11, 8)).score

		score.winner shouldBe MatchSide.ME
		score.myGames shouldBe 3
		score.opponentGames shouldBe 1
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

		serversWhilePlaying(points, pointsPerGame = 21) shouldBe expectedServers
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
		val score = match(game(11, 7)).withoutLastPoint().score

		score.finishedGames shouldBe emptyList()
		score.currentGame shouldBe GamePoints(10, 7)
	}

	@Test
	fun withoutLastPoint_atStart_changesNothing() {
		match().withoutLastPoint() shouldBe match()
	}

	@Test
	fun gameScoresText_listsFinishedGamesWithMyPointsFirst() {
		val expectedText = "11-7, 9-11"

		match(game(11, 7) + game(9, 11) + "MM").gameScoresText() shouldBe expectedText
	}

	@Test
	fun hasResult_withLevelGames_returnsFalse() {
		match(game(11, 7) + game(9, 11)).score.hasResult shouldBe false
	}
}
