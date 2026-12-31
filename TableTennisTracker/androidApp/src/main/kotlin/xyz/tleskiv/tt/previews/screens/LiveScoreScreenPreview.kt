// Previews pass fake ViewModels directly: there is no ViewModelStore to scope them to, and
// the recomposition concern the lint check guards against does not apply to a static preview.
@file:Suppress("ViewModelConstructorInComposable")

package xyz.tleskiv.tt.previews.screens

import androidx.compose.runtime.Composable
import androidx.compose.ui.tooling.preview.Preview
import xyz.tleskiv.tt.livematch.LiveMatch
import xyz.tleskiv.tt.previews.fakes.FakeLiveScoreScreenViewModel
import xyz.tleskiv.tt.ui.screens.LiveScoreScreen
import xyz.tleskiv.tt.ui.theme.AppTheme

@Composable
private fun LiveScorePreview(match: LiveMatch?) {
	AppTheme {
		LiveScoreScreen(onClose = {}, onSave = {}, viewModel = FakeLiveScoreScreenViewModel(match))
	}
}

@Preview(showBackground = true)
@Composable
fun LiveScoreSetupPreview() = LiveScorePreview(match = null)

@Preview(showBackground = true)
@Composable
fun LiveScoreboardPreview() = LiveScorePreview(FakeLiveScoreScreenViewModel.sampleMatch())

@Preview(showBackground = true, widthDp = 820, heightDp = 380)
@Composable
fun LiveScoreboardLandscapePreview() = LiveScorePreview(FakeLiveScoreScreenViewModel.sampleMatch())

@Preview(showBackground = true)
@Composable
fun LiveMatchResultPreview() = LiveScorePreview(FakeLiveScoreScreenViewModel.wonMatch())
