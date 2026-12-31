package xyz.tleskiv.tt.service

import xyz.tleskiv.tt.di.components.AnalyticsService
import xyz.tleskiv.tt.repo.MetadataRepository
import kotlin.time.Clock
import kotlin.time.Duration
import kotlin.time.Instant

internal class InMemoryMetadataRepository : MetadataRepository {
	val stored = mutableMapOf<String, String>()
	var failsToRead = false

	override suspend fun getValue(key: String): String? = stored[key]
	override suspend fun getValues(keys: Collection<String>): Map<String, String> {
		if (failsToRead) error("The database is locked")
		return stored.filterKeys { it in keys }
	}
	override suspend fun setValue(key: String, value: String) {
		stored[key] = value
	}

	override suspend fun update(values: Map<String, String>, deletedKeys: Collection<String>) {
		stored += values
		stored -= deletedKeys
	}
}

internal class RecordingAnalyticsService : AnalyticsService {
	val events = mutableListOf<Pair<String, Map<String, Any>?>>()

	override fun capture(event: String, properties: Map<String, Any>?) {
		events += event to properties
	}

	override fun screen(screenName: String, properties: Map<String, Any>?) = Unit
	override fun identify(userId: String, properties: Map<String, Any>?) = Unit
	override fun reset() = Unit
}

internal class MovableClock(private var current: Instant) : Clock {
	override fun now(): Instant = current

	fun advance(by: Duration) {
		current += by
	}
}
