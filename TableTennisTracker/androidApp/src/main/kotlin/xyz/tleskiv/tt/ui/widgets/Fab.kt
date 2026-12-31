package xyz.tleskiv.tt.ui.widgets

import androidx.annotation.StringRes
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.material3.FloatingActionButtonDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.MediumFloatingActionButton
import androidx.compose.material3.SmallFloatingActionButton
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.unit.dp

val FabContainerSize = 80.dp
val FabMargin = 16.dp

// Clearance a list needs so its last row can scroll clear of a floating AddFab.
val FabListBottomPadding = FabContainerSize + FabMargin * 2

// The touch target of a SecondaryFab, which a list under it must leave free as well.
val SecondaryFabHeight = 48.dp

@Composable
fun AddFab(
	onClick: () -> Unit,
	icon: ImageVector,
	@StringRes contentDescription: Int,
	containerColor: Color,
	contentColor: Color,
	modifier: Modifier = Modifier
) {
	MediumFloatingActionButton(
		onClick = onClick,
		modifier = modifier.padding(FabMargin),
		shape = FloatingActionButtonDefaults.mediumShape,
		containerColor = containerColor,
		contentColor = contentColor
	) {
		Icon(
			imageVector = icon,
			contentDescription = stringResource(contentDescription),
			modifier = Modifier.size(FloatingActionButtonDefaults.MediumIconSize)
		)
	}
}

/** A smaller action next to an [AddFab], which keeps the margins. */
@Composable
fun SecondaryFab(
	onClick: () -> Unit,
	icon: ImageVector,
	@StringRes contentDescription: Int,
	modifier: Modifier = Modifier
) {
	SmallFloatingActionButton(
		onClick = onClick,
		modifier = modifier,
		containerColor = MaterialTheme.colorScheme.secondaryContainer,
		contentColor = MaterialTheme.colorScheme.onSecondaryContainer
	) {
		Icon(imageVector = icon, contentDescription = stringResource(contentDescription))
	}
}
