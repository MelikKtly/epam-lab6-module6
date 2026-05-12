import React from 'react'
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Board } from '../../../src/components/Board'
import { useTaskBoard } from '../../../src/hooks/useTaskBoard'

// Wrapper renders Board with live hook state so state updates propagate correctly
function BoardWrapper(): React.ReactElement {
  const board = useTaskBoard()
  return <Board board={board} />
}

describe('create-task integration', () => {
  it('should show the TaskForm when "+ Add Task" is clicked', async () => {
    // Arrange
    const user = userEvent.setup()
    render(<BoardWrapper />)

    // Act
    await user.click(screen.getByTestId('add-task-btn-todo'))

    // Assert
    expect(screen.getByLabelText(/title/i)).toBeInTheDocument()
  })

  it('should add a task card to the column after saving the form', async () => {
    // Arrange
    const user = userEvent.setup()
    render(<BoardWrapper />)

    // Act
    await user.click(screen.getByTestId('add-task-btn-todo'))
    await user.type(screen.getByLabelText(/title/i), 'Integration task')
    await user.click(screen.getByRole('button', { name: /save/i }))

    // Assert — form closes and task appears
    expect(screen.queryByLabelText(/title/i)).not.toBeInTheDocument()
    expect(screen.getByText('Integration task')).toBeInTheDocument()
  })

  it('should close the form without adding a task when Cancel is clicked', async () => {
    // Arrange
    const user = userEvent.setup()
    render(<BoardWrapper />)

    // Act
    await user.click(screen.getByTestId('add-task-btn-todo'))
    await user.type(screen.getByLabelText(/title/i), 'Abandoned task')
    await user.click(screen.getByRole('button', { name: /cancel/i }))

    // Assert
    expect(screen.queryByLabelText(/title/i)).not.toBeInTheDocument()
    expect(screen.queryByText('Abandoned task')).not.toBeInTheDocument()
  })

  it('should keep the form open and show an error when Save is clicked with empty Title', async () => {
    // Arrange
    const user = userEvent.setup()
    render(<BoardWrapper />)

    // Act
    await user.click(screen.getByTestId('add-task-btn-todo'))
    await user.click(screen.getByRole('button', { name: /save/i }))

    // Assert
    expect(screen.getByLabelText(/title/i)).toBeInTheDocument()
    expect(screen.getByRole('alert')).toHaveTextContent(/title is required/i)
  })
})
