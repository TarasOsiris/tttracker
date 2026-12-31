package xyz.tleskiv.tt.model.mappers

import xyz.tleskiv.tt.data.model.Match
import xyz.tleskiv.tt.data.model.Opponent
import xyz.tleskiv.tt.data.model.TrainingSession
import xyz.tleskiv.tt.livematch.LiveMatch
import xyz.tleskiv.tt.service.MatchInput
import xyz.tleskiv.tt.util.ext.day
import xyz.tleskiv.tt.viewmodel.sessions.PendingMatch
import xyz.tleskiv.tt.viewmodel.sessions.SessionDetailsScreenViewModel.MatchUiModel
import xyz.tleskiv.tt.viewmodel.sessions.SessionsScreenViewModel.SessionUiModel
import kotlin.uuid.Uuid

fun TrainingSession.toSessionUiModel(): SessionUiModel = SessionUiModel(
	id = id,
	date = day,
	durationMinutes = durationMinutes,
	sessionType = sessionType,
	rpe = rpe,
	notes = notes,
	matches = matches.map { it.toMatchUiModel() }
)

fun Match.toMatchUiModel(): MatchUiModel = MatchUiModel(
	id = id,
	opponentName = opponent.name,
	myGamesWon = myGamesWon,
	opponentGamesWon = opponentGamesWon,
	isDoubles = isDoubles,
	isRanked = isRanked,
	competitionLevel = competitionLevel,
	rpe = rpe,
	notes = notes
)

fun Match.toPendingMatch(): PendingMatch = PendingMatch(
	id = id.toString(),
	opponentName = opponent.name,
	opponentId = opponent.id,
	myGamesWon = myGamesWon,
	opponentGamesWon = opponentGamesWon,
	isDoubles = isDoubles,
	isRanked = isRanked,
	competitionLevel = competitionLevel,
	notes = notes
)

fun LiveMatch.toPendingMatch(opponent: Opponent?): PendingMatch = PendingMatch(
	id = id,
	opponentName = opponent?.name ?: opponentName.trim(),
	opponentId = opponent?.id,
	myGamesWon = score.myGames,
	opponentGamesWon = score.opponentGames,
	notes = gameScoresText()
)

fun PendingMatch.toMatchInput(): MatchInput = MatchInput(
	opponentId = opponentId,
	opponentName = opponentName,
	myGamesWon = myGamesWon,
	opponentGamesWon = opponentGamesWon,
	isDoubles = isDoubles,
	isRanked = isRanked,
	competitionLevel = competitionLevel,
	notes = notes,
	id = runCatching { Uuid.parse(id) }.getOrNull()
)
