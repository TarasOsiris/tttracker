package xyz.tleskiv.tt

import androidx.compose.ui.test.junit4.createAndroidComposeRule
import androidx.compose.ui.test.onAllNodesWithTag
import androidx.test.ext.junit.runners.AndroidJUnit4
import kotlinx.coroutines.runBlocking
import org.junit.After
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNotNull
import org.junit.Assert.assertNull
import org.junit.Before
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith
import org.koin.core.context.GlobalContext
import xyz.tleskiv.tt.data.model.enums.SessionType
import xyz.tleskiv.tt.service.LiveMatchService
import xyz.tleskiv.tt.service.TrainingSessionService
import xyz.tleskiv.tt.ui.TestTags
import xyz.tleskiv.tt.util.assertTextDisplayed
import xyz.tleskiv.tt.util.clickTag
import xyz.tleskiv.tt.util.clickText
import xyz.tleskiv.tt.util.closeSoftKeyboard
import xyz.tleskiv.tt.util.ext.day
import xyz.tleskiv.tt.util.idle
import xyz.tleskiv.tt.util.inputText
import xyz.tleskiv.tt.util.scrollToAndClickTag
import xyz.tleskiv.tt.util.str
import xyz.tleskiv.tt.util.today

@RunWith(AndroidJUnit4::class)
class LiveScoreTest {
	@get:Rule
	val composeTestRule = createAndroidComposeRule<MainActivity>()

	private val sessions: TrainingSessionService by lazy { GlobalContext.get().get() }
	private val liveMatch: LiveMatchService by lazy { GlobalContext.get().get() }

	@Before
	@After
	fun clearJournal() {
		runBlocking { sessions.deleteAllSessions() }
		liveMatch.discard()
		composeTestRule.idle()
	}

	@Test
	fun emptyJournal_displaysFirstRunCard() = with(composeTestRule) {
		waitForTag(TestTags.SESSIONS_FIRST_RUN)
		assertTextDisplayed(R.string.first_run_title)
	}

	@Test
	fun scoreMatch_winEveryGame_savesMatchToTodaysSession() = with(composeTestRule) {
		val opponentName = "Anna Kovac"
		val pointsToWinMatch = 33
		val expectedGames = 3 to 0
		val expectedNotes = "11-0, 11-0, 11-0"
		val today = today()

		clickTag(TestTags.SESSIONS_SCORE_MATCH)
		waitForTag(TestTags.SCREEN_LIVE_SCORE)
		inputText(TestTags.OPPONENT_FIELD, opponentName)
		closeSoftKeyboard()
		scrollToAndClickTag(TestTags.LIVE_SCORE_START)
		waitForTag(TestTags.LIVE_SCORE_MY_SIDE)
		repeat(pointsToWinMatch) { clickTag(TestTags.LIVE_SCORE_MY_SIDE) }

		waitForTag(TestTags.LIVE_SCORE_SAVE)
		assertTextDisplayed(R.string.live_score_you_won)
		scrollToAndClickTag(TestTags.LIVE_SCORE_SAVE)
		waitForTag(TestTags.SCREEN_SESSION_FORM)
		clickText(R.string.action_save)
		waitUntil { liveMatch.match.value == null }

		val saved = runBlocking { sessions.getAllSessions() }.single()
		val match = saved.matches.single()
		assertEquals(today, saved.day)
		assertEquals(SessionType.MATCH_PLAY, saved.sessionType)
		assertEquals(expectedGames, match.myGamesWon to match.opponentGamesWon)
		assertEquals(expectedNotes, match.notes)
	}

	@Test
	fun recreateActivity_duringMatch_keepsTheScore() = with(composeTestRule) {
		val myPoints = 4

		clickTag(TestTags.SESSIONS_SCORE_MATCH)
		waitForTag(TestTags.SCREEN_LIVE_SCORE)
		scrollToAndClickTag(TestTags.LIVE_SCORE_START)
		waitForTag(TestTags.LIVE_SCORE_MY_SIDE)
		repeat(myPoints) { clickTag(TestTags.LIVE_SCORE_MY_SIDE) }
		activityRule.scenario.recreate()

		waitForTag(TestTags.SESSIONS_LIVE_MATCH)
		clickTag(TestTags.SESSIONS_LIVE_MATCH)
		waitForTag(TestTags.LIVE_SCORE_MY_SIDE)
		assertTextDisplayed("$myPoints")
	}

	@Test
	fun discardMatch_afterConfirm_removesIt() = with(composeTestRule) {
		clickTag(TestTags.SESSIONS_SCORE_MATCH)
		waitForTag(TestTags.SCREEN_LIVE_SCORE)
		scrollToAndClickTag(TestTags.LIVE_SCORE_START)
		waitForTag(TestTags.LIVE_SCORE_MY_SIDE)
		assertNotNull(liveMatch.match.value)

		clickTag(TestTags.LIVE_SCORE_END)
		clickText(str(R.string.live_score_discard))
		assertTextDisplayed(R.string.live_score_discard_title)
		clickTag(TestTags.DIALOG_CONFIRM)

		waitForTag(TestTags.SESSIONS_SCORE_MATCH)
		assertNull(liveMatch.match.value)
	}

	private fun waitForTag(tag: String, timeoutMillis: Long = 10_000) = with(composeTestRule) {
		waitUntil(timeoutMillis) { onAllNodesWithTag(tag).fetchSemanticsNodes().isNotEmpty() }
	}
}
