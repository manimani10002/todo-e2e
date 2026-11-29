
package com.example.backend.service;

import com.example.backend.dto.*;
import com.example.backend.entity.Todo;
import com.example.backend.exception.TodoNotFoundException;
import com.example.backend.repository.TodoRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class TodoService {

    private final TodoRepository todoRepository;

    public TodoService(TodoRepository todoRepository) {
        this.todoRepository = todoRepository;
    }

    // 전체 조회
    public List<TodoResponse> findAll() {
        return todoRepository.findAll()
                .stream()
                .map(TodoResponse::from)
                .toList();
    }

    // 단건 조회
    public TodoResponse findById(Long id) {
        return TodoResponse.from(getTodo(id));
    }

    // 생성
    @Transactional
    public TodoResponse create(TodoCreateRequest request) {
        Todo todo = new Todo(request.title());
        Todo saved = todoRepository.saveAndFlush(todo);
        return TodoResponse.from(saved);
    }

    // 수정
    @Transactional
    public TodoResponse update(Long id, TodoUpdateRequest request) {
        Todo todo = getTodo(id);
        todo.update(request.title(), request.completed());
        todoRepository.flush();
        return TodoResponse.from(todo);
    }

    // 삭제
    @Transactional
    public void delete(Long id) {
        Todo todo = getTodo(id);
        todoRepository.delete(todo);
    }

    private Todo getTodo(Long id) {
        return todoRepository.findById(id)
                .orElseThrow(() -> new TodoNotFoundException(id));
    }
}
