import { describe, it, expect } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useTaskBoard } from '../../../src/hooks/useTaskBoard'

describe('useTaskBoard', () => {
  it('should start with an empty task list', () => {
    // Arrange + Act
    const { result } = renderHook(() => useTaskBoard())

    // Assert
    expect(result.current.tasks).toHaveLength(0)
  })

  it('should add a task and return it with the expected shape', () => {
    // Arrange
    const { result } = renderHook(() => useTaskBoard())

    // Act
    let task
    act(() => {
      task = result.current.addTask('Write tests', 'TDD first', 'todo')
    })

    // Assert
    expect(result.current.tasks).toHaveLength(1)
    expect(result.current.tasks[0].title).toBe('Write tests')
    expect(result.current.tasks[0].description).toBe('TDD first')
    expect(result.current.tasks[0].status).toBe('todo')
    expect(result.current.tasks[0].id).toBeTruthy()
    expect(task).toStrictEqual(result.current.tasks[0])
  })

  it('should append new tasks to the bottom of the list', () => {
    // Arrange
    const { result } = renderHook(() => useTaskBoard())

    // Act
    act(() => {
      result.current.addTask('First', '', 'todo')
      result.current.addTask('Second', '', 'todo')
    })

    // Assert
    expect(result.current.tasks[0].title).toBe('First')
    expect(result.current.tasks[1].title).toBe('Second')
  })

  it('should filter tasks by status with getTasksByStatus', () => {
    // Arrange
    const { result } = renderHook(() => useTaskBoard())
    act(() => {
      result.current.addTask('Todo task', '', 'todo')
      result.current.addTask('Done task', '', 'done')
    })

    // Act + Assert
    expect(result.current.getTasksByStatus('todo')).toHaveLength(1)
    expect(result.current.getTasksByStatus('todo')[0].title).toBe('Todo task')
    expect(result.current.getTasksByStatus('done')).toHaveLength(1)
    expect(result.current.getTasksByStatus('in-progress')).toHaveLength(0)
  })

  it('should update task title and description without changing id or status', () => {
    // Arrange
    const { result } = renderHook(() => useTaskBoard())
    act(() => { result.current.addTask('Original', 'Old desc', 'todo') })
    const id = result.current.tasks[0].id

    // Act
    act(() => { result.current.updateTask(id, 'Updated', 'New desc') })

    // Assert
    const updated = result.current.tasks[0]
    expect(updated.title).toBe('Updated')
    expect(updated.description).toBe('New desc')
    expect(updated.id).toBe(id)
    expect(updated.status).toBe('todo')
  })

  it('should delete a task by id and leave other tasks intact', () => {
    // Arrange
    const { result } = renderHook(() => useTaskBoard())
    act(() => {
      result.current.addTask('Keep me', '', 'todo')
      result.current.addTask('Delete me', '', 'todo')
    })
    const deleteId = result.current.tasks[1].id

    // Act
    act(() => { result.current.deleteTask(deleteId) })

    // Assert
    expect(result.current.tasks).toHaveLength(1)
    expect(result.current.tasks[0].title).toBe('Keep me')
  })

  it('should not mutate other tasks when one is updated', () => {
    // Arrange
    const { result } = renderHook(() => useTaskBoard())
    act(() => {
      result.current.addTask('Task A', '', 'todo')
      result.current.addTask('Task B', '', 'todo')
    })
    const idA = result.current.tasks[0].id

    // Act
    act(() => { result.current.updateTask(idA, 'Task A Updated', '') })

    // Assert
    expect(result.current.tasks[1].title).toBe('Task B')
  })
})
