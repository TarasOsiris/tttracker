package xyz.tleskiv.tt.ui.dialogs

import androidx.compose.runtime.Composable
import xyz.tleskiv.tt.R

@Composable
fun DiscardLiveMatchDialog(onConfirm: () -> Unit, onDismiss: () -> Unit) {
	DeleteConfirmationDialog(
		title = R.string.live_score_discard_title,
		message = R.string.live_score_discard_message,
		confirmLabel = R.string.live_score_discard,
		onConfirm = onConfirm,
		onDismiss = onDismiss
	)
}
