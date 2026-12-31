package xyz.tleskiv.tt.ui.nav.navdisplay

import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.Settings
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Scaffold
import androidx.compose.material3.ShortNavigationBar
import androidx.compose.material3.ShortNavigationBarItem
import androidx.compose.material3.Text
import androidx.compose.material3.TopAppBar
import androidx.compose.material3.TopAppBarDefaults
import androidx.compose.runtime.Composable
import androidx.compose.runtime.mutableStateMapOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.snapshots.SnapshotStateList
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.res.vectorResource
import androidx.compose.ui.unit.dp
import androidx.lifecycle.viewmodel.navigation3.rememberViewModelStoreNavEntryDecorator
import androidx.navigation3.runtime.entryProvider
import androidx.navigation3.runtime.rememberSaveableStateHolderNavEntryDecorator
import androidx.navigation3.ui.NavDisplay
import xyz.tleskiv.tt.R
import xyz.tleskiv.tt.ui.TestTags
import xyz.tleskiv.tt.ui.nav.TopLevelBackStack
import xyz.tleskiv.tt.ui.nav.instantTransitionMetadata
import xyz.tleskiv.tt.ui.nav.routes.AnalyticsRoute
import xyz.tleskiv.tt.ui.nav.routes.CoreAppRoute
import xyz.tleskiv.tt.ui.nav.routes.CreateSessionRoute
import xyz.tleskiv.tt.ui.nav.routes.LiveScoreRoute
import xyz.tleskiv.tt.ui.nav.routes.NAV_BAR_TAB_ROUTES
import xyz.tleskiv.tt.ui.nav.routes.NavBarTabLevelRoute
import xyz.tleskiv.tt.ui.nav.routes.SessionDetailsRoute
import xyz.tleskiv.tt.ui.nav.routes.SessionsRoute
import xyz.tleskiv.tt.ui.nav.routes.SettingsRoute
import xyz.tleskiv.tt.ui.nav.routes.TopLevelRoute
import xyz.tleskiv.tt.ui.pro.ProToolbarButton
import xyz.tleskiv.tt.ui.screens.AnalyticsScreen
import xyz.tleskiv.tt.ui.screens.SessionsScreen

@Composable
fun TabsNavDisplay(
	topLevelBackStack: SnapshotStateList<TopLevelRoute>,
	navBarScreenBackStack: TopLevelBackStack<NavBarTabLevelRoute> = remember { TopLevelBackStack(SessionsRoute) }
) {
	val currentRoute = navBarScreenBackStack.topLevelKey

	// Each tab has its own TopAppBarState that persists across tab switches
	val topAppBarStates = remember { mutableStateMapOf<NavBarTabLevelRoute, TopAppBarState>() }
	val currentTopAppBarState = topAppBarStates.getOrPut(currentRoute) { TopAppBarState() }

	Scaffold(
		topBar = {
			TopAppBar(
				title = { currentTopAppBarState.title() },
				navigationIcon = { ProToolbarButton() },
				actions = {
					currentTopAppBarState.actions?.invoke()
					IconButton(
						modifier = Modifier.testTag(TestTags.TOOLBAR_SETTINGS),
						onClick = { if (topLevelBackStack.lastOrNull() == CoreAppRoute) topLevelBackStack.add(SettingsRoute) }
					) {
						Icon(imageVector = Icons.Outlined.Settings, contentDescription = stringResource(R.string.nav_settings))
					}
					Spacer(modifier = Modifier.width(8.dp))
				},
				colors = TopAppBarDefaults.topAppBarColors(
					containerColor = MaterialTheme.colorScheme.surface
				)
			)
		},
		bottomBar = {
			ShortNavigationBar {
				NAV_BAR_TAB_ROUTES.forEach { topLevelRoute ->
					ShortNavigationBarItem(
						modifier = Modifier.testTag(topLevelRoute.tag),
						selected = topLevelRoute == navBarScreenBackStack.topLevelKey,
						onClick = { navBarScreenBackStack.addTopLevel(topLevelRoute) },
						icon = {
							Icon(
								imageVector = ImageVector.vectorResource(topLevelRoute.icon),
								contentDescription = stringResource(topLevelRoute.label)
							)
						},
						label = { Text(stringResource(topLevelRoute.label)) }
					)
				}
			}
		}
	) { paddingValues ->
		Box(modifier = Modifier.padding(paddingValues)) {
			NavDisplay(
				backStack = navBarScreenBackStack.backStack,
				onBack = { navBarScreenBackStack.removeLast() },
				entryDecorators = listOf(
					rememberSaveableStateHolderNavEntryDecorator(),
					rememberViewModelStoreNavEntryDecorator()
				),
				entryProvider = entryProvider {
					entry<SessionsRoute>(metadata = instantTransitionMetadata) {
						SessionsScreen(
							onNavigateToDetails = { id ->
								topLevelBackStack.add(SessionDetailsRoute(id))
							},
							onAddSession = { selectedDate ->
								topLevelBackStack.add(CreateSessionRoute(selectedDate))
							},
							onScoreMatch = {
								if (topLevelBackStack.lastOrNull() == CoreAppRoute) topLevelBackStack.add(LiveScoreRoute)
							},
							topAppBarState = currentTopAppBarState
						)
					}
					entry<AnalyticsRoute>(metadata = instantTransitionMetadata) {
						AnalyticsScreen(
							onNavigateToSession = { id -> topLevelBackStack.add(SessionDetailsRoute(id)) },
							topAppBarState = currentTopAppBarState
						)
					}
				}
			)
		}
	}
}
