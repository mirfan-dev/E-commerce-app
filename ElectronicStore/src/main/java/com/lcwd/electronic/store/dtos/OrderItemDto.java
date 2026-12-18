package com.lcwd.electronic.store.dtos;


import lombok.Data;

@Data
public class OrderItemDto {

    private String id;

    private ProductDto product;

    private String size;

    private Integer quantity;

    private Double mrpPrice;

    private Double sellingPrice;

    private String userId;

}