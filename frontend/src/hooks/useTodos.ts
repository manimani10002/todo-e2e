
import { useEffect, useState, useCallback } from 'react'
import type { Todo, TodoUpdateRequest } from '../types/todo'
import * as todoApi from '../api/todoApi'

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [loading, setLoading] = useState(true)
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // 전체 조회
  const loadTodos = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const data = await todoApi.getTodos()
      setTodos(data)
    } catch (err) {
      setError(
        err instanceof Error ? err.message : '조회 실패',
      )
    } finally {
      setLoading(false)
    }
  }, [])

  // 최초 렌더링 시 조회
  useEffect(() => {
    let cancelled = false

    todoApi
      .getTodos()
      .then((data) => {
        if (!cancelled) setTodos(data)
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : '조회 실패')
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [])

  // 생성
  const addTodo = async (title: string): Promise<boolean> => {
    setPending(true)
    setError(null)

    try {
      const created = await todoApi.createTodo({ title })

      setTodos((prev) => [...prev, created])

      return true
    } catch (err) {
      setError(
        err instanceof Error ? err.message : '생성 실패',
      )
      return false
    } finally {
      setPending(false)
    }
  }

  // 수정
  const editTodo = async (
    id: number,
    data: TodoUpdateRequest,
  ): Promise<boolean> => {
    setPending(true)
    setError(null)

    try {
      const updated = await todoApi.updateTodo(id, data)

      setTodos((prev) =>
        prev.map((todo) =>
          todo.id === id ? updated : todo,
        ),
      )

      return true
    } catch (err) {
      setError(
        err instanceof Error ? err.message : '수정 실패',
      )
      return false
    } finally {
      setPending(false)
    }
  }

  // 삭제
  const removeTodo = async (id: number): Promise<boolean> => {
    setPending(true)
    setError(null)

    try {
      await todoApi.deleteTodo(id)

      setTodos((prev) =>
        prev.filter((todo) => todo.id !== id),
      )

      return true
    } catch (err) {
      setError(
        err instanceof Error ? err.message : '삭제 실패',
      )
      return false
    } finally {
      setPending(false)
    }
  }

  return {
    todos,
    loading,
    pending,
    error,
    loadTodos,
    addTodo,
    editTodo,
    removeTodo,
  }
}
