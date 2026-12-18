package com.lcwd.electronic.store.entities;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.LinkedList;
import java.util.List;

@Entity
@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
@EqualsAndHashCode
public class Product {

    @Id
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


    @ManyToOne
    private Category category;

    private LocalDateTime createdAt;

    private String sizes;

    @OneToMany(mappedBy = "product",cascade = CascadeType.ALL,orphanRemoval = true)
    private List<Review> reviews=new LinkedList<>();
}
