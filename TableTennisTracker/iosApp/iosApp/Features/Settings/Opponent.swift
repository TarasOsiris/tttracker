import Foundation
import Shared

/// View-facing opponent.
///
/// `:core` now hands out the shared domain model with typed enums, so this only normalises for the
/// UI: blank strings become `nil`, and the id becomes a Swift-friendly `String`.
struct Opponent: Identifiable, Hashable {
    let id: String
    let name: String
    let club: String?
    let rating: Double?
    let handedness: Handed?
    let style: Style?
    let notes: String?

    var initial: String { name.first.map { String($0).uppercased() } ?? "?" }
    var ratingText: String? { rating.map { L.opponentRatingFormat(Int($0)) } }

    var subtitle: String? {
        [club, ratingText].compactMap { $0 }.joined(separator: " • ").nilIfBlank
    }
}

extension Opponent {
    init(_ model: Shared.Opponent) {
        id = model.id.stringId
        name = model.name
        club = model.club?.nilIfBlank
        rating = model.rating?.doubleValue
        handedness = Handed(model.handedness)
        style = Style(model.style)
        notes = model.notes?.nilIfBlank
    }
}

extension [Opponent] {
    /// How many name suggestions the Compose `OpponentField` offers.
    private static var suggestionLimit: Int { 5 }

    /// Known opponents whose name contains what has been typed, minus an exact hit — once the name
    /// matches there is nothing left to suggest.
    func suggestions(for name: String) -> [Opponent] {
        let query = name.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !query.isEmpty else { return Array(prefix(Self.suggestionLimit)) }
        guard !contains(where: { $0.name.caseInsensitiveCompare(query) == .orderedSame }) else { return [] }
        // `localizedStandardContains` is the Finder-style match: diacritic- and width-insensitive
        // as well as caseless, so "jan" finds "Ján" across a roster spanning every app locale.
        return Array(filter { $0.name.localizedStandardContains(query) }.prefix(Self.suggestionLimit))
    }
}
