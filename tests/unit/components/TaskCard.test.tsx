import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TaskCard } from '../../../src/components/TaskCard'
import { Task } from '../../../src/types/task'

const baseTask: Task = {
  id: 'task-1',
  title: 'Sample Task',
  description: 'A description',
  status: 'todo',
  createdAt: 1000,
}

describe('TaskCard', () => {
  const onEdit = vi.fn()
  const onDelete = vi.fn()

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should render the task title', () => {
    // Arrange + Act
    render(<TaskCard task={baseTask} onEdit={onEdit} onDelete={onDelete} />)

    // Assert
    expect(screen.getByText('Sample Task')).toBeInTheDocument()
  })

  it('should render the description when it is non-empty', () => {
    // Arrange + Act
    render(<TaskCard task={baseTask} onEdit={onEdit} onDelete={onDelete} />)

    // Assert
    expect(screen.getByText('A description')).toBeInTheDocument()
  })

  it('should not render a description element when description is empty', () => {
    // Arrange + Act
    render(
      <TaskCard
        task={{ ...baseTask, description: '' }}
        onEdit={onEdit}
        onDelete={onDelete}
      />,
    )

    // Assert
    expect(screen.queryByText('A description')).not.toBeInTheDocument()
  })

  it('should call onEdit with the task when the Edit button is clicked', async () => {
    // Arrange
    const user = userEvent.setup()
    render(<TaskCard task={baseTask} onEdit={onEdit} onDelete={onDelete} />)

    // Act
    await user.click(screen.getByRole('button', { name: /edit task/i }))

    // Assert
    expect(onEdit).toHaveBeenCalledOnce()
    expect(onEdit).toHaveBeenCalledWith(baseTask)
  })

  it('should call onDelete with the task when the Delete button is clicked', async () => {
    // Arrange
    const user = userEvent.setup()
    render(<TaskCard task={baseTask} onEdit={onEdit} onDelete={onDelete} />)

    // Act
    await user.click(screen.getByRole('button', { name: /delete task/i }))

    // Assert
    expect(onDelete).toHaveBeenCalledOnce()
    expect(onDelete).toHaveBeenCalledWith(baseTask)
  })
})
