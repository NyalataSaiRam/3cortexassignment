package com.example.server.auth;

import com.example.server.auth.dto.AuthRequest;
import com.example.server.auth.dto.AuthResponse;
import com.example.server.auth.dto.RegisterRequest;
import com.example.server.config.JWTService;
import com.example.server.user.Role;
import com.example.server.user.User;
import com.example.server.user.UserRepository;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.jspecify.annotations.Nullable;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JWTService jwtService;
    private final AuthenticationManager authenticationManager;

    public @Nullable AuthResponse register(RegisterRequest reqBody, HttpServletResponse response) {

        var existingUser = userRepository.findByEmail(reqBody.getEmail());

        if(existingUser.isPresent()){
            throw new RuntimeException("This email is already registered");
        }

        var user = User.builder()
                .fullname(reqBody.getFullname())
                .email(reqBody.getEmail())
                .password(passwordEncoder.encode(reqBody.getPassword()))
                .role(Role.ADMIN)
                .build();

        userRepository.save(user);

        var jwtToken = jwtService.generateToken(user);

        addJwtToCookie(response, jwtToken);

        return AuthResponse.builder().message("successful").build();
    }

    public @Nullable AuthResponse login(AuthRequest reqBody, HttpServletResponse response) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        reqBody.getEmail(),
                        reqBody.getPassword()
                )
        );

        var user = userRepository.findByEmail(reqBody.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid email or password"));

        var jwtToken = jwtService.generateToken(user);

        addJwtToCookie(response, jwtToken);

        return AuthResponse.builder()
                .message("successful")
                .build();
    }

    private void addJwtToCookie(HttpServletResponse response, String token) {
        Cookie cookie = new Cookie("jwt", token);
        cookie.setHttpOnly(true);
        cookie.setSecure(true);
        cookie.setPath("/");
        cookie.setMaxAge(24 * 60 * 60);
        cookie.setAttribute("SameSite", "None");
        response.addCookie(cookie);
    }

    public void logout(HttpServletResponse response){
        Cookie cookie = new Cookie("jwt", null);
        cookie.setHttpOnly(true);
        cookie.setSecure(true);
        cookie.setPath("/");
        cookie.setMaxAge(0);
        cookie.setAttribute("SameSite", "None");
        response.addCookie(cookie);
    }
}
