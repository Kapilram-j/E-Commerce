package com.backend.E_Commerce.Backend.Repositoty;

import com.backend.E_Commerce.Backend.Enum.OrderStatus;
import com.backend.E_Commerce.Backend.Model.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrderRepository extends JpaRepository<Order,Long> {
    List<Order> findByStatusOrderByCreatedAtDesc(OrderStatus status);
    List<Order> findByUsernameOrderByCreatedAtDesc(String username);
    List<Order> findByUserIdOrderByCreatedAtDesc(Long userId);


    List<Order> findByUserId(Long userId);

    List<Order> findByStatus(OrderStatus status);

    List<Order> findByUsername(String username);
}

