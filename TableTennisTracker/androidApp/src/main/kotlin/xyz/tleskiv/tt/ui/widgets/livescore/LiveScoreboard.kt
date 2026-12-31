package xyz.tleskiv.tt.ui.widgets.livescore

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.safeDrawingPadding
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.text.TextAutoSize
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.outlined.Undo
import androidx.compose.material.icons.outlined.SwapHoriz
import androidx.compose.material.icons.outlined.SwapVert
import androidx.compose.material3.FilledTonalButton
import androidx.compose.material3.FilledTonalIconButton
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import xyz.tleskiv.tt.R
import xyz.tleskiv.tt.livematch.GamePoints
import xyz.tleskiv.tt.livematch.LiveMatch
import xyz.tleskiv.tt.livematch.MatchSide
import xyz.tleskiv.tt.ui.TestTags
import xyz.tleskiv.tt.ui.widgets.BackButton

@Composable
fun LiveScoreboard(
	match: LiveMatch,
	onPoint: (MatchSide) -> Unit,
	onUndo: () -> Unit,
	onEnd: () -> Unit,
	onClose: () -> Unit
) {
	var isSwapped by rememberSaveable(match.id) { mutableStateOf(false) }
	val sides = if (isSwapped) MatchSide.entries.reversed() else MatchSide.entries

	Column(modifier = Modifier.fillMaxSize().safeDrawingPadding()) {
		ScoreboardTopBar(gameNumber = match.score.finishedGames.size + 1, onEnd = onEnd, onClose = onClose)
		BoxWithConstraints(modifier = Modifier.weight(1f).padding(8.dp)) {
			val isLandscape = maxWidth > maxHeight
			val controls: @Composable (Modifier) -> Unit = { modifier ->
				ScoreboardControls(
					games = match.score.finishedGames,
					isSwapped = isSwapped,
					isLandscape = isLandscape,
					canUndo = match.points.isNotEmpty(),
					onUndo = onUndo,
					onSwap = { isSwapped = !isSwapped },
					modifier = modifier
				)
			}
			if (isLandscape) {
				Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
					SidePanel(match, sides.first(), onPoint, Modifier.weight(1f).fillMaxHeight())
					controls(Modifier.widthIn(max = 144.dp).fillMaxHeight())
					SidePanel(match, sides.last(), onPoint, Modifier.weight(1f).fillMaxHeight())
				}
			} else {
				Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
					SidePanel(match, sides.first(), onPoint, Modifier.weight(1f).fillMaxWidth())
					controls(Modifier.fillMaxWidth())
					SidePanel(match, sides.last(), onPoint, Modifier.weight(1f).fillMaxWidth())
				}
			}
		}
	}
}

@Composable
private fun ScoreboardTopBar(gameNumber: Int, onEnd: () -> Unit, onClose: () -> Unit) {
	Row(modifier = Modifier.fillMaxWidth().padding(horizontal = 4.dp), verticalAlignment = Alignment.CenterVertically) {
		BackButton(onClose)
		Text(
			text = stringResource(R.string.live_score_game_format, gameNumber),
			modifier = Modifier.weight(1f).padding(start = 4.dp),
			style = MaterialTheme.typography.titleLarge,
			maxLines = 1
		)
		TextButton(onClick = onEnd, modifier = Modifier.testTag(TestTags.LIVE_SCORE_END)) {
			Text(stringResource(R.string.live_score_end_match))
		}
	}
}

