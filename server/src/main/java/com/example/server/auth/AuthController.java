package com.example.server.auth;

import com.example.server.auth.dto.AuthRequest;
import com.example.server.auth.dto.AuthResponse;
import com.example.server.auth.dto.RegisterRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Component;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("api/v1/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/authenticate")
    public ResponseEntity<?> loginUser(
            @RequestBody AuthRequest reqBody,
            HttpServletResponse response
    ){
        try{
            return ResponseEntity.ok(authService.login(reqBody, response));
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(e.getMessage());
        }
    }

    @PostMapping("/register")
    public ResponseEntity<?> createAccount(
            @RequestBody RegisterRequest reqBody,
            HttpServletResponse response
    ){
        try {
            return ResponseEntity.ok(authService.register(reqBody, response));
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(e.getMessage());
        }
    }

    @GetMapping("/logout")
    public ResponseEntity<?> logout(HttpServletResponse response){
        authService.logout(response);
        return ResponseEntity
                .status(HttpStatus.NO_CONTENT)
                .body("successful");

    }
}
