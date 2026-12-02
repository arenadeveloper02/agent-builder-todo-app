"use client"

interface ConfirmDialogProps {
  open: boolean
  title: string
  message: string
  busy: boolean
  onConfirm: () => void
  onCancel: () => void
}

export default function ConfirmDialog({ open, title, message, busy, onConfirm, onCancel }: ConfirmDialogProps) {
  if (!open) return null
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-grey-900/70 px-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-ds-lg">
        <h2 className="text-lg font-semibold text-grey-900">{title}</h2>
        <p className="mt-2 break-words text-sm text-grey-600">{message}</p>
        <div className="mt-5 flex justify-end gap-2">
          <button type="button" className="ds-btn-secondary" onClick={onCancel} disabled={busy}>
            Cancel
          </button>
          <button type="button" className="ds-btn-danger" onClick={onConfirm} disabled={busy}>
            {busy ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </div>
    </div>
  )
}
