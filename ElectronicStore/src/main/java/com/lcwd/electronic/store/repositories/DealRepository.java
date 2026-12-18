package com.lcwd.electronic.store.repositories;

import com.lcwd.electronic.store.entities.Deal;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DealRepository extends JpaRepository<Deal,String> {
}
