package com.backend.E_Commerce.Backend.Controller;

import com.backend.E_Commerce.Backend.Dto.UserResponse;
import com.backend.E_Commerce.Backend.Model.Order;
import com.backend.E_Commerce.Backend.Model.Product;
import com.backend.E_Commerce.Backend.Service.OrderService;
import com.backend.E_Commerce.Backend.Service.ProductService;
import com.backend.E_Commerce.Backend.Service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.CrossOrigin;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:5173")
public class AdminController {
    @Autowired
    ProductService productService;

    @Autowired
    OrderService orderService;

    @GetMapping("/product/{id}")
    public ResponseEntity<Product> getProductById(@PathVariable Long id){
        return ResponseEntity.ok(productService.getProductById(id));
    }
    @GetMapping("/order/pending")
    public ResponseEntity<List<Order>> getPendingOrders() {
        return ResponseEntity.ok(orderService.getPendingOrders());
    }

    @GetMapping("/order/delivered")
    public ResponseEntity<List<Order>> getDeliveredOrders(){
        return ResponseEntity.ok(orderService.getDeliveredOrders());
    }

    @PutMapping("/order/{orderId}/deliver")
    public ResponseEntity<Order> deliverOrder(@PathVariable Long orderId) {
        return ResponseEntity.ok(orderService.markOrderDelivered(orderId));
    }

    @Autowired
    UserService userService;
    @GetMapping("/products")
    public List<Product> getProduct(){
        return productService.getProduct();
    }
    @GetMapping("/me")
    public ResponseEntity<UserResponse> getUser(Principal principal){
        return ResponseEntity.ok( userService.getUser(principal));
    }
    @PostMapping("/products/new")
    public ResponseEntity<Product>createProduct(@RequestBody Product product){
        return new ResponseEntity<>(productService.createProduct(product),HttpStatus.CREATED);
    }

    @DeleteMapping("/product/{id}")
    public String deleteProduct(@PathVariable Long id){
        return productService.deleteProduct(id);
    }

    @PutMapping("/product/{id}")
    public ResponseEntity<Product> updateProduct(@RequestBody Product product, @PathVariable Long id){
        return ResponseEntity.ok(productService.updateProduct(product,id));
    }

    @GetMapping("/users")
    public List<UserResponse> getAllUsers(){
        return userService.getAllUsers();
    }

    @GetMapping("/user/{id}")
    public ResponseEntity<UserResponse> getUserById(@PathVariable Long id){
        return ResponseEntity.ok(userService.getUserById(id));
    }

    @GetMapping("/viewOrder/{id}")
    public ResponseEntity<List<Order>> getOrdersById(@PathVariable Long id){
        return ResponseEntity.ok(orderService.getOrdersById(id));
    }

    @PatchMapping("/user/{id}/disable")
    public ResponseEntity<String> disableUser(@PathVariable Long id){
        return ResponseEntity.ok(userService.disableUser(id));
    }
    @PatchMapping("/user/{id}/activate")
    public ResponseEntity<String> activateUser(@PathVariable Long id){
        return ResponseEntity.ok(userService.activateUser(id));
    }

}
