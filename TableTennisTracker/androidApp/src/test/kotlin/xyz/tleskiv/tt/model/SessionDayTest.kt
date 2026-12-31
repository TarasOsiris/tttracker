package xyz.tleskiv.tt.model

import io.kotest.core.spec.style.FunSpec
import io.kotest.matchers.shouldBe
import kotlinx.datetime.LocalDate
import kotlinx.datetime.TimeZone
import kotlinx.datetime.atStartOfDayIn
import xyz.tleskiv.tt.data.model.TrainingSession
import xyz.tleskiv.tt.data.model.enums.SessionType
import xyz.tleskiv.tt.model.mappers.toSessionUiModel
import kotlin.uuid.Uuid
import java.util.TimeZone as JavaTimeZone

class SessionDayTest : FunSpec({

	val loggedDay = LocalDate(2026, 12, 31)
	val deviceZones = listOf("America/Sao_Paulo", "Pacific/Honolulu", "Europe/Kyiv", "Pacific/Auckland")
	val originalZone = JavaTimeZone.getDefault()

	fun sessionOn(day: LocalDate) = TrainingSession(
		id = Uuid.random(),
		date = day.atStartOfDayIn(TimeZone.UTC).toEpochMilliseconds(),
		durationMinutes = 90,
		rpe = 5,
		sessionType = SessionType.TECHNIQUE,
		notes = null,
		matches = emptyList(),
		createdAt = 0L,
		updatedAt = 0L
	)

	afterTest { JavaTimeZone.setDefault(originalZone) }

	deviceZones.forEach { zone ->
		test("toSessionUiModel_deviceIn${zone.substringAfter('/')}_keepsTheLoggedDay") {
			JavaTimeZone.setDefault(JavaTimeZone.getTimeZone(zone))

			sessionOn(loggedDay).toSessionUiModel().date shouldBe loggedDay
		}
	}
})
