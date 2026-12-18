package com.lcwd.electronic.store.services.impl;

import com.lcwd.electronic.store.dtos.UserDto;
import com.lcwd.electronic.store.entities.*;
import com.lcwd.electronic.store.enums.OrderStatus;
import com.lcwd.electronic.store.exceptions.ResourceNotFoundException;
import com.lcwd.electronic.store.repositories.AddressRepository;
import com.lcwd.electronic.store.repositories.OrderItemRepository;
import com.lcwd.electronic.store.repositories.OrderRepository;
import com.lcwd.electronic.store.services.OrderService;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;

@Service
@RequiredArgsConstructor
public class OrderServiceImpl implements OrderService {

    private final OrderRepository orderRepository;
    private final AddressRepository addressRepository;
    private final OrderItemRepository orderItemRepository;
    private final ModelMapper modelMapper;


    @Override
    @Transactional
    public Order createOrder(UserDto user1, Address shippingAddress, Cart cart) {

        User user= modelMapper.map(user1,User.class);
        // Add shipping address to user's address list
        if (!user.getAddresses().contains(shippingAddress)) {
            user.getAddresses().add(shippingAddress);
        }

        Address address = addressRepository.save(shippingAddress);

        // Get all cart items
        Set<CartItem> items = cart.getCartItems();

        // Check if cart is empty
        if (items == null || items.isEmpty()) {
            throw new RuntimeException("Your cart is empty!");
        }

        // Calculate total selling price
        Double totalOrderPrice = items.stream()
                .mapToDouble(item ->
                        item.getSellingPrice() * item.getQuantity()
                )
                .sum();

        // Calculate total MRP price
        Double totalMrpPrice = items.stream()
                .mapToDouble(item ->
                        item.getMrpPrice() * item.getQuantity()
                )
                .sum();


        // Calculate total quantity
        Integer totalItem = items.stream()
                .mapToInt(CartItem::getQuantity)
                .sum();

        // Create one order
        Order createdOrder = new Order();

        createdOrder.setId(UUID.randomUUID().toString());
        createdOrder.setUser(user);
        createdOrder.setTotalMrpPrice(totalMrpPrice);
        createdOrder.setTotalSellingPrice(totalOrderPrice);
        createdOrder.setTotalItem(totalItem);
        createdOrder.setShippingAddress(address);
        createdOrder.setOrderStatus(OrderStatus.PENDING);

        // Save order
        Order savedOrder = orderRepository.save(createdOrder);

        List<OrderItem> orderItems =new ArrayList<>();

        for (CartItem item:items){
            OrderItem orderItem =new OrderItem();
            orderItem.setId(UUID.randomUUID().toString());
            orderItem.setOrder(savedOrder);
            orderItem.setMrpPrice(item.getMrpPrice());
            orderItem.setProduct(item.getProduct());
            orderItem.setQuantity(item.getQuantity());
            orderItem.setSize(item.getSize());
            orderItem.setUserId(item.getUserId());
            orderItem.setSellingPrice(item.getSellingPrice());

            savedOrder.getOrderItems().add(orderItem);

            OrderItem saveOrderItem = orderItemRepository.save(orderItem);

            orderItems.add(saveOrderItem);
        }

        return savedOrder;
    }

    @Override
    public Order findOrderById(String orderId)  {
        return orderRepository.findById(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found with id "+orderId));
    }

    @Override
    public List<Order> userOrderHistory(String userId) {
        return orderRepository.findByUser_UserId(userId);
    }


    @Override
    public Order updateOrderStatus(String orderId, OrderStatus orderStatus)  {
        Order updateOrder=findOrderById(orderId);

        updateOrder.setOrderStatus(orderStatus);
        return orderRepository.save(updateOrder);
    }

    @Override
    public Order cancelOrder(String orderId, UserDto user1) throws Exception {
        User user= modelMapper.map(user1,User.class);
        Order order=findOrderById(orderId);
        if(!user.getUserId().equals(order.getUser().getUserId())){
            throw new Exception("You don't have to access this order");

        }else
            order.setOrderStatus(OrderStatus.CANCELLED);
        return orderRepository.save(order);
    }

    @Override
    public OrderItem getOrderItemById(String orderItemId) throws Exception {
        return orderItemRepository.findById(orderItemId)
                .orElseThrow(() -> new Exception("OrderItem not found with id "+orderItemId));
    }

}
