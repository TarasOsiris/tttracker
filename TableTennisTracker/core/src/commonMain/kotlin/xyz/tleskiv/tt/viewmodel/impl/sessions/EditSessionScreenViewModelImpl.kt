package xyz.tleskiv.tt.viewmodel.impl.sessions

import androidx.lifecycle.viewModelScope
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch
import kotlinx.datetime.LocalDateTime
import kotlinx.datetime.LocalTime
import xyz.tleskiv.tt.analytics.sessionEventProperties
import xyz.tleskiv.tt.data.model.enums.SessionType
import xyz.tleskiv.tt.di.components.AnalyticsService
import xyz.tleskiv.tt.model.mappers.toMatchInput
import xyz.tleskiv.tt.model.mappers.toPendingMatch
import xyz.tleskiv.tt.service.LiveMatchService
import xyz.tleskiv.tt.service.TrainingSessionService
import xyz.tleskiv.tt.util.ext.day
import xyz.tleskiv.tt.util.today
import xyz.tleskiv.tt.viewmodel.sessions.CreateSessionScreenViewModel
import xyz.tleskiv.tt.viewmodel.sessions.EditSessionScreenViewModel
import xyz.tleskiv.tt.viewmodel.sessions.EditSessionUiState
import xyz.tleskiv.tt.viewmodel.sessions.PendingMatch
import kotlin.uuid.Uuid

class EditSessionScreenViewModelImpl(
	sessionId: String,
	private val isFromLiveMatch: Boolean,
	private val sessionService: TrainingSessionService,
	private val analyticsService: AnalyticsService,
	private val liveMatchService: LiveMatchService
) : EditSessionScreenViewModel() {
	private val _uiState = MutableStateFlow(EditSessionUiState())
	override val uiState: StateFlow<EditSessionUiState> = _uiState.asStateFlow()

	override val inputData = CreateSessionScreenViewModel.InputData(viewModelScope, today())
	private lateinit var sessionUuid: Uuid
	private var isLinkedToHealth = false

	init {
		loadSession(sessionId)
	}

	private fun loadSession(sessionId: String) {
		viewModelScope.launch {
			val uuid = Uuid.parse(sessionId)
			sessionUuid = uuid
			val session = requireNotNull(sessionService.getSessionById(uuid)) {
				"Session not found"
			}

			inputData.selectedDate.value = session.day
			inputData.durationMinutes.value = session.durationMinutes
			inputData.rpeValue.value = session.rpe
			inputData.selectedSessionType.value = session.sessionType ?: SessionType.TECHNIQUE
			inputData.notes.value = session.notes.orEmpty()
			isLinkedToHealth = session.healthWorkoutId != null

			inputData.pendingMatches.value = session.matches.map { it.toPendingMatch() }
			if (isFromLiveMatch) liveMatchService.draft()?.let { inputData.addMatch(it.match) }

			_uiState.value = EditSessionUiState(isLoading = false)
		}
	}

	override fun saveSession(onSuccess: () -> Unit) {
		viewModelScope.launch {
			sessionService.editSession(
				id = sessionUuid,
				dateTime = LocalDateTime(inputData.selectedDate.value, LocalTime(12, 0)),
				durationMinutes = inputData.durationMinutes.value,
				rpe = inputData.rpeValue.value,
				sessionType = inputData.selectedSessionType.value,
				notes = inputData.notes.value.takeIf { it.isNotBlank() },
				matches = inputData.pendingMatches.value.map { it.toMatchInput() }
			)
			analyticsService.capture(
				"session_edited", sessionEventProperties(
					sessionType = inputData.selectedSessionType.value,
					durationMinutes = inputData.durationMinutes.value,
					rpe = inputData.rpeValue.value,
					matchCount = inputData.pendingMatches.value.size,
					isLinkedToHealth = isLinkedToHealth
				)
			)
			liveMatchService.sessionSaved(inputData.pendingMatches.value.map { it.id })
			onSuccess()
		}
	}

	override fun addPendingMatch(match: PendingMatch) = inputData.addMatch(match)

	override fun updatePendingMatch(match: PendingMatch) = inputData.updateMatch(match)

	override fun removePendingMatch(matchId: String) = inputData.removeMatch(matchId)
}
