
import TodoItem from './TodoItem'
import type { Todo, TodoUpdateRequest } from '../types/todo'

interface TodoListProps {
  todos: Todo[]
  disabled: boolean
  onUpdate: (
    id: number,
    data: TodoUpdateRequest,
  ) => Promise<boolean>
  onDelete: (id: number) => Promise<boolean>
}

export default function TodoList({
  todos,
  disabled,
  onUpdate,
  onDelete,
}: TodoListProps) {
  if (todos.length === 0) {
    return (
      <p className="empty-message">
        등록된 할 일이 없습니다.
      </p>
    )
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          disabled={disabled}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </ul>
  )
}
