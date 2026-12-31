package xyz.tleskiv.tt

import android.graphics.Bitmap
import androidx.compose.ui.test.hasAnyDescendant
import androidx.compose.ui.test.hasScrollToIndexAction
import androidx.compose.ui.test.hasTestTag
import androidx.compose.ui.test.junit4.createAndroidComposeRule
import androidx.compose.ui.test.onAllNodesWithTag
import androidx.compose.ui.test.performScrollToIndex
import androidx.test.core.app.takeScreenshot
import androidx.test.ext.junit.runners.AndroidJUnit4
import androidx.test.platform.app.InstrumentationRegistry
import androidx.test.services.storage.TestStorage
import kotlinx.coroutines.runBlocking
import org.junit.Assert.assertEquals
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith
import org.koin.core.context.GlobalContext
import xyz.tleskiv.tt.model.AppLocale
import xyz.tleskiv.tt.model.AppThemeMode
import xyz.tleskiv.tt.pro.ProModel
import xyz.tleskiv.tt.repo.UserPreferencesRepository
import xyz.tleskiv.tt.service.LiveMatchService
import xyz.tleskiv.tt.service.OpponentService
import xyz.tleskiv.tt.service.TrainingSessionService
import xyz.tleskiv.tt.showcase.ShowcaseData
import xyz.tleskiv.tt.showcase.ShowcaseSeeder
import xyz.tleskiv.tt.ui.TestTags
import xyz.tleskiv.tt.util.clickTag
import xyz.tleskiv.tt.util.idle
import xyz.tleskiv.tt.util.pressBack
import xyz.tleskiv.tt.util.scrollToAndClickTag

/// Captures the Play Store screenshots, one pass per app language.
///
/// Unlike the iOS run this seeds and switches language by calling into `:core` directly —
/// instrumentation tests share the app's process, so there is no reason to drive the debug screen
/// or the language picker through the UI. The dataset is [ShowcaseData], the same rows the iPhone
/// and iPad runs write.
///
/// Nothing is addressed by text: every app language goes past and a string lookup would work in one.
@RunWith(AndroidJUnit4::class)
class StoreScreenshotTest {

	@get:Rule
	val composeTestRule = createAndroidComposeRule<MainActivity>()

	private val storage = TestStorage()

	private val preferences: UserPreferencesRepository by lazy { GlobalContext.get().get() }

	private val expectedWidth = 1080
	private val expectedHeight = 2160

	@Test
	fun capturesEveryLocale() {
		// The listing shows the Pro features themselves, not the PRO pill, banner and locks.
		composeTestRule.runOnUiThread { GlobalContext.get().get<ProModel>().hideUpsellForScreenshots() }

		// Re-seeded per language, not seeded once: the session notes are user content, so
		// `ShowcaseSeeder` writes the translation for the language it is handed.
		for (locale in locales) {
			setLocale(locale)
			seedShowcaseData(locale.languageTag)
			capturePass(locale.languageTag)
		}

		setLocale(AppLocale.ENGLISH)
		setTheme(AppThemeMode.SYSTEM)
	}

	private fun capturePass(locale: String) = with(composeTestRule) {
		setTheme(AppThemeMode.LIGHT)

		clickTag(TestTags.TAB_SESSIONS)
		idle()
		capture(locale, "01-sessions")

		showLastTournament()
		capture(locale, "10-journal")
		clickTag(TestTags.SESSIONS_TODAY)
		idle()

		clickTag(TestTags.SESSIONS_ADD)
		waitForTag(TestTags.SCREEN_SESSION_FORM)
		capture(locale, "02-sessionForm")

		scrollToAndClickTag(TestTags.SESSION_FORM_ADD_MATCH)
		waitForTag(TestTags.ADD_MATCH_DIALOG_CONTENT)
		capture(locale, "04-matchEditor")
		goBack(times = 2)

		clickTag(TestTags.TAB_SESSIONS)
		clickTag(TestTags.CALENDAR_MONTH_MODE)
		idle()
		capture(locale, "05-calendar")
		clickTag(TestTags.CALENDAR_WEEK_MODE)

		clickTag(TestTags.TAB_ANALYTICS)
		waitForTag(TestTags.SCREEN_ANALYTICS)
		capture(locale, "03-analytics")

		clickTag(TestTags.TOOLBAR_SETTINGS)
		scrollToAndClickTag(TestTags.SETTINGS_OPPONENTS)
		waitForTag(TestTags.SCREEN_OPPONENTS)
		capture(locale, "06-opponents")
		goBack()

		scrollToAndClickTag(TestTags.SETTINGS_GENERAL)
		waitForTag(TestTags.SCREEN_GENERAL)
		capture(locale, "08-settings")
		goBack(times = 2)

		captureLiveScore(locale)

		setTheme(AppThemeMode.DARK)
		clickTag(TestTags.TAB_SESSIONS)
		idle()
		capture(locale, "07-dark")
	}

