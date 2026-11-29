
import type { Todo } from '../types/todo'

interface TodoStatsProps {
  todos: Todo[]
}

export default function TodoStats({ todos }: TodoStatsProps) {
  const total = todos.length

  const completed = todos.filter(
    (todo) => todo.completed,
  ).length

  const progress =
    total === 0 ? 0 : Math.round((completed / total) * 100)

  return (
    <section className="todo-stats">
      <div className="stats-text">
        <span>
          전체 {total}개 · 완료 {completed}개
        </span>

        <span>{progress}%</span>
      </div>

      <progress
        className="progress-bar"
        value={progress}
        max={100}
        aria-label="할 일 완료율"
      />
    </section>
  )
}
