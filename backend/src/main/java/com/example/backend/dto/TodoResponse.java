
package com.example.backend.dto;

import com.example.backend.entity.Todo;
import java.time.OffsetDateTime;

public record TodoResponse(
    Long id,
    String title,
    boolean completed,
    OffsetDateTime createdAt
) {
    public static TodoResponse from(Todo todo) {
        return new TodoResponse(
            todo.getId(),
            todo.getTitle(),
            todo.isCompleted(),
            todo.getCreatedAt()
        );
    }
}