@Composable
private fun SidePanel(match: LiveMatch, side: MatchSide, onPoint: (MatchSide) -> Unit, modifier: Modifier) {
	val haptics = LocalHapticFeedback.current
	val colors = MaterialTheme.colorScheme
	val isMine = side == MatchSide.ME
	val contentColor = if (isMine) colors.onPrimaryContainer else colors.onTertiaryContainer
	val gamesWon = stringResource(R.string.live_score_games_won_format, match.score.games(side))

	Box(
		modifier = modifier
			.clip(MaterialTheme.shapes.extraLarge)
			.background(if (isMine) colors.primaryContainer else colors.tertiaryContainer)
			.clickable(onClickLabel = stringResource(R.string.live_score_add_point)) {
				haptics.performHapticFeedback(HapticFeedbackType.LongPress)
				onPoint(side)
			}
			.testTag(if (isMine) TestTags.LIVE_SCORE_MY_SIDE else TestTags.LIVE_SCORE_OPPONENT_SIDE)
			.padding(16.dp)
	) {
		Row(
			modifier = Modifier.fillMaxWidth().align(Alignment.TopStart),
			horizontalArrangement = Arrangement.spacedBy(8.dp),
			verticalAlignment = Alignment.CenterVertically
		) {
			Text(
				text = sideName(side, match.opponentName),
				modifier = Modifier.weight(1f, fill = false),
				style = MaterialTheme.typography.titleLarge,
				color = contentColor,
				maxLines = 1,
				overflow = TextOverflow.Ellipsis
			)
			if (match.score.server == side) ServeTag()
		}
		Text(
			text = match.score.currentGame.of(side).toString(),
			modifier = Modifier.align(Alignment.Center).padding(top = 28.dp),
			color = contentColor,
			fontWeight = FontWeight.Bold,
			textAlign = TextAlign.Center,
			maxLines = 1,
			autoSize = TextAutoSize.StepBased(minFontSize = 48.sp, maxFontSize = 220.sp, stepSize = 4.sp)
		)
		Text(
			text = match.score.games(side).toString(),
			modifier = Modifier.align(Alignment.BottomEnd).semantics { contentDescription = gamesWon },
			style = MaterialTheme.typography.displaySmall,
			color = contentColor
		)
	}
}

@Composable
private fun ServeTag() {
	Surface(shape = MaterialTheme.shapes.small, color = MaterialTheme.colorScheme.inverseSurface) {
		Text(
			text = stringResource(R.string.live_score_serve),
			modifier = Modifier.padding(horizontal = 8.dp, vertical = 2.dp),
			style = MaterialTheme.typography.labelLarge,
			maxLines = 1
		)
	}
}

@Composable
private fun ScoreboardControls(
	games: List<GamePoints>,
	isSwapped: Boolean,
	isLandscape: Boolean,
	canUndo: Boolean,
	onUndo: () -> Unit,
	onSwap: () -> Unit,
	modifier: Modifier
) {
	val undo: @Composable () -> Unit = {
		FilledTonalButton(onClick = onUndo, enabled = canUndo, modifier = Modifier.testTag(TestTags.LIVE_SCORE_UNDO)) {
			Icon(Icons.AutoMirrored.Outlined.Undo, contentDescription = null)
			Text(stringResource(R.string.live_score_undo), Modifier.padding(start = 8.dp), maxLines = 1)
		}
	}
	val swap: @Composable () -> Unit = {
		FilledTonalIconButton(onClick = onSwap) {
			Icon(
				imageVector = if (isLandscape) Icons.Outlined.SwapHoriz else Icons.Outlined.SwapVert,
				contentDescription = stringResource(R.string.live_score_swap_sides)
			)
		}
	}
	if (isLandscape) {
		Column(
			modifier = modifier,
			horizontalAlignment = Alignment.CenterHorizontally,
			verticalArrangement = Arrangement.spacedBy(8.dp, Alignment.CenterVertically)
		) {
			FinishedGames(games, isSwapped)
			undo()
			swap()
		}
	} else {
		Row(
			modifier = modifier,
			horizontalArrangement = Arrangement.spacedBy(8.dp),
			verticalAlignment = Alignment.CenterVertically
		) {
			Box(modifier = Modifier.weight(1f)) { FinishedGames(games, isSwapped) }
			swap()
			undo()
		}
	}
}

@Composable
private fun FinishedGames(games: List<GamePoints>, isSwapped: Boolean) {
	FlowRow(
		horizontalArrangement = Arrangement.spacedBy(12.dp),
		verticalArrangement = Arrangement.spacedBy(2.dp)
	) {
		games.forEach { game ->
			val (first, second) = if (isSwapped) game.opponents to game.mine else game.mine to game.opponents
			Text("$first–$second", style = MaterialTheme.typography.titleMedium, color = MaterialTheme.colorScheme.onSurface)
		}
	}
}
