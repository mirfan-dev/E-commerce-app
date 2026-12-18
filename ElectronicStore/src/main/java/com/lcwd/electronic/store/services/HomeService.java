package com.lcwd.electronic.store.services;

import com.lcwd.electronic.store.entities.Home;
import com.lcwd.electronic.store.entities.HomeCategory;

import java.util.List;

public interface HomeService {

    Home createHomePageData(List<HomeCategory> categories);
}
