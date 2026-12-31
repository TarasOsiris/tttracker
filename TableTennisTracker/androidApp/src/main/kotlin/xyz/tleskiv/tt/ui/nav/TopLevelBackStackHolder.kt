package xyz.tleskiv.tt.ui.nav

import androidx.compose.runtime.mutableStateListOf
import androidx.lifecycle.ViewModel
import xyz.tleskiv.tt.ui.nav.routes.CoreAppRoute
import xyz.tleskiv.tt.ui.nav.routes.TopLevelRoute

/** Keeps the open screen and a half-filled form when a new theme or text size recreates the activity. */
class TopLevelBackStackHolder : ViewModel() {
	val backStack = mutableStateListOf<TopLevelRoute>(CoreAppRoute)
}
