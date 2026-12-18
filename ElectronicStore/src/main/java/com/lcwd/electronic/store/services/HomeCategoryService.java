package com.lcwd.electronic.store.services;

import com.lcwd.electronic.store.entities.HomeCategory;

import java.util.List;

public interface HomeCategoryService {

    HomeCategory createHomeCategory(HomeCategory homeCategory);

    List<HomeCategory> createCategories(List<HomeCategory> homeCategories);

    HomeCategory updateHomeCategory(HomeCategory homeCategory,String id) ;

    List<HomeCategory> getAllCategories();


}