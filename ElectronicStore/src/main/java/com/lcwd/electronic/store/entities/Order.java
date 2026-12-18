package com.lcwd.electronic.store.entities;



import com.fasterxml.jackson.annotation.JsonFormat;
import com.lcwd.electronic.store.enums.OrderStatus;
import com.lcwd.electronic.store.enums.PaymentStatus;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
@EqualsAndHashCode
@Table(name = "orders")
public class Order {

    @Id
    private String id;

    @ManyToOne
    private User user;


    @OneToMany(mappedBy = "order",cascade = CascadeType.ALL,orphanRemoval = true)
    private List<OrderItem> orderItems=new ArrayList<>();

    @ManyToOne
    private Address shippingAddress;


    private double totalMrpPrice;

    private Double totalSellingPrice;

    private Double discount;

    private Integer totalItem;

    private OrderStatus orderStatus;

    private PaymentStatus paymentStatus= PaymentStatus.PENDING;

    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "hh:mm:ss a")
    private LocalDateTime orderDate=LocalDateTime.now();

    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "hh:mm:ss a")
    private LocalDateTime deliverDate = orderDate.plusDays(7);

}
