package com.example.backend.service;

import com.example.backend.dto.TodoCreateRequest;
import com.example.backend.entity.Todo;
import com.example.backend.repository.TodoRepository;
import com.example.backend.exception.TodoNotFoundException;

import org.junit.jupiter.api.Test;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

class TodoServiceTest {

    @Test
    void createTodo() {
        TodoRepository repository = mock(TodoRepository.class);
        TodoService service = new TodoService(repository);

        when(repository.saveAndFlush(any(Todo.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        var response = service.create(
                new TodoCreateRequest("테스트 Todo")
        );

        assertEquals("테스트 Todo", response.title());
        assertFalse(response.completed());

        verify(repository).saveAndFlush(any(Todo.class));
    }

    @Test
    void findTodo() {
        TodoRepository repository = mock(TodoRepository.class);
        TodoService service = new TodoService(repository);

        Todo todo = new Todo("조회 테스트");

        when(repository.findById(1L))
                .thenReturn(Optional.of(todo));

        var response = service.findById(1L);

        assertEquals("조회 테스트", response.title());
    }

    @Test
    void todoNotFound() {
        TodoRepository repository = mock(TodoRepository.class);
        TodoService service = new TodoService(repository);

        when(repository.findById(999L))
                .thenReturn(Optional.empty());

        assertThrows(
                TodoNotFoundException.class,
                () -> service.findById(999L)
        );
    }
}