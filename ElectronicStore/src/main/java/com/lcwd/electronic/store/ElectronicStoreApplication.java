package com.lcwd.electronic.store;


import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cache.annotation.EnableCaching;


import java.util.UUID;

@SpringBootApplication
@EnableCaching
public class ElectronicStoreApplication {
    public static void main(String[] args) {
        SpringApplication.run(ElectronicStoreApplication.class, args);
    }


}
