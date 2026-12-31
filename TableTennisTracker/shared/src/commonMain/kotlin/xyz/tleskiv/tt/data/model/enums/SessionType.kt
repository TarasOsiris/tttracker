package xyz.tleskiv.tt.data.model.enums

enum class SessionType(val dbValue: String) {
	TECHNIQUE("technique"),
	MATCH_PLAY("match_play"),
	TOURNAMENT("tournament"),
	SERVE_PRACTICE("serve_practice"),
	PHYSICAL("physical"),
	FREE_PLAY("free_play"),
	OTHER("other");

	/** Sessions that consist of matches: the form asks for them first, and a scored match joins them. */
	val isMatchBased: Boolean get() = this == MATCH_PLAY || this == TOURNAMENT

	companion object {
		fun fromDb(value: String): SessionType =
			entries.firstOrNull { it.dbValue == value }
				?: error("Unknown SessionType: $value")
	}
}