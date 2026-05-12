import React, { useEffect, useRef, useState } from 'react'

interface TaskFormProps {
  initialTitle: string
  initialDescription: string
  onSave: (title: string, description: string) => void
  onCancel: () => void
}

export function TaskForm({
  initialTitle,
  initialDescription,
  onSave,
  onCancel,
}: TaskFormProps): React.ReactElement {
  const [title, setTitle] = useState(initialTitle)
  const [description, setDescription] = useState(initialDescription)
  const [titleError, setTitleError] = useState<string | null>(null)
  const titleRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    titleRef.current?.focus()
  }, [])

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent): void {
      if (e.key === 'Escape') {
        onCancel()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onCancel])

  function handleSave(e: React.FormEvent): void {
    e.preventDefault()
    if (!title.trim()) {
      setTitleError('Title is required')
      return
    }
    setTitleError(null)
    onSave(title.trim(), description.trim())
  }

  function handleBackdropClick(e: React.MouseEvent<HTMLDivElement>): void {
    if (e.target === e.currentTarget) {
      onCancel()
    }
  }

  return (
    <div
      className="task-form-backdrop"
      data-testid="task-form-backdrop"
      onClick={handleBackdropClick}
      role="presentation"
    >
      <div className="task-form" role="dialog" aria-modal="true" aria-label="Task form">
        <form onSubmit={handleSave} noValidate>
          <div className="task-form__field">
            <label htmlFor="task-title">Title</label>
            <input
              id="task-title"
              ref={titleRef}
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              aria-required="true"
              aria-describedby={titleError ? 'task-title-error' : undefined}
            />
            {titleError && (
              <span id="task-title-error" role="alert" className="task-form__error">
                {titleError}
              </span>
            )}
          </div>

          <div className="task-form__field">
            <label htmlFor="task-description">Description</label>
            <textarea
              id="task-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
            />
          </div>

          <div className="task-form__actions">
            <button type="submit">Save</button>
            <button type="button" onClick={onCancel}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
