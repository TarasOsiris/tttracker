package xyz.tleskiv.tt.ui.screens

import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalView
import androidx.compose.ui.platform.testTag
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import org.koin.compose.viewmodel.koinViewModel
import xyz.tleskiv.tt.R
import xyz.tleskiv.tt.livematch.LiveMatch
import xyz.tleskiv.tt.service.LiveMatchDraft
import xyz.tleskiv.tt.ui.TestTags
import xyz.tleskiv.tt.ui.dialogs.DiscardLiveMatchDialog
import xyz.tleskiv.tt.ui.widgets.SimpleTopAppBar
import xyz.tleskiv.tt.ui.widgets.livescore.LiveMatchResult
import xyz.tleskiv.tt.ui.widgets.livescore.LiveMatchSetup
import xyz.tleskiv.tt.ui.widgets.livescore.LiveScoreboard
import xyz.tleskiv.tt.viewmodel.livematch.LiveScoreScreenViewModel

@Composable
fun LiveScoreScreen(
	onClose: () -> Unit,
	onSave: (LiveMatchDraft) -> Unit,
	viewModel: LiveScoreScreenViewModel = koinViewModel()
) {
	val match by viewModel.match.collectAsStateWithLifecycle()
	val opponents by viewModel.opponents.collectAsStateWithLifecycle()

	Column(modifier = Modifier.fillMaxSize().testTag(TestTags.SCREEN_LIVE_SCORE)) {
		when (val current = match) {
			null -> {
				SimpleTopAppBar(R.string.live_score_title, onNavigateBack = onClose)
				LiveMatchSetup(opponents = opponents, onStart = viewModel::start)
			}
			else -> LiveMatchContent(current, onClose, onSave, viewModel)
		}
	}
}

@Composable
private fun LiveMatchContent(
	match: LiveMatch,
	onClose: () -> Unit,
	onSave: (LiveMatchDraft) -> Unit,
	viewModel: LiveScoreScreenViewModel
) {
	val opponents by viewModel.opponents.collectAsStateWithLifecycle()
	var isEnded by rememberSaveable(match.id) { mutableStateOf(false) }
	var isDiscarding by rememberSaveable { mutableStateOf(false) }

	if (isEnded || match.score.winner != null) {
		SimpleTopAppBar(R.string.live_score_title, onNavigateBack = onClose)
		LiveMatchResult(
			match = match,
			opponents = opponents,
			onOpponentChange = viewModel::setOpponent,
			onSave = { viewModel.prepareSave(onSave) },
			onKeepPlaying = {
				isEnded = false
				if (match.score.winner != null) viewModel.undo()
			},
			onDiscard = { isDiscarding = true }
		)
	} else {
		KeepScreenOn()
		LiveScoreboard(
			match = match,
			onPoint = viewModel::addPoint,
			onUndo = viewModel::undo,
			onSwap = viewModel::swapSides,
			onEnd = { isEnded = true },
			onClose = onClose
		)
	}

	if (isDiscarding) {
		DiscardLiveMatchDialog(
			onConfirm = {
				isDiscarding = false
				viewModel.discard()
				onClose()
			},
			onDismiss = { isDiscarding = false }
		)
	}
}

@Composable
private fun KeepScreenOn() {
	val view = LocalView.current
	DisposableEffect(view) {
		view.keepScreenOn = true
		onDispose { view.keepScreenOn = false }
	}
}
