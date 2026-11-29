
package com.example.backend.dto;

import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record TodoUpdateRequest(
    @Pattern(regexp = ".*\\S.*", message = "title must not be blank")
    @Size(max = 255)
    String title,

    Boolean completed
) {
}
