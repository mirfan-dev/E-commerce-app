package com.lcwd.electronic.store.dtos;

import com.lcwd.electronic.store.entities.Address;
import com.lcwd.electronic.store.enums.OrderStatus;
import com.lcwd.electronic.store.enums.PaymentStatus;
import lombok.Data;


import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Data
public class OrderDto {

    private String id;

    private String orderId;

    private UserDto user;

    private List<OrderItemDto> orderItems = new ArrayList<>();

    private Address shippingAddress;

    private Double totalMrpPrice;

    private Double totalSellingPrice;

    private Double discount;

    private OrderStatus orderStatus;

    private Integer totalItem;

    private PaymentStatus paymentStatus=PaymentStatus.PENDING;

    private LocalDateTime orderDate = LocalDateTime.now();
    private LocalDateTime deliverDate = orderDate.plusDays(7);

}
