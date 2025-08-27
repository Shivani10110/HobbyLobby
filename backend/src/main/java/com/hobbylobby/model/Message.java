package com.hobbylobby.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Message {
    @Id @GeneratedValue
    private Long id;
    @ManyToOne private User sender;
    @ManyToOne private User receiver;
    private String content; // AES encrypted
}
