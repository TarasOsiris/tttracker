package xyz.tleskiv.tt.di

import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import org.koin.core.module.dsl.singleOf
import org.koin.dsl.bind
import org.koin.dsl.module
import xyz.tleskiv.tt.service.InsightsService
import xyz.tleskiv.tt.service.LiveMatchService
import xyz.tleskiv.tt.service.MatchService
import xyz.tleskiv.tt.service.OpponentService
import xyz.tleskiv.tt.service.ReviewPromptService
import xyz.tleskiv.tt.service.TrainingAnalyticsService
import xyz.tleskiv.tt.service.TrainingSessionService
import xyz.tleskiv.tt.service.UserIdService
import xyz.tleskiv.tt.service.UserPreferencesService
import xyz.tleskiv.tt.service.impl.InsightsServiceImpl
import xyz.tleskiv.tt.service.impl.LiveMatchServiceImpl
import xyz.tleskiv.tt.service.impl.MatchServiceImpl
import xyz.tleskiv.tt.service.impl.OpponentServiceImpl
import xyz.tleskiv.tt.service.impl.ReviewPromptServiceImpl
import xyz.tleskiv.tt.service.impl.TrainingAnalyticsServiceImpl
import xyz.tleskiv.tt.service.impl.TrainingSessionServiceImpl
import xyz.tleskiv.tt.service.impl.UserIdServiceImpl
import xyz.tleskiv.tt.service.impl.UserPreferencesServiceImpl

val serviceModule = module {
	singleOf(::TrainingSessionServiceImpl) bind TrainingSessionService::class
	singleOf(::TrainingAnalyticsServiceImpl) bind TrainingAnalyticsService::class
	singleOf(::InsightsServiceImpl) bind InsightsService::class
	singleOf(::UserPreferencesServiceImpl) bind UserPreferencesService::class
	singleOf(::UserIdServiceImpl) bind UserIdService::class
	singleOf(::OpponentServiceImpl) bind OpponentService::class
	singleOf(::MatchServiceImpl) bind MatchService::class
	single<LiveMatchService> {
		LiveMatchServiceImpl(get(), get(), get(), get(), CoroutineScope(SupervisorJob() + Dispatchers.Default))
	}
	single<ReviewPromptService> { ReviewPromptServiceImpl(get(), get(), get()) }
}