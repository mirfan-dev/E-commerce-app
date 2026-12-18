package com.lcwd.electronic.store.entities;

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
public class Address {

    @Id
    private String id;

    private String name;

    private String locality;

    private String address;

    private String city;

    private String pinCode;

    private String mobile;

    private String state;


}