	/// The days around today are half empty; the days from the last tournament on have results and training.
	/// Each day is two rows, a header and one session or the empty text, because the showcase never has
	/// two sessions on a day.
	private fun showLastTournament() = with(composeTestRule) {
		val listRangeDays = 365
		val daysAgo = 5
		val rowsPerDay = 2
		onNode(hasScrollToIndexAction() and hasAnyDescendant(hasTestTag(TestTags.SESSION_ROW)))
			.performScrollToIndex((listRangeDays - daysAgo) * rowsPerDay)
		idle()
	}

	/// A match in its fourth game, scored through the service: the showcase needs the board, not 70 taps.
	private fun captureLiveScore(locale: String) = with(composeTestRule) {
		val liveMatch: LiveMatchService = GlobalContext.get().get()
		clickTag(TestTags.TAB_SESSIONS)
		runOnUiThread {
			ShowcaseSeeder(GlobalContext.get().get(), GlobalContext.get().get()).startLiveMatch(liveMatch)
		}
		waitForTag(TestTags.SESSIONS_LIVE_MATCH)
		clickTag(TestTags.SESSIONS_LIVE_MATCH)
		waitForTag(TestTags.LIVE_SCORE_MY_SIDE)
		capture(locale, "09-liveScore")
		goBack()
		runOnUiThread { liveMatch.discard() }
		idle()
	}

	// MARK: Data and preferences

	private fun seedShowcaseData(languageTag: String) {
		val koin = GlobalContext.get()
		val sessions: TrainingSessionService = koin.get()
		val opponents: OpponentService = koin.get()

		runBlocking {
			sessions.deleteAllSessions()
			opponents.deleteAllOpponents()
			ShowcaseSeeder(sessions, opponents).seed(languageTag)

			val written = sessions.getAllSessions().size
			assertEquals("seeding wrote the wrong number of sessions", ShowcaseData.sessions.size, written)
		}
		composeTestRule.idle()
	}

	/// The whole tree is re-keyed on `currentLocale` in `App.kt`, so writing the preference is all it
	/// takes — driving the picker would only add a chance per language to tap the wrong localized row.
	private fun setLocale(locale: AppLocale) {
		runBlocking { preferences.setAppLocale(locale) }
		composeTestRule.idle()
	}

	private fun setTheme(mode: AppThemeMode) {
		runBlocking { preferences.setThemeMode(mode) }
		composeTestRule.idle()
	}

	// MARK: Capture

	/// `androidx.test.core.app.takeScreenshot` rather than a `screencap` shell-out: it forces every
	/// global window to redraw and retries the UiAutomation call, which is what makes a Compose frame
	/// come out whole rather than half-composed.
	private fun capture(locale: String, screen: String) {
		composeTestRule.idle()
		InstrumentationRegistry.getInstrumentation().waitForIdleSync()

		val bitmap: Bitmap = takeScreenshot()
		assertEquals("unexpected screenshot width", expectedWidth, bitmap.width)
		assertEquals("unexpected screenshot height", expectedHeight, bitmap.height)

		storage.openOutputFile("android/$locale/$screen.png").use { output ->
			bitmap.compress(Bitmap.CompressFormat.PNG, 100, output)
		}
		bitmap.recycle()
	}

	// MARK: Navigation helpers

	private fun waitForTag(tag: String, timeoutMillis: Long = 10_000) = with(composeTestRule) {
		waitUntil(timeoutMillis) { onAllNodesWithTag(tag).fetchSemanticsNodes().isNotEmpty() }
	}

	private fun goBack(times: Int = 1) {
		repeat(times) {
			pressBack()
			composeTestRule.idle()
		}
	}

	private companion object {
		/// Every language the app ships. `SYSTEM` is skipped: it resolves to whatever the emulator is
		/// set to, which is not a language the store lists.
		///
		/// `-Pandroid.testInstrumentationRunnerArguments.locales=de,zh-TW` narrows the run to those
		/// language tags — the way to re-capture one language without waiting for all of them.
		val locales: List<AppLocale>
			get() {
				val shipped = AppLocale.entries.filter { it != AppLocale.SYSTEM }
				val requested = InstrumentationRegistry.getArguments().getString("locales")
					?.split(',')?.map { it.trim() }?.filter { it.isNotEmpty() }
					?: return shipped
				return shipped.filter { it.languageTag in requested }
			}
	}
}
