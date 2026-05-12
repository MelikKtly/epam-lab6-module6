import React, { useState } from 'react'
import { Task, TaskStatus } from '../types/task'
import { TaskBoardState } from '../hooks/useTaskBoard'
import { TaskCard } from './TaskCard'
import { TaskForm } from './TaskForm'
import { ConfirmDialog } from './ConfirmDialog'

interface BoardProps {
  board: TaskBoardState
}

const COLUMNS: { status: TaskStatus; label: string }[] = [
  { status: 'todo', label: 'To Do' },
  { status: 'in-progress', label: 'In Progress' },
  { status: 'done', label: 'Done' },
]

export function Board({ board }: BoardProps): React.ReactElement {
  const [formOpen, setFormOpen] = useState(false)
  const [formColumn, setFormColumn] = useState<TaskStatus>('todo')
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [deletingTask, setDeletingTask] = useState<Task | null>(null)

  function openCreateForm(status: TaskStatus): void {
    setEditingTask(null)
    setFormColumn(status)
    setFormOpen(true)
  }

  function openEditForm(task: Task): void {
    setEditingTask(task)
    setFormColumn(task.status)
    setFormOpen(true)
  }

  function handleFormSave(title: string, description: string): void {
    if (editingTask) {
      board.updateTask(editingTask.id, title, description)
    } else {
      board.addTask(title, description, formColumn)
    }
    setFormOpen(false)
    setEditingTask(null)
  }

  function handleFormCancel(): void {
    setFormOpen(false)
    setEditingTask(null)
  }

  function handleDeleteRequest(task: Task): void {
    setDeletingTask(task)
  }

  function handleDeleteConfirm(): void {
    if (deletingTask) {
      board.deleteTask(deletingTask.id)
    }
    setDeletingTask(null)
  }

  function handleDeleteCancel(): void {
    setDeletingTask(null)
  }

  return (
    <div className="board" data-testid="board">
      {COLUMNS.map(({ status, label }) => (
        <div key={status} className="board__column" data-testid={`column-${status}`}>
          <h2 className="board__column-title">{label}</h2>
          {board.getTasksByStatus(status).map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={openEditForm}
              onDelete={handleDeleteRequest}
            />
          ))}
          <button
            type="button"
            className="board__add-btn"
            data-testid={`add-task-btn-${status}`}
            onClick={() => openCreateForm(status)}
          >
            + Add Task
          </button>
        </div>
      ))}

      {formOpen && (
        <TaskForm
          initialTitle={editingTask?.title ?? ''}
          initialDescription={editingTask?.description ?? ''}
          onSave={handleFormSave}
          onCancel={handleFormCancel}
        />
      )}

      {deletingTask && (
        <ConfirmDialog
          message={`Delete "${deletingTask.title}"? This cannot be undone.`}
          onConfirm={handleDeleteConfirm}
          onCancel={handleDeleteCancel}
        />
      )}
    </div>
  )
}
