import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TaskForm } from '../../../src/components/TaskForm'

describe('TaskForm', () => {
  const onSave = vi.fn()
  const onCancel = vi.fn()

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should render a Title input and a Description textarea', () => {
    // Arrange
    render(<TaskForm initialTitle="" initialDescription="" onSave={onSave} onCancel={onCancel} />)

    // Assert
    expect(screen.getByLabelText(/title/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/description/i)).toBeInTheDocument()
  })

  it('should auto-focus the Title input when the form opens', () => {
    // Arrange + Act
    render(<TaskForm initialTitle="" initialDescription="" onSave={onSave} onCancel={onCancel} />)

    // Assert
    expect(screen.getByLabelText(/title/i)).toHaveFocus()
  })

  it('should show a validation error and NOT call onSave when Title is empty', async () => {
    // Arrange
    const user = userEvent.setup()
    render(<TaskForm initialTitle="" initialDescription="" onSave={onSave} onCancel={onCancel} />)

    // Act
    await user.click(screen.getByRole('button', { name: /save/i }))

    // Assert
    expect(screen.getByRole('alert')).toHaveTextContent(/title is required/i)
    expect(onSave).not.toHaveBeenCalled()
  })

  it('should call onSave with title and description when form is valid', async () => {
    // Arrange
    const user = userEvent.setup()
    render(<TaskForm initialTitle="" initialDescription="" onSave={onSave} onCancel={onCancel} />)

    // Act
    await user.type(screen.getByLabelText(/title/i), 'Buy milk')
    await user.type(screen.getByLabelText(/description/i), 'Full-fat please')
    await user.click(screen.getByRole('button', { name: /save/i }))

    // Assert
    expect(onSave).toHaveBeenCalledOnce()
    expect(onSave).toHaveBeenCalledWith('Buy milk', 'Full-fat please')
  })

  it('should call onCancel when the Cancel button is clicked', async () => {
    // Arrange
    const user = userEvent.setup()
    render(<TaskForm initialTitle="" initialDescription="" onSave={onSave} onCancel={onCancel} />)

    // Act
    await user.click(screen.getByRole('button', { name: /cancel/i }))

    // Assert
    expect(onCancel).toHaveBeenCalledOnce()
    expect(onSave).not.toHaveBeenCalled()
  })

  it('should call onCancel when the Escape key is pressed', async () => {
    // Arrange
    const user = userEvent.setup()
    render(<TaskForm initialTitle="" initialDescription="" onSave={onSave} onCancel={onCancel} />)

    // Act
    await user.keyboard('{Escape}')

    // Assert
    expect(onCancel).toHaveBeenCalledOnce()
  })

  it('should pre-fill title and description from initialValues', () => {
    // Arrange
    render(
      <TaskForm
        initialTitle="Existing title"
        initialDescription="Existing description"
        onSave={onSave}
        onCancel={onCancel}
      />,
    )

    // Assert
    expect(screen.getByLabelText(/title/i)).toHaveValue('Existing title')
    expect(screen.getByLabelText(/description/i)).toHaveValue('Existing description')
  })

  it('should close the form by clicking the overlay backdrop', async () => {
    // Arrange
    const user = userEvent.setup()
    render(<TaskForm initialTitle="" initialDescription="" onSave={onSave} onCancel={onCancel} />)

    // Act
    await user.click(screen.getByTestId('task-form-backdrop'))

    // Assert
    expect(onCancel).toHaveBeenCalledOnce()
  })
})
