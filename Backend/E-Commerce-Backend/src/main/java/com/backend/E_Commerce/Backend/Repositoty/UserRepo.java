package com.backend.E_Commerce.Backend.Repositoty;

import com.backend.E_Commerce.Backend.Model.Users;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepo extends JpaRepository<Users, Long> {
    Optional<Users> findByEmail(String email);

    boolean existsById(Long id);

}
