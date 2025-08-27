package com.hobbylobby.controller;

import com.hobbylobby.model.User;
import com.hobbylobby.repository.UserRepository;
import com.hobbylobby.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    @Autowired private UserRepository userRepository;
    @Autowired private JwtUtil jwtUtil;
    private BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

    @PostMapping("/register")
    public String register(@RequestBody User user){
        user.setPassword(encoder.encode(user.getPassword()));
        userRepository.save(user);
        return "Registered";
    }

    @PostMapping("/login")
    public String login(@RequestBody User user){
        User u = userRepository.findByEmail(user.getEmail());
        if(u!=null && encoder.matches(user.getPassword(), u.getPassword())){
            return jwtUtil.generateToken(u.getEmail());
        }
        return "Invalid credentials";
    }
}
