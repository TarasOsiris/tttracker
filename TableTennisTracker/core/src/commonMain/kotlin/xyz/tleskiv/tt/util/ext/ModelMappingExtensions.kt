package xyz.tleskiv.tt.util.ext

import kotlinx.datetime.LocalDate
import kotlinx.datetime.TimeZone
import kotlinx.datetime.atStartOfDayIn
import kotlinx.datetime.toLocalDateTime
import xyz.tleskiv.tt.data.model.TrainingSession
import kotlin.time.Instant

/**
 * Converts epoch milliseconds to [LocalDate] using UTC time zone.
 * Useful for date pickers that work in UTC.
 */
fun Long.toLocalDateUtc(): LocalDate =
	Instant.fromEpochMilliseconds(this)
		.toLocalDateTime(TimeZone.UTC).date

/**
 * The calendar day the session is on. The column holds the start of that day in UTC, so it must be read in UTC:
 * in the device's own zone, the day before comes out anywhere west of Greenwich.
 */
val TrainingSession.day: LocalDate get() = date.toLocalDateUtc()

/**
 * Converts [LocalDate] to epoch milliseconds at start of day in UTC.
 */
fun LocalDate.toEpochMillis(): Long = atStartOfDayIn(TimeZone.UTC).toEpochMilliseconds()
