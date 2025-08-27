package com.hobbylobby.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class User {
    @Id @GeneratedValue
    private Long id;
    private String email;
    private String phone;
    private String password; // hashed
    private String name;
    private String bio;
}
