import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ConfirmDialog } from '../../../src/components/ConfirmDialog'

describe('ConfirmDialog', () => {
  const onConfirm = vi.fn()
  const onCancel = vi.fn()

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should render the message text', () => {
    // Arrange + Act
    render(
      <ConfirmDialog
        message='Delete "Task A"? This cannot be undone.'
        onConfirm={onConfirm}
        onCancel={onCancel}
      />,
    )

    // Assert
    expect(screen.getByText(/Delete "Task A"/)).toBeInTheDocument()
  })

  it('should render both confirm and cancel buttons', () => {
    // Arrange + Act
    render(
      <ConfirmDialog
        message="Are you sure?"
        onConfirm={onConfirm}
        onCancel={onCancel}
      />,
    )

    // Assert
    expect(screen.getByTestId('confirm-dialog-confirm')).toBeInTheDocument()
    expect(screen.getByTestId('confirm-dialog-cancel')).toBeInTheDocument()
  })

  it('should call onConfirm when the Delete button is clicked', async () => {
    // Arrange
    const user = userEvent.setup()
    render(
      <ConfirmDialog
        message="Are you sure?"
        onConfirm={onConfirm}
        onCancel={onCancel}
      />,
    )

    // Act
    await user.click(screen.getByTestId('confirm-dialog-confirm'))

    // Assert
    expect(onConfirm).toHaveBeenCalledOnce()
    expect(onCancel).not.toHaveBeenCalled()
  })

  it('should call onCancel when the Cancel button is clicked', async () => {
    // Arrange
    const user = userEvent.setup()
    render(
      <ConfirmDialog
        message="Are you sure?"
        onConfirm={onConfirm}
        onCancel={onCancel}
      />,
    )

    // Act
    await user.click(screen.getByTestId('confirm-dialog-cancel'))

    // Assert
    expect(onCancel).toHaveBeenCalledOnce()
    expect(onConfirm).not.toHaveBeenCalled()
  })
})
