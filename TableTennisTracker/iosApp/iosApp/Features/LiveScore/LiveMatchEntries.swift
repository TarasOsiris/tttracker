import Shared
import SwiftUI

/// The small round button above the add button that opens the Live Score screen.
struct ScoreMatchButton: View {
    let action: () -> Void

    static let diameter: CGFloat = 48

    /// The glass style adds its own padding around the icon.
    private static let glassPadding: CGFloat = 14

    var body: some View {
        button
            .accessibilityLabel(L.liveScoreAction)
            .accessibilityIdentifier("sessions.scoreMatch")
    }

    @ViewBuilder private var button: some View {
        if #available(iOS 26.0, *) {
            Button(action: action) { icon(diameter: Self.diameter - Self.glassPadding) }
                .buttonStyle(.glass)
                .buttonBorderShape(.circle)
        } else {
            Button(action: action) {
                icon(diameter: Self.diameter)
                    .background(.regularMaterial, in: Circle())
                    .shadow(color: .black.opacity(0.15), radius: 4, y: 2)
            }
            .buttonStyle(.plain)
        }
    }

    private func icon(diameter: CGFloat) -> some View {
        Image(systemName: "numbers.rectangle")
            .font(.body.weight(.semibold))
            .foregroundStyle(.tint)
            .frame(width: diameter, height: diameter)
    }
}

/// The way back to a match that is still being scored.
struct LiveMatchBanner: View {
    let match: LiveMatch
    let action: () -> Void

    var body: some View {
        Button(action: action) {
            HStack(spacing: 12) {
                Image(systemName: "numbers.rectangle").foregroundStyle(.tint)
                VStack(alignment: .leading, spacing: 2) {
                    Text(L.liveScoreInProgress).font(.subheadline.weight(.semibold))
                    Text(match.summaryText).font(.subheadline).foregroundStyle(.secondary).lineLimit(1)
                }
                Spacer(minLength: 0)
                Text(L.liveScoreResume).font(.subheadline.weight(.semibold)).foregroundStyle(.tint)
            }
            .padding(.horizontal, 16)
            .padding(.vertical, 12)
            .background(.tint.opacity(0.12))
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .accessibilityElement(children: .combine)
        .accessibilityIdentifier("sessions.liveMatch")
    }
}

/// What an empty journal shows on today, in place of "No sessions".
struct FirstRunCard: View {
    let onScoreMatch: () -> Void
    let onAddSession: () -> Void

    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            VStack(alignment: .leading, spacing: 4) {
                Text(L.firstRunTitle).font(.headline)
                Text(L.firstRunMessage).font(.subheadline).foregroundStyle(.secondary)
            }
            Button(action: onScoreMatch) {
                Text(L.liveScoreAction).frame(maxWidth: .infinity)
            }
            .buttonStyle(.borderedProminent)
            Button(action: onAddSession) {
                Text(L.actionAddSession).frame(maxWidth: .infinity)
            }
            .buttonStyle(.bordered)
        }
        .controlSize(.large)
        .padding(16)
        .background(Color(.secondarySystemBackground), in: RoundedRectangle(cornerRadius: 16))
        .accessibilityIdentifier("sessions.firstRun")
    }
}
