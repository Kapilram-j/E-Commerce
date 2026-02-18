package com.backend.E_Commerce.Backend.Service;

import com.backend.E_Commerce.Backend.Enum.OrderStatus;
import com.backend.E_Commerce.Backend.Model.Order;
import com.backend.E_Commerce.Backend.Model.OrderItem;
import com.backend.E_Commerce.Backend.Model.Product;
import com.backend.E_Commerce.Backend.Model.Users;
import com.backend.E_Commerce.Backend.Repositoty.OrderRepository;
import com.backend.E_Commerce.Backend.Repositoty.ProductRepo;
import com.backend.E_Commerce.Backend.Repositoty.UserRepo;
import lombok.RequiredArgsConstructor;
import org.jspecify.annotations.Nullable;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.backend.E_Commerce.Backend.Dto.OrderRequest;
import com.backend.E_Commerce.Backend.Dto.OrderItemRequest;


import java.security.Principal;
import java.time.LocalDateTime;
import java.util.List;
@Service
@RequiredArgsConstructor
public class OrderService {
    @Autowired
    UserRepo userRepo;

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private ProductRepo productRepository;

    public Order createOrder(OrderRequest orderRequest) {

        if (orderRequest.getItems() == null || orderRequest.getItems().isEmpty()) {
            throw new RuntimeException("Order must contain at least one item");
        }

        Order order = new Order();
        order.setUserId(orderRequest.getUserId());
        order.setUsername(orderRequest.getUsername());
        order.setMobile(orderRequest.getMobile());
        order.setStreet(orderRequest.getStreet());
        order.setCity(orderRequest.getCity());
        order.setState(orderRequest.getState());
        order.setPincode(orderRequest.getPincode());
        order.setStatus(OrderStatus.PENDING);
        order.setCreatedAt(LocalDateTime.now());

        List<OrderItem> items = orderRequest.getItems()
                .stream()
                .map(itemReq -> mapToOrderItem(itemReq, order))
                .toList();

        order.setItems(items);

        return orderRepository.save(order);
    }

    private OrderItem mapToOrderItem(OrderItemRequest itemReq, Order order) {

        Product product = productRepository.findById(itemReq.getProductId())
                .orElseThrow(() ->
                        new RuntimeException("Product not found: " + itemReq.getProductId())
                );

        OrderItem item = new OrderItem();
        item.setOrder(order);
        item.setProductId(product.getId());
        item.setProductName(product.getName());
        item.setPrice(product.getNewPrice()); // trusted DB price
        item.setQuantity(itemReq.getQuantity());
        item.setSize(itemReq.getSize());

        return item;
    }

    public Order markOrderDelivered(Long orderId) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() ->
                        new RuntimeException("Order not found: " + orderId)
                );
        order.setStatus(OrderStatus.DELIVERED);
        order.setDeliveredAt(LocalDateTime.now());
        return orderRepository.save(order);
    }

    public List<Order> getPendingOrders() {
        return orderRepository.findByStatusOrderByCreatedAtDesc(OrderStatus.PENDING);
    }

    public List<Order> getDeliveredOrders() {
        return orderRepository.findByStatusOrderByCreatedAtDesc(OrderStatus.DELIVERED);
    }

    public List<Order> getOrdersByUser(Principal principal) {
        String email = principal.getName();
        Users user = userRepo.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("USER NOT FOUND"));

        return orderRepository.findByUserIdOrderByCreatedAtDesc(user.getId());
    }

    public List<Order> getOrdersById(Long id) {
        return orderRepository.findByUserIdOrderByCreatedAtDesc(id);
    }

}
