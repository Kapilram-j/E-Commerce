package com.backend.E_Commerce.Backend.Model;

import com.backend.E_Commerce.Backend.Enum.Role;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@AllArgsConstructor
@NoArgsConstructor
@Data
public class Users {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private  Long id;
    @NotBlank(message = "Name is required")
    private String name;
    @NotBlank(message = "password is required")
    private String password;
    @NotBlank(message = "email is required")
    private String email;
    @NotNull(message = "mobile is required")
    private String mobile;
    @NotBlank(message = "gender is required")
    private String gender;
    @NotNull(message = "age is required")
    private Integer age;
    @NotBlank(message = "address is required")
    private String address;
    private Boolean isActive=true;
    @Enumerated(EnumType.STRING)
    private Role role;

}
