package com.lcwd.electronic.store.services;

import com.lcwd.electronic.store.dtos.UserDto;
import com.lcwd.electronic.store.entities.*;
import com.lcwd.electronic.store.enums.OrderStatus;

import java.util.List;

public interface OrderService {


    Order createOrder(UserDto user, Address shippingAddress, Cart cart);

    Order findOrderById(String orderId) ;

    List<Order> userOrderHistory(String userId);

    Order updateOrderStatus(String orderId, OrderStatus orderStatus) ;

    Order cancelOrder(String orderId, UserDto user) throws Exception;

    OrderItem getOrderItemById(String orderItemId) throws Exception;

}
