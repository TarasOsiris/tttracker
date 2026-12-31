package xyz.tleskiv.tt.ui.widgets.livescore

import androidx.annotation.StringRes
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
import androidx.compose.material3.SegmentedButton
import androidx.compose.material3.SegmentedButtonDefaults
import androidx.compose.material3.SingleChoiceSegmentedButtonRow
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalFocusManager
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import xyz.tleskiv.tt.R
import xyz.tleskiv.tt.data.model.Opponent
import xyz.tleskiv.tt.livematch.LiveMatchFormat
import xyz.tleskiv.tt.livematch.MatchSide
import xyz.tleskiv.tt.ui.TestTags
import xyz.tleskiv.tt.ui.widgets.FieldLabel
import xyz.tleskiv.tt.ui.widgets.fields.OpponentField
import xyz.tleskiv.tt.util.ui.clearFocusOnTap
import kotlin.uuid.Uuid

@Composable
fun LiveMatchSetup(
	opponents: List<Opponent>,
	onStart: (opponentName: String, opponentId: Uuid?, format: LiveMatchFormat, firstServer: MatchSide) -> Unit
) {
	var opponentName by rememberSaveable { mutableStateOf("") }
	var opponentId by rememberSaveable { mutableStateOf<String?>(null) }
	val selectedOpponentId = opponentId?.let(Uuid::parse)
	var bestOf by rememberSaveable { mutableIntStateOf(LiveMatchFormat.DEFAULT_BEST_OF) }
	var pointsPerGame by rememberSaveable { mutableIntStateOf(LiveMatchFormat.DEFAULT_POINTS_PER_GAME) }
	var firstServer by rememberSaveable { mutableStateOf(MatchSide.ME) }

	Column(
		modifier = Modifier
			.fillMaxSize()
			.clearFocusOnTap(LocalFocusManager.current)
			.imePadding()
			.verticalScroll(rememberScrollState())
			.navigationBarsPadding()
			.windowInsetsPadding(WindowInsets.displayCutout.only(WindowInsetsSides.Horizontal))
			.padding(16.dp),
		verticalArrangement = Arrangement.spacedBy(24.dp)
	) {
		OpponentField(
			opponentName = opponentName,
			selectedOpponentId = selectedOpponentId,
			opponents = opponents,
			onOpponentSelected = { name, id ->
				opponentName = name
				opponentId = id?.toString()
			},
			labelRes = R.string.live_score_opponent_optional
		)
		ChoiceField(R.string.live_score_first_serve, MatchSide.entries, firstServer, { firstServer = it }) {
			sideName(it, opponentName)
		}
		ChoiceField(R.string.live_score_best_of, LiveMatchFormat.BEST_OF_CHOICES, bestOf, { bestOf = it }) { "$it" }
		ChoiceField(
			R.string.live_score_points_per_game, LiveMatchFormat.POINTS_CHOICES, pointsPerGame, { pointsPerGame = it }
		) { "$it" }
		Button(
			onClick = { onStart(opponentName, selectedOpponentId, LiveMatchFormat(bestOf, pointsPerGame), firstServer) },
			modifier = Modifier.fillMaxWidth().testTag(TestTags.LIVE_SCORE_START)
		) {
			Text(stringResource(R.string.live_score_start))
		}
	}
}

@Composable
private fun <T> ChoiceField(
	@StringRes label: Int,
	choices: List<T>,
	selected: T,
	onSelect: (T) -> Unit,
	choiceLabel: @Composable (T) -> String
) {
	Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
		FieldLabel(label)
		SingleChoiceSegmentedButtonRow(modifier = Modifier.fillMaxWidth()) {
			choices.forEachIndexed { index, choice ->
				SegmentedButton(
					selected = choice == selected,
					onClick = { onSelect(choice) },
					shape = SegmentedButtonDefaults.itemShape(index = index, count = choices.size)
				) {
					Text(choiceLabel(choice), maxLines = 1, overflow = TextOverflow.Ellipsis)
				}
			}
		}
	}
}

@Composable
fun sideName(side: MatchSide, opponentName: String): String = when {
	side == MatchSide.ME -> stringResource(R.string.label_me)
	opponentName.isBlank() -> stringResource(R.string.label_opponent)
	else -> opponentName
}
