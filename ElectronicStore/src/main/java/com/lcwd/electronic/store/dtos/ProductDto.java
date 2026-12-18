package com.lcwd.electronic.store.dtos;


import lombok.*;


import java.util.Date;
import java.util.List;

@AllArgsConstructor
@NoArgsConstructor
@Getter
@Setter
@ToString
public class ProductDto {
    private String id;
    private String title;

    private String description;

    private Double mrpPrice;

    private Double sellingPrice;

    private Double discoutPercentage;

    private Integer quantity;

    private String color;

    private String productImageName;

    private Integer numberOfRatings;

    private String category;

    private String category2;

    private String category3;

    private String sizes;




}
