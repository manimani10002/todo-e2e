
import { useState } from 'react'
import type { Todo, TodoUpdateRequest } from '../types/todo'

interface TodoItemProps {
  todo: Todo
  disabled: boolean
  onUpdate: (
    id: number,
    data: TodoUpdateRequest,
  ) => Promise<boolean>
  onDelete: (id: number) => Promise<boolean>
}

export default function TodoItem({
  todo,
  disabled,
  onUpdate,
  onDelete,
}: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(todo.title)

  const startEditing = () => {
    setDraft(todo.title)
    setIsEditing(true)
  }

  const saveEditing = async () => {
    const title = draft.trim()

    if (!title || disabled) return

    const success = await onUpdate(todo.id, { title })

    if (success) {
      setIsEditing(false)
    }
  }

  const cancelEditing = () => {
    setDraft(todo.title)
    setIsEditing(false)
  }

  return (
    <li className="todo-item">
      <input
        type="checkbox"
        checked={todo.completed}
        aria-label={`${todo.title} 완료 여부`}
        disabled={disabled}
        onChange={(event) => {
          void onUpdate(todo.id, {
            completed: event.target.checked,
          })
        }}
      />

      {isEditing ? (
        <input
          className="todo-edit-input"
          type="text"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          aria-label="할 일 제목 수정"
          maxLength={255}
          disabled={disabled}
          autoFocus
        />
      ) : (
        <span
          className={`todo-title ${
            todo.completed ? 'completed' : ''
          }`}
        >
          {todo.title}
        </span>
      )}

      <div className="todo-actions">
        {isEditing ? (
          <>
            <button
              onClick={() => void saveEditing()}
              disabled={disabled || !draft.trim()}
            >
              저장
            </button>

            <button
              onClick={cancelEditing}
              disabled={disabled}
            >
              취소
            </button>
          </>
        ) : (
          <button
            onClick={startEditing}
            disabled={disabled}
          >
            수정
          </button>
        )}

        <button
          className="delete-button"
          disabled={disabled}
          onClick={() => void onDelete(todo.id)}
        >
          삭제
        </button>
      </div>
    </li>
  )
}
