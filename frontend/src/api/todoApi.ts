
import type {
  Todo,
  TodoCreateRequest,
  TodoUpdateRequest,
} from '../types/todo'

const BASE_URL = '/api/todos'

// 공통 HTTP 요청 함수
async function request<T>(
  url: string,
  options?: RequestInit,
): Promise<T> {
  const response = await fetch(url, options)

  if (!response.ok) {
    const error = await response.json().catch(() => null)

    throw new Error(
      error?.message ?? `HTTP Error: ${response.status}`,
    )
  }

  // DELETE 204 응답 처리
  if (response.status === 204) {
    return undefined as T
  }

  return response.json() as Promise<T>
}

// 전체 조회
export function getTodos(): Promise<Todo[]> {
  return request<Todo[]>(BASE_URL)
}

// 단건 조회
export function getTodo(id: number): Promise<Todo> {
  return request<Todo>(`${BASE_URL}/${id}`)
}

// 생성
export function createTodo(
  data: TodoCreateRequest,
): Promise<Todo> {
  return request<Todo>(BASE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })
}

// 수정
export function updateTodo(
  id: number,
  data: TodoUpdateRequest,
): Promise<Todo> {
  return request<Todo>(`${BASE_URL}/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })
}

// 삭제
export function deleteTodo(id: number): Promise<void> {
  return request<void>(`${BASE_URL}/${id}`, {
    method: 'DELETE',
  })
}
