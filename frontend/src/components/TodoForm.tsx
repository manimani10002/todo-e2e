
import { useState } from 'react'
import type { FormEvent } from 'react'

interface TodoFormProps {
  onAdd: (title: string) => Promise<boolean>
  disabled: boolean
}

export default function TodoForm({
  onAdd,
  disabled,
}: TodoFormProps) {
  const [title, setTitle] = useState('')

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault()

    const value = title.trim()

    if (!value || disabled) return

    const success = await onAdd(value)

    if (success) {
      setTitle('')
    }
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="할 일을 입력하세요."
        aria-label="새로운 할 일"
        maxLength={255}
        disabled={disabled}
      />

      <button
        type="submit"
        disabled={disabled || !title.trim()}
      >
        추가
      </button>
    </form>
  )
}
