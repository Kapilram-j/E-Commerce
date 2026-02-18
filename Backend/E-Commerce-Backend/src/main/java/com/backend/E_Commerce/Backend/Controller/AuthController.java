package com.backend.E_Commerce.Backend.Controller;

import com.backend.E_Commerce.Backend.Enum.Role;
import com.backend.E_Commerce.Backend.Model.Users;
import com.backend.E_Commerce.Backend.Service.UserService;
import com.backend.E_Commerce.Backend.SpringSecurity.JwtUtil;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.DisabledException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class AuthController {

    @Autowired
    UserService userService;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private AuthenticationManager authenticationManager;

    @PostMapping("/register")
    public ResponseEntity<?> register(@Valid @RequestBody Users users){
        users.setPassword(passwordEncoder.encode(users.getPassword()));
        users.setIsActive(true);
        users.setRole(Role.ROLE_USER);
        userService.register(users);
        return ResponseEntity.ok("User Registered Successfully");
    }

    @PostMapping("/login")
    public ResponseEntity<Map<String, String>> login(@RequestBody Users request){
        Authentication authentication=
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()
                )
        );

        UserDetails userDetails= (UserDetails) authentication.getPrincipal();

        String role=userDetails.getAuthorities().iterator().next().getAuthority();

        String token=  jwtUtil.generateToken(request.getEmail(),role);
        return ResponseEntity.ok(
                Map.of(
                        "token", token,
                        "role", role
                )
        );

    }
}
