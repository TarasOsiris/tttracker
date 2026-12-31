import SwiftUI

/// The form rows an opponent is named with: the field, then the known opponents that match it.
struct OpponentNameRows: View {
    var title = L.labelOpponent
    @Binding var name: String
    let suggestions: [Opponent]
    let onChoose: (Opponent) -> Void

    var body: some View {
        TextField(title, text: $name)
            .textInputAutocapitalization(.words)
            .autocorrectionDisabled()
            .accessibilityIdentifier("opponent.name")

        ForEach(suggestions) { opponent in
            Button {
                onChoose(opponent)
            } label: {
                HStack {
                    Text(opponent.name).foregroundStyle(.primary)
                    if let subtitle = opponent.subtitle {
                        Text(subtitle).font(.caption).foregroundStyle(.secondary)
                    }
                    Spacer()
                }
            }
            .accessibilityElement(children: .combine)
        }
    }
}
