package xyz.tleskiv.tt.ui.widgets.livescore

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.WindowInsetsSides
import androidx.compose.foundation.layout.displayCutout
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.only
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.windowInsetsPadding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import xyz.tleskiv.tt.R
import xyz.tleskiv.tt.data.model.Opponent
import xyz.tleskiv.tt.livematch.LiveMatch
import xyz.tleskiv.tt.livematch.MatchSide
import xyz.tleskiv.tt.ui.TestTags
import xyz.tleskiv.tt.ui.widgets.fields.OpponentField
import kotlin.uuid.Uuid

@Composable
fun LiveMatchResult(
	match: LiveMatch,
	opponents: List<Opponent>,
	onOpponentChange: (name: String, id: Uuid?) -> Unit,
	onSave: () -> Unit,
	onKeepPlaying: () -> Unit,
	onDiscard: () -> Unit
) {
	var opponentName by rememberSaveable(match.id) { mutableStateOf(match.opponentName) }
	val hint = when {
		!match.score.hasResult -> R.string.live_score_level_hint
		opponentName.isBlank() -> R.string.live_score_name_hint
		else -> null
	}

	Column(
		modifier = Modifier
			.fillMaxSize()
			.imePadding()
			.verticalScroll(rememberScrollState())
			.navigationBarsPadding()
			.windowInsetsPadding(WindowInsets.displayCutout.only(WindowInsetsSides.Horizontal))
			.padding(16.dp),
		horizontalAlignment = Alignment.CenterHorizontally,
		verticalArrangement = Arrangement.spacedBy(16.dp)
	) {
		ResultHeadline(match)
		OpponentField(
			opponentName = opponentName,
			selectedOpponentId = match.opponentId,
			opponents = opponents,
			onOpponentSelected = { name, id ->
				opponentName = name
				onOpponentChange(name, id)
			}
		)
		if (hint != null) {
			Text(
				text = stringResource(hint),
				modifier = Modifier.fillMaxWidth(),
				style = MaterialTheme.typography.bodyMedium,
				color = MaterialTheme.colorScheme.onSurfaceVariant
			)
		}
		Button(
			onClick = onSave,
			enabled = hint == null,
			modifier = Modifier.fillMaxWidth().testTag(TestTags.LIVE_SCORE_SAVE)
		) {
			Text(stringResource(R.string.live_score_save))
		}
		OutlinedButton(onClick = onKeepPlaying, modifier = Modifier.fillMaxWidth()) {
			val isWon = match.score.winner != null
			Text(stringResource(if (isWon) R.string.live_score_undo else R.string.live_score_keep_playing))
		}
		TextButton(onClick = onDiscard) {
			Text(stringResource(R.string.live_score_discard), color = MaterialTheme.colorScheme.error)
		}
	}
}

@Composable
private fun ResultHeadline(match: LiveMatch) {
	val headline = when (match.score.winner) {
		MatchSide.ME -> stringResource(R.string.live_score_you_won)
		MatchSide.OPPONENT ->
			stringResource(R.string.live_score_opponent_won, sideName(MatchSide.OPPONENT, match.opponentName))
		null -> stringResource(R.string.live_score_match_ended)
	}
	Text(headline, style = MaterialTheme.typography.headlineMedium, textAlign = TextAlign.Center)
	Text(
		text = stringResource(R.string.match_score_format, match.score.myGames, match.score.opponentGames),
		style = MaterialTheme.typography.displayLarge,
		fontWeight = FontWeight.Bold
	)
	if (match.score.finishedGames.isNotEmpty()) {
		Text(
			text = match.gameScoresText(),
			style = MaterialTheme.typography.titleMedium,
			color = MaterialTheme.colorScheme.onSurfaceVariant,
			textAlign = TextAlign.Center
		)
	}
}
