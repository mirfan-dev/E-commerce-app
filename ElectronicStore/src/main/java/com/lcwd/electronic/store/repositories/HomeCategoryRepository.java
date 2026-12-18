package com.lcwd.electronic.store.repositories;

import com.lcwd.electronic.store.entities.HomeCategory;
import org.springframework.data.jpa.repository.JpaRepository;


public interface HomeCategoryRepository extends JpaRepository<HomeCategory,String> {
}
