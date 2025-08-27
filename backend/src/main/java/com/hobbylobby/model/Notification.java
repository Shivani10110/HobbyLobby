package com.hobbylobby.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Data
public class Notification {
    @Id @GeneratedValue
    private Long id;
    @ManyToOne private User user;
    private String message;
    private boolean readFlag = false;
    private LocalDateTime createdAt = LocalDateTime.now();
}
