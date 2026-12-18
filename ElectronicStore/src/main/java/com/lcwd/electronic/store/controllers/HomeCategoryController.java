package com.lcwd.electronic.store.controllers;


import com.lcwd.electronic.store.entities.Home;
import com.lcwd.electronic.store.entities.HomeCategory;
import com.lcwd.electronic.store.services.HomeCategoryService;
import com.lcwd.electronic.store.services.HomeService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/homeCategory")
public class HomeCategoryController {

    private final HomeCategoryService homeCategoryService;
    private final HomeService homeService;

    @PostMapping
    public ResponseEntity<Home> createHomeCategories(
            @RequestBody List<HomeCategory> categories
    ){
        List<HomeCategory> categories1=homeCategoryService.createCategories(categories);
        Home home =homeService.createHomePageData(categories1);
        return new ResponseEntity<>(home, HttpStatus.ACCEPTED);
    }

    @GetMapping
    public ResponseEntity<List<HomeCategory>> getAllHomeCategory(){
        List<HomeCategory> categories=homeCategoryService.getAllCategories();
        return new ResponseEntity<>(categories,HttpStatus.OK);
    }

    @PatchMapping("/admin/{id}")
    public ResponseEntity<HomeCategory> updateHomeCategory(
            @PathVariable String id,
            @RequestBody HomeCategory homeCategory
    )  {
        HomeCategory category=homeCategoryService.updateHomeCategory(homeCategory,id);
        return new ResponseEntity<>(category,HttpStatus.OK);
    }
}
