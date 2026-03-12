package com.Niramol.springangular.controller;
import com.Niramol.springangular.model.User;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;


@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:4200") // สำคัญมาก: ให้ Angular เข้าถึงได้
public class AuthController {
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User user) {
      if ("admin".equals(user.getUsername()) && "1234".equals(user.getPassword())) {
        return ResponseEntity.ok(Map.of("message", "Login Success!"));
      } else {
        return ResponseEntity.status(401).body(Map.of("message", "Login Failed"));
      }
    }
  }

