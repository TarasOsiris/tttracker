package xyz.tleskiv.tt.livematch

import kotlin.time.Duration
import kotlin.time.Duration.Companion.seconds
import kotlin.time.Instant
import kotlin.uuid.Uuid

enum class MatchSide(val code: Char) {
	ME('M'),
	OPPONENT('O');

	val other: MatchSide get() = if (this == ME) OPPONENT else ME

	companion object {
		fun fromCode(code: Char): MatchSide? = entries.firstOrNull { it.code == code }
	}
}

data class LiveMatchFormat(val bestOf: Int = DEFAULT_BEST_OF, val pointsPerGame: Int = DEFAULT_POINTS_PER_GAME) {
	val gamesToWin: Int get() = bestOf / 2 + 1

	/** Serves in a row before the serve changes: 2 in a game to 11, 5 in the older game to 21. */
	val servesPerTurn: Int get() = if (pointsPerGame == LONG_GAME_POINTS) 5 else 2

	companion object {
		const val DEFAULT_BEST_OF = 5
		const val DEFAULT_POINTS_PER_GAME = 11
		const val LONG_GAME_POINTS = 21
		val BEST_OF_CHOICES = listOf(1, 3, 5, 7)
		val POINTS_CHOICES = listOf(DEFAULT_POINTS_PER_GAME, LONG_GAME_POINTS)
	}
}

data class GamePoints(val mine: Int = 0, val opponents: Int = 0) {
	fun of(side: MatchSide): Int = if (side == MatchSide.ME) mine else opponents

	fun plusPoint(side: MatchSide): GamePoints =
		if (side == MatchSide.ME) copy(mine = mine + 1) else copy(opponents = opponents + 1)

	fun winner(pointsPerGame: Int): MatchSide? = when {
		maxOf(mine, opponents) < pointsPerGame -> null
		mine - opponents >= WINNING_MARGIN -> MatchSide.ME
		opponents - mine >= WINNING_MARGIN -> MatchSide.OPPONENT
		else -> null
	}

	private companion object {
		const val WINNING_MARGIN = 2
	}
}

data class LiveScore(
	val finishedGames: List<GamePoints>,
	val currentGame: GamePoints,
	val myGames: Int,
	val opponentGames: Int,
	val server: MatchSide,
	val winner: MatchSide?
) {
	fun games(side: MatchSide): Int = if (side == MatchSide.ME) myGames else opponentGames

	/** A level match has no result the journal can store: it knows only a win or a loss. */
	val hasResult: Boolean get() = myGames != opponentGames
}

/**
 * A match scored point by point. [points] holds the winner of every point in order, and [score] follows from it
 * alone, so undo only drops the last point. [pointSeconds] holds the time of each point after [startedAt], so undo
 * also gives back the time of the point before.
 */
data class LiveMatch(
	val id: String,
	val opponentName: String,
	val opponentId: Uuid? = null,
	val format: LiveMatchFormat,
	val firstServer: MatchSide,
	val startedAt: Instant,
	val points: String = "",
	val pointSeconds: List<Long> = emptyList(),
	val isSwapped: Boolean = false
) {
	val score: LiveScore = scoreOf(points, format, firstServer)

	val playedTime: Duration get() = (pointSeconds.lastOrNull() ?: 0).seconds

	val lastPointAt: Instant get() = startedAt + playedTime

	fun withPoint(side: MatchSide, at: Instant): LiveMatch {
		if (score.winner != null) return this
		return copy(points = points + side.code, pointSeconds = pointSeconds + (at - startedAt).inWholeSeconds)
	}

	fun withoutLastPoint(): LiveMatch = copy(points = points.dropLast(1), pointSeconds = pointSeconds.dropLast(1))

	/** Keeps the chosen opponent while the name stays the same, and forgets it once another name is typed. */
	fun withOpponent(name: String, id: Uuid?): LiveMatch =
		copy(opponentName = name, opponentId = id ?: opponentId.takeIf { name == opponentName })

	/** "11–7, 9–11, 11–5", with my points first. A hyphen would turn the numbers around in Arabic. */
	fun gameScoresText(): String = score.finishedGames.joinToString { "${it.mine}–${it.opponents}" }
}

private fun scoreOf(points: String, format: LiveMatchFormat, firstServer: MatchSide): LiveScore {
	val finishedGames = mutableListOf<GamePoints>()
	var currentGame = GamePoints()
	var myGames = 0
	var opponentGames = 0
	var winner: MatchSide? = null

	for (code in points) {
		val side = MatchSide.fromCode(code) ?: continue
		if (winner != null) break
		currentGame = currentGame.plusPoint(side)
		val gameWinner = currentGame.winner(format.pointsPerGame) ?: continue
		finishedGames += currentGame
		currentGame = GamePoints()
		if (gameWinner == MatchSide.ME) myGames++ else opponentGames++
		if (maxOf(myGames, opponentGames) == format.gamesToWin) winner = gameWinner
	}

	return LiveScore(
		finishedGames = finishedGames,
		currentGame = currentGame,
		myGames = myGames,
		opponentGames = opponentGames,
		server = serverOf(finishedGames.size, currentGame, format, firstServer),
		winner = winner
	)
}

/** The first serve changes hands every game; from deuce on, the serve changes after every point. */
private fun serverOf(gameIndex: Int, game: GamePoints, format: LiveMatchFormat, firstServer: MatchSide): MatchSide {
	val played = game.mine + game.opponents
	val playedAtDeuce = (format.pointsPerGame - 1) * 2
	val turns = if (played < playedAtDeuce) {
		played / format.servesPerTurn
	} else {
		playedAtDeuce / format.servesPerTurn + played - playedAtDeuce
	}
	return if ((gameIndex + turns) % 2 == 0) firstServer else firstServer.other
}
