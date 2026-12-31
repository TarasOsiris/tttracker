package xyz.tleskiv.tt.di

import kotlinx.datetime.LocalDate
import org.koin.core.module.dsl.viewModel
import org.koin.core.module.dsl.viewModelOf
import org.koin.dsl.bind
import org.koin.dsl.module
import xyz.tleskiv.tt.viewmodel.AppViewModel
import xyz.tleskiv.tt.viewmodel.DebugScreenViewModel
import xyz.tleskiv.tt.viewmodel.SettingsViewModel
import xyz.tleskiv.tt.viewmodel.analytics.AnalyticsScreenViewModel
import xyz.tleskiv.tt.viewmodel.dialogs.AddMatchDialogViewModel
import xyz.tleskiv.tt.viewmodel.dialogs.AddOpponentDialogViewModel
import xyz.tleskiv.tt.viewmodel.dialogs.EditOpponentDialogViewModel
import xyz.tleskiv.tt.viewmodel.health.HealthWorkoutPickerViewModel
import xyz.tleskiv.tt.viewmodel.health.SessionHealthViewModel
import xyz.tleskiv.tt.viewmodel.impl.analytics.AnalyticsScreenViewModelImpl
import xyz.tleskiv.tt.viewmodel.impl.dialogs.AddMatchDialogViewModelImpl
import xyz.tleskiv.tt.viewmodel.impl.dialogs.AddOpponentDialogViewModelImpl
import xyz.tleskiv.tt.viewmodel.impl.dialogs.EditOpponentDialogViewModelImpl
import xyz.tleskiv.tt.viewmodel.impl.health.HealthWorkoutPickerViewModelImpl
import xyz.tleskiv.tt.viewmodel.impl.health.SessionHealthViewModelImpl
import xyz.tleskiv.tt.viewmodel.impl.livematch.LiveScoreScreenViewModelImpl
import xyz.tleskiv.tt.viewmodel.impl.sessions.CreateSessionScreenViewModelImpl
import xyz.tleskiv.tt.viewmodel.impl.sessions.EditSessionScreenViewModelImpl
import xyz.tleskiv.tt.viewmodel.impl.sessions.SessionDetailsScreenViewModelImpl
import xyz.tleskiv.tt.viewmodel.impl.sessions.SessionsScreenViewModelImpl
import xyz.tleskiv.tt.viewmodel.impl.settings.DataExportViewModelImpl
import xyz.tleskiv.tt.viewmodel.impl.settings.GeneralSettingsScreenViewModelImpl
import xyz.tleskiv.tt.viewmodel.impl.settings.OpponentsScreenViewModelImpl
import xyz.tleskiv.tt.viewmodel.livematch.LiveScoreScreenViewModel
import xyz.tleskiv.tt.viewmodel.sessions.CreateSessionScreenViewModel
import xyz.tleskiv.tt.viewmodel.sessions.EditSessionScreenViewModel
import xyz.tleskiv.tt.viewmodel.sessions.PendingMatch
import xyz.tleskiv.tt.viewmodel.sessions.SessionDetailsScreenViewModel
import xyz.tleskiv.tt.viewmodel.sessions.SessionsScreenViewModel
import xyz.tleskiv.tt.viewmodel.settings.DataExportViewModel
import xyz.tleskiv.tt.viewmodel.settings.GeneralSettingsScreenViewModel
import xyz.tleskiv.tt.viewmodel.settings.OpponentsScreenViewModel
import kotlin.uuid.Uuid

val viewModelModule = module {
	viewModelOf(::SessionsScreenViewModelImpl) bind SessionsScreenViewModel::class
	viewModelOf(::AnalyticsScreenViewModelImpl) bind AnalyticsScreenViewModel::class
	viewModel<CreateSessionScreenViewModel> { params ->
		CreateSessionScreenViewModelImpl(
			params.getOrNull<LocalDate>(), params.getOrNull<Boolean>() ?: false, get(), get(), get(), get(), get(), get()
		)
	}
	viewModel<HealthWorkoutPickerViewModel> { params ->
		HealthWorkoutPickerViewModelImpl(params.getOrNull<HealthWorkoutPickerViewModel.Target>(), get(), get())
	}
	viewModel<SessionHealthViewModel> { params -> SessionHealthViewModelImpl(params.get<String>(), get(), get(), get()) }
	viewModel<EditSessionScreenViewModel> { params ->
		EditSessionScreenViewModelImpl(params.get<String>(), params.getOrNull<Boolean>() ?: false, get(), get(), get())
	}
	viewModelOf(::LiveScoreScreenViewModelImpl) bind LiveScoreScreenViewModel::class
	viewModelOf(::SessionDetailsScreenViewModelImpl) bind SessionDetailsScreenViewModel::class
	viewModelOf(::GeneralSettingsScreenViewModelImpl) bind GeneralSettingsScreenViewModel::class
	viewModelOf(::OpponentsScreenViewModelImpl) bind OpponentsScreenViewModel::class
	viewModelOf(::DataExportViewModelImpl) bind DataExportViewModel::class
	viewModel<AddMatchDialogViewModel> { params ->
		AddMatchDialogViewModelImpl(params.getOrNull<PendingMatch>(), get())
	}
	viewModelOf(::AddOpponentDialogViewModelImpl) bind AddOpponentDialogViewModel::class
	viewModel<EditOpponentDialogViewModel> { params ->
		EditOpponentDialogViewModelImpl(params.get<Uuid>(), get(), get())
	}
	viewModelOf(::AppViewModel)
	viewModelOf(::SettingsViewModel)
	viewModelOf(::DebugScreenViewModel)
}

