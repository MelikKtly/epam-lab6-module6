import React from 'react'
import { Task } from '../types/task'

interface TaskCardProps {
  task: Task
  onEdit: (task: Task) => void
  onDelete: (task: Task) => void
}

export function TaskCard({ task, onEdit, onDelete }: TaskCardProps): React.ReactElement {
  return (
    <div className="task-card" data-testid={`task-card-${task.id}`}>
      <h3 className="task-card__title">{task.title}</h3>
      {task.description && (
        <p className="task-card__description">{task.description}</p>
      )}
      <div className="task-card__actions">
        <button
          type="button"
          onClick={() => onEdit(task)}
          aria-label={`Edit task: ${task.title}`}
        >
          Edit
        </button>
        <button
          type="button"
          onClick={() => onDelete(task)}
          aria-label={`Delete task: ${task.title}`}
        >
          Delete
        </button>
      </div>
    </div>
  )
}
