package com.backend.E_Commerce.Backend.Dto;

import com.backend.E_Commerce.Backend.Model.Users;
import jakarta.persistence.criteria.CriteriaBuilder;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class UserResponse {
    private Long id;
    private String name;
    private String email;
    private String gender;
    private Integer age;
    private String mobile;
    private String address;
    private Boolean isActive=true;

}
