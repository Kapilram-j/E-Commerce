package com.backend.E_Commerce.Backend.Controller;
import com.backend.E_Commerce.Backend.Dto.OrderRequest;
import com.backend.E_Commerce.Backend.Dto.UserResponse;
import com.backend.E_Commerce.Backend.Model.Order;
import com.backend.E_Commerce.Backend.Model.Product;
import com.backend.E_Commerce.Backend.Model.Users;
import com.backend.E_Commerce.Backend.Service.OrderService;
import com.backend.E_Commerce.Backend.Service.ProductService;
import com.backend.E_Commerce.Backend.Service.UserService;
import jakarta.validation.constraints.Null;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/user")
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {

    @Autowired
    ProductService productService;


    @Autowired
    OrderService orderService;

    @Autowired
    UserService userService;

    @GetMapping("/products")
    public ResponseEntity<List<Product>> getProduct(){
        return ResponseEntity.ok(productService.getProduct());
    }

    @GetMapping("/product/{id}")
    public ResponseEntity<Product> getProductById(@PathVariable Long id){
        return ResponseEntity.ok(productService.getProductById(id));
    }

    @GetMapping("/orders/my")
    public ResponseEntity<List<Order>>  getMyOrders(Principal principal) {

        return ResponseEntity.ok(orderService.getOrdersByUser(principal));

    }
    @PostMapping("/createOrder")
    public ResponseEntity<Order> createOrder(@RequestBody OrderRequest orderRequest) {
        Order savedOrder = orderService.createOrder(orderRequest);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedOrder);
    }

    @GetMapping("/me")
    public ResponseEntity<UserResponse> getUser(Principal principal){
        return ResponseEntity.ok( userService.getUser(principal));
    }
    @PutMapping("/update")
    @PreAuthorize("hasRole('USER')")
    public UserResponse updateUser(@RequestBody UserResponse userResponse , Principal principal){
        return userService.updateUser(userResponse,principal);

    }
}
