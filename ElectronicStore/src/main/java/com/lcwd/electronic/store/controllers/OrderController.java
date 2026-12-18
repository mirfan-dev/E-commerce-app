package com.lcwd.electronic.store.controllers;

import com.lcwd.electronic.store.dtos.UserDto;
import com.lcwd.electronic.store.entities.*;
import com.lcwd.electronic.store.services.CartService;
import com.lcwd.electronic.store.services.OrderService;
import com.lcwd.electronic.store.services.UserService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService orderService;
    private final UserService userService;
    private final CartService cartService;
   


    @PostMapping
    public ResponseEntity<Order> createOrderHandler(
            @RequestBody Address shippingAddress,
            @RequestHeader ("Authorization") String jwt
    ) throws Exception {
        UserDto user =userService.findUserByJwtToken(jwt);
        Cart cart =cartService.findUserCart(user);
        Order orders = orderService.createOrder(user,shippingAddress,cart);

        
        return new ResponseEntity<>(orders,HttpStatus.CREATED);
    }

    @GetMapping("/user")
    public ResponseEntity<List<Order>> userOrderHistoryHandler(
            @RequestHeader("Authorization") String jwt

    ) throws Exception {
        UserDto user=userService.findUserByJwtToken(jwt);
        List<Order> orders=orderService.userOrderHistory(user.getUserId());
        return new ResponseEntity<>(orders,HttpStatus.ACCEPTED);
    }

    @GetMapping("/{orderId}")
    public ResponseEntity<Order> getOrderById(
            @RequestHeader("Authorization") String jwt,
            @PathVariable String orderId

    ) throws Exception {
        UserDto user=userService.findUserByJwtToken(jwt);
        Order order=orderService.findOrderById(orderId);
        return new ResponseEntity<>(order,HttpStatus.ACCEPTED);
    }

    @GetMapping("/item/{orderItem}")
    public ResponseEntity<OrderItem> getOrderItemById(
            @PathVariable String orderItemId,
            @RequestHeader("Authorization") String jwt
    ) throws Exception {
        UserDto user = userService.findUserByJwtToken(jwt);
        OrderItem orderItem=orderService.getOrderItemById(orderItemId);
        return new ResponseEntity<>(orderItem,HttpStatus.ACCEPTED);
    }

    @PutMapping("/{orderId}/cancel")
    public ResponseEntity<Order> cancelOrder(
            @PathVariable String orderId,
            @RequestHeader("Authorization") String jwt
    ) throws Exception {
        UserDto user=userService.findUserByJwtToken(jwt);
        Order order=orderService.cancelOrder(orderId,user);


        return new ResponseEntity<>(order,HttpStatus.OK);
    }
}
