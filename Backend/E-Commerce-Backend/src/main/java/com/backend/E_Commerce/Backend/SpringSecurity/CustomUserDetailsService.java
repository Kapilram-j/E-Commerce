package com.backend.E_Commerce.Backend.SpringSecurity;

import com.backend.E_Commerce.Backend.Model.Users;
import com.backend.E_Commerce.Backend.Repositoty.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.DisabledException;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class CustomUserDetailsService implements UserDetailsService {
    @Autowired
    UserRepo userRepo;
    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        Users users =
                userRepo.findByEmail(email)
                        .orElseThrow(()-> new UsernameNotFoundException("user not found"));

        if (!users.getIsActive()){
            throw new DisabledException("Account Disabled");
        }
        return User.withUsername(users.getEmail())
                .password(users.getPassword())
                .roles(users.getRole().name().replace("ROLE_",""))
                .build();
    }
}
