
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'
import TodoStats from './components/TodoStats'
import { useTodos } from './hooks/useTodos'

import './App.css'

export default function App() {
  const {
    todos,
    loading,
    pending,
    error,
    loadTodos,
    addTodo,
    editTodo,
    removeTodo,
  } = useTodos()

  const disabled = loading || pending

  return (
    <main className="app">
      <header className="app-header">
        <h1>Todo List - Docker</h1>
        <p>오늘 해야 할 일을 관리하세요.</p>
      </header>

      <TodoForm
        onAdd={addTodo}
        disabled={disabled}
      />

      {error && (
        <div className="error-message" role="alert">
          <span>{error}</span>

          <button
            disabled={disabled}
            onClick={() => void loadTodos()}
          >
            목록 다시 조회
          </button>
        </div>
      )}

      {loading ? (
        <p className="loading-message" role="status">
          데이터를 불러오는 중입니다...
        </p>
      ) : (
        <>
          <TodoStats todos={todos} />

          <TodoList
            todos={todos}
            disabled={disabled}
            onUpdate={editTodo}
            onDelete={removeTodo}
          />
        </>
      )}
    </main>
  )
}
