package com.lcwd.electronic.store.entities;

import jakarta.persistence.*;
import lombok.*;


import java.util.HashSet;
import java.util.Set;
import java.util.UUID;

@Getter
@Setter
@Builder
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name = "roles")
public class Role {


    @Id
    private String roleId = UUID.randomUUID().toString();

    @Column(unique = true, nullable = false)
    private String roleName;




}
