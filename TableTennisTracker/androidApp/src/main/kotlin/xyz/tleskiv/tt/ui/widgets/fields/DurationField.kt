package xyz.tleskiv.tt.ui.widgets.fields

import androidx.compose.foundation.layout.*
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Slider
import androidx.compose.material3.SliderDefaults
import androidx.compose.material3.Text
import androidx.compose.material3.rememberSliderState
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import xyz.tleskiv.tt.R
import xyz.tleskiv.tt.ui.TestTags
import xyz.tleskiv.tt.ui.widgets.FieldLabel
import kotlin.math.roundToInt

private const val MinDurationMinutes = 10
private const val MaxDurationMinutes = 300
private const val DurationStepMinutes = 5
private const val DurationSliderSteps = (MaxDurationMinutes - MinDurationMinutes) / DurationStepMinutes - 1

@Composable
fun DurationField(durationMinutes: Int, onDurationChange: (Int) -> Unit) {
	val sliderState = rememberSliderState(
		durationMinutes.toFloat(),
		steps = DurationSliderSteps,
		trackRange = MinDurationMinutes.toFloat()..MaxDurationMinutes.toFloat()
	)
	sliderState.value = durationMinutes.toFloat()
	Column {
		Row(
			modifier = Modifier.fillMaxWidth(),
			horizontalArrangement = Arrangement.SpaceBetween,
			verticalAlignment = Alignment.CenterVertically
		) {
			FieldLabel(R.string.label_duration)
			Text(
				text = stringResource(R.string.suffix_minutes_value, durationMinutes),
				style = MaterialTheme.typography.titleLarge,
				color = MaterialTheme.colorScheme.primary,
				fontWeight = FontWeight.Bold
			)
		}
		Spacer(modifier = Modifier.height(8.dp))
		Slider(
			state = sliderState,
			onValueChange = {
				onDurationChange((it / DurationStepMinutes).roundToInt() * DurationStepMinutes)
			},
			track = { SliderDefaults.Track(sliderState = it, drawTick = { _, _ -> }) },
			modifier = Modifier.fillMaxWidth().testTag(TestTags.DURATION_SLIDER)
		)
		Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
			Text(
				text = stringResource(R.string.suffix_minutes_value, MinDurationMinutes),
				style = MaterialTheme.typography.bodySmall,
				color = MaterialTheme.colorScheme.onSurfaceVariant
			)
			Text(
				text = stringResource(R.string.suffix_minutes_value, MaxDurationMinutes),
				style = MaterialTheme.typography.bodySmall,
				color = MaterialTheme.colorScheme.onSurfaceVariant
			)
		}
	}
}
