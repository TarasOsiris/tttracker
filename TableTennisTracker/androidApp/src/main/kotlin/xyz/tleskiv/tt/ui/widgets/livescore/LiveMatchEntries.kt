package xyz.tleskiv.tt.ui.widgets.livescore

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.Scoreboard
import androidx.compose.material3.Button
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.SmallFloatingActionButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import xyz.tleskiv.tt.R
import xyz.tleskiv.tt.livematch.LiveMatch
import xyz.tleskiv.tt.livematch.MatchSide
import xyz.tleskiv.tt.ui.TestTags
import xyz.tleskiv.tt.ui.widgets.ContentCard

/** The small button's 48 dp touch target, which a list under it must leave free above the main button. */
val ScoreMatchFabHeight = 48.dp

@Composable
fun ScoreMatchFab(onClick: () -> Unit, modifier: Modifier = Modifier) {
	SmallFloatingActionButton(
		onClick = onClick,
		modifier = modifier.testTag(TestTags.SESSIONS_SCORE_MATCH),
		containerColor = MaterialTheme.colorScheme.secondaryContainer,
		contentColor = MaterialTheme.colorScheme.onSecondaryContainer
	) {
		Icon(Icons.Outlined.Scoreboard, contentDescription = stringResource(R.string.live_score_action))
	}
}

/** [endPadding] keeps the text clear of a button that floats over the end of the banner. */
@Composable
fun LiveMatchBanner(match: LiveMatch, onClick: () -> Unit, endPadding: Dp = 0.dp) {
	Surface(
		onClick = onClick,
		modifier = Modifier.fillMaxWidth().testTag(TestTags.SESSIONS_LIVE_MATCH),
		color = MaterialTheme.colorScheme.tertiaryContainer
	) {
		Row(
			modifier = Modifier.padding(horizontal = 16.dp, vertical = 12.dp).padding(end = endPadding),
			horizontalArrangement = Arrangement.spacedBy(12.dp),
			verticalAlignment = Alignment.CenterVertically
		) {
			Icon(Icons.Outlined.Scoreboard, contentDescription = null)
			Column(modifier = Modifier.weight(1f)) {
				Text(stringResource(R.string.live_score_in_progress), style = MaterialTheme.typography.titleSmall)
				Text(
					text = match.summaryText(),
					style = MaterialTheme.typography.bodyMedium,
					maxLines = 1,
					overflow = TextOverflow.Ellipsis
				)
			}
			Text(stringResource(R.string.live_score_resume), style = MaterialTheme.typography.labelLarge)
		}
	}
}

@Composable
private fun LiveMatch.summaryText(): String {
	val games = stringResource(R.string.match_score_format, score.myGames, score.opponentGames)
	val points = stringResource(R.string.match_score_format, score.currentGame.mine, score.currentGame.opponents)
	val opponent = sideName(MatchSide.OPPONENT, opponentName)
	return if (score.winner == null) "$opponent · $games · $points" else "$opponent · $games"
}

@Composable
fun FirstRunCard(onScoreMatch: () -> Unit, onAddSession: () -> Unit, modifier: Modifier = Modifier) {
	ContentCard(modifier = modifier.testTag(TestTags.SESSIONS_FIRST_RUN)) {
		Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
			Text(stringResource(R.string.first_run_title), style = MaterialTheme.typography.titleMedium)
			Text(
				text = stringResource(R.string.first_run_message),
				style = MaterialTheme.typography.bodyMedium,
				color = MaterialTheme.colorScheme.onSurfaceVariant
			)
			Button(onClick = onScoreMatch, modifier = Modifier.fillMaxWidth()) {
				Text(stringResource(R.string.live_score_action))
			}
			OutlinedButton(onClick = onAddSession, modifier = Modifier.fillMaxWidth()) {
				Text(stringResource(R.string.action_add_session))
			}
		}
	}
}
