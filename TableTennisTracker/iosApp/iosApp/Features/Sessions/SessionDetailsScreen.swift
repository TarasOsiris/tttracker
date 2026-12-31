import SwiftUI

struct SessionDetailsScreen: View {
    /// Opens the form for the session, which the container presents so that a rotation keeps it.
    private let onEdit: (_ day: Date) -> Void

    /// Clears the container's selection, which pops the pushed copy and empties the detail column.
    private let onDelete: () -> Void

    @StateModel private var model: SessionDetailsModel
    @StateModel private var health = SessionHealthModel()

    @State private var confirmsDelete = false

    init(sessionId: String, onEdit: @escaping (_ day: Date) -> Void, onDelete: @escaping () -> Void) {
        _model = StateModel(wrappedValue: SessionDetailsModel(sessionId: sessionId))
        self.onEdit = onEdit
        self.onDelete = onDelete
    }

    var body: some View {
        Group {
            if let session = model.session {
                SessionDetailsList(session: session, health: health)
            } else if model.isLoading {
                ProgressView().frame(maxWidth: .infinity, maxHeight: .infinity)
            } else {
                ContentUnavailableView(L.titleError, systemImage: "exclamationmark.triangle")
            }
        }
        .accessibilityIdentifier("screen.sessionDetails")
        .navigationTitle(model.session?.title ?? "")
        .navigationBarTitleDisplayMode(.inline)
        .toolbar {
            if let session = model.session {
                ToolbarItem(placement: .topBarTrailing) {
                    Button(L.actionEdit) { onEdit(session.day) }
                }
                ToolbarItem(placement: .topBarTrailing) {
                    Button(L.actionDelete, systemImage: "trash", role: .destructive) {
                        confirmsDelete = true
                    }
                    // Attached to the button that opens it, so the dialog animates out of its
                    // source rather than out of the screen.
                    .confirmationDialog(
                        L.deleteSessionTitle,
                        isPresented: $confirmsDelete,
                        titleVisibility: .visible
                    ) {
                        Button(L.actionDelete, role: .destructive, action: delete)
                        Button(L.actionCancel, role: .cancel) {}
                    } message: {
                        Text(L.deleteSessionMessage)
                    }
                }
            }
        }
        .failureAlert($model.failure)
        .failureAlert($health.failure)
    }

    private func delete() {
        Task { if await model.delete() { onDelete() } }
    }
}
