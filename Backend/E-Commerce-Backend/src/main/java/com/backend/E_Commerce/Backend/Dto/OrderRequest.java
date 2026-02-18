package com.backend.E_Commerce.Backend.Dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigInteger;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class OrderRequest {
    private Long userId;
    private String username;
    public String mobile;
    private String street;
    private String city;
    private String state;
    private String pincode;
    private List<OrderItemRequest> items;


}

