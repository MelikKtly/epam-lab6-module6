import React from 'react'

interface ConfirmDialogProps {
  message: string
  onConfirm: () => void
  onCancel: () => void
}

export function ConfirmDialog({
  message,
  onConfirm,
  onCancel,
}: ConfirmDialogProps): React.ReactElement {
  return (
    <div
      className="confirm-dialog-backdrop"
      data-testid="confirm-dialog-backdrop"
      role="presentation"
    >
      <div
        className="confirm-dialog"
        role="alertdialog"
        aria-modal="true"
        aria-label="Confirm action"
      >
        <p className="confirm-dialog__message">{message}</p>
        <div className="confirm-dialog__actions">
          <button
            type="button"
            className="confirm-dialog__confirm-btn"
            data-testid="confirm-dialog-confirm"
            onClick={onConfirm}
            style={{ backgroundColor: 'crimson', color: 'white' }}
          >
            Delete
          </button>
          <button
            type="button"
            className="confirm-dialog__cancel-btn"
            data-testid="confirm-dialog-cancel"
            onClick={onCancel}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  )
}
