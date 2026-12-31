package xyz.tleskiv.tt.ui

import xyz.tleskiv.tt.pro.PaywallSource

object TestTags {
	const val DURATION_SLIDER = "duration_slider"
	const val RPE_SLIDER = "rpe_slider"
	const val NOTES_FIELD = "notes_field"
	const val OPPONENT_FIELD = "opponent_field"
	const val ADD_MATCH_DIALOG_CONTENT = "add_match_dialog_content"
	const val ADD_MATCH_DIALOG_SAVE = "add_match_dialog_save"
	const val DIALOG_CONFIRM = "dialog_confirm"
	const val MY_SCORE_PLUS = "my_score_plus"
	const val OPPONENT_SCORE_PLUS = "opponent_score_plus"
	const val DEBUG_SEED_SHOWCASE = "debug_seed_showcase"

	const val TAB_SESSIONS = "tab_sessions"
	const val TAB_ANALYTICS = "tab_analytics"
	const val TOOLBAR_SETTINGS = "toolbar_settings"
	const val PRO_TOOLBAR = "pro_toolbar"
	const val SETTINGS_PRO_BANNER = "settings_pro_banner"
	const val SETTINGS_RESTORE = "settings_restore"
	const val SETTINGS_EXPORT = "settings_export"
	const val GENERAL_ACCENT = "general_accent"

	fun proUnlock(source: PaywallSource) = "pro_unlock_${source.value}"

	const val SESSIONS_ADD = "sessions_add"
	const val SESSION_FORM_IMPORT_HEALTH = "session_form_import_health"
	const val SESSION_LINK_HEALTH = "session_link_health"
	const val HEALTH_WORKOUT_ROW = "health_workout_row"
	const val SESSIONS_SCORE_MATCH = "sessions_score_match"
	const val SESSIONS_LIVE_MATCH = "sessions_live_match"
	const val SESSIONS_FIRST_RUN = "sessions_first_run"
	const val SCREEN_LIVE_SCORE = "screen_live_score"
	const val LIVE_SCORE_START = "live_score_start"
	const val LIVE_SCORE_MY_SIDE = "live_score_my_side"
	const val LIVE_SCORE_OPPONENT_SIDE = "live_score_opponent_side"
	const val LIVE_SCORE_UNDO = "live_score_undo"
	const val LIVE_SCORE_END = "live_score_end"
	const val LIVE_SCORE_SAVE = "live_score_save"
	const val SESSIONS_TODAY = "sessions_today"
	const val SESSION_ROW = "session_row"
	const val CALENDAR_WEEK_MODE = "calendar_week_mode"
	const val CALENDAR_MONTH_MODE = "calendar_month_mode"

	const val SETTINGS_GENERAL = "settings_general"
	const val SETTINGS_OPPONENTS = "settings_opponents"
	const val SETTINGS_DEBUG = "settings_debug"

	const val SCREEN_ANALYTICS = "screen_analytics"
	const val SCREEN_OPPONENTS = "screen_opponents"
	const val SCREEN_GENERAL = "screen_general"
	const val SCREEN_SESSION_FORM = "screen_session_form"
	const val SESSION_FORM_ADD_MATCH = "session_form_add_match"
}
