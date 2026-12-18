package com.lcwd.electronic.store.entities;


import com.lcwd.electronic.store.enums.HomeCategorySection;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.*;

@Entity
@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor
@EqualsAndHashCode
public class HomeCategory {

    @Id
    private String id;

    private String name;

    private String image;

    private String categoryId;

    private HomeCategorySection section;
}
