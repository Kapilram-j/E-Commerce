package com.backend.E_Commerce.Backend.Service;
import com.backend.E_Commerce.Backend.Dto.UserResponse;
import com.backend.E_Commerce.Backend.Enum.Role;
import com.backend.E_Commerce.Backend.Model.Users;
import com.backend.E_Commerce.Backend.Repositoty.UserRepo;
import org.jspecify.annotations.Nullable;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.security.Principal;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class UserService {

    @Autowired
    private UserRepo userRepo;

    // ENTITY → DTO
    public UserResponse toResponse(Users user) {
        UserResponse res = new UserResponse();
        res.setId(user.getId());
        res.setName(user.getName());
        res.setEmail(user.getEmail());
        res.setGender(user.getGender());
        res.setAge(user.getAge());
        res.setMobile(user.getMobile());
        res.setAddress(user.getAddress());
        res.setIsActive(user.getIsActive());
        return res;
    }

    public String register(Users users) {
        if (userRepo.findByEmail(users.getEmail()).isPresent()) {
            throw new RuntimeException("Email already registered");
        }
        userRepo.save(users);
        return "User registered successfully";
    }

    public UserResponse getUser(Principal principal) {
        String email = principal.getName();
        Users user = userRepo.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User Not Found"));
        return toResponse(user);
    }

    public UserResponse updateUser(UserResponse userResponse, Principal principal) {
        String email = principal.getName();
        Users user = userRepo.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User Not Found"));

        user.setName(userResponse.getName());
        user.setMobile(userResponse.getMobile());
        user.setGender(userResponse.getGender());
        user.setAge(userResponse.getAge());
        user.setAddress(userResponse.getAddress());

        return toResponse(userRepo.save(user));
    }

    public List<UserResponse> getAllUsers() {

        return userRepo.findAll()
                .stream()
                .filter(user -> user.getRole() != Role.ROLE_ADMIN)
                .map(this::toResponse)
                .collect(Collectors.toList());
    }



    public String disableUser(Long id) {
        if (!userRepo.existsById(id)) {
            throw new RuntimeException("User not found");
        }
        Users users=userRepo.findById(id).orElseThrow(()->new RuntimeException("USER NOT FOUND"));
        users.setIsActive(false);
        userRepo.save(users);
        return "User Disabled Successfully";
    }

    public String activateUser(Long id) {

        if(!userRepo.existsById(id)){
            throw new RuntimeException("User Not Found");
        }
        Users user=userRepo.findById(id).orElseThrow(()->new RuntimeException("USER NOT FOUND"));
        user.setIsActive(true);
        userRepo.save(user);
        return "User Activated Successfully";
    }

    public UserResponse getUserById(Long id) {
        if(!userRepo.existsById(id)){
            throw new RuntimeException("User Not Found");
        }
        Users user = userRepo.findById(id).orElseThrow(()->new RuntimeException("USER NOT FOUND"));
        return toResponse(user);
    }
}
