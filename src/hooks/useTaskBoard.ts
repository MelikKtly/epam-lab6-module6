import { useState, useCallback } from 'react'
import { Task, TaskStatus } from '../types/task'

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

export interface TaskBoardState {
  tasks: Task[]
  addTask: (title: string, description: string, status: TaskStatus) => Task
  updateTask: (id: string, title: string, description: string) => void
  deleteTask: (id: string) => void
  getTasksByStatus: (status: TaskStatus) => Task[]
}

export function useTaskBoard(): TaskBoardState {
  const [tasks, setTasks] = useState<Task[]>([])

  const addTask = useCallback(
    (title: string, description: string, status: TaskStatus): Task => {
      const task: Task = {
        id: generateId(),
        title,
        description,
        status,
        createdAt: Date.now(),
      }
      setTasks((prev) => [...prev, task])
      return task
    },
    [],
  )

  const updateTask = useCallback(
    (id: string, title: string, description: string): void => {
      setTasks((prev) =>
        prev.map((t) => (t.id === id ? { ...t, title, description } : t)),
      )
    },
    [],
  )

  const deleteTask = useCallback((id: string): void => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const getTasksByStatus = useCallback(
    (status: TaskStatus): Task[] => {
      return tasks.filter((t) => t.status === status)
    },
    [tasks],
  )

  return { tasks, addTask, updateTask, deleteTask, getTasksByStatus }
}
