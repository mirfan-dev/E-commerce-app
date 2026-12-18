package com.lcwd.electronic.store.services.impl;

import com.lcwd.electronic.store.entities.Deal;
import com.lcwd.electronic.store.entities.Home;
import com.lcwd.electronic.store.entities.HomeCategory;
import com.lcwd.electronic.store.enums.HomeCategorySection;
import com.lcwd.electronic.store.repositories.DealRepository;
import com.lcwd.electronic.store.services.HomeService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class HomeServiceImpl implements HomeService {

    private final DealRepository dealRepository;

    @Override
    public Home createHomePageData(List<HomeCategory> categories) {

        List<HomeCategory> gridCategories= categories.stream()
                .filter(category-> category.getSection() == HomeCategorySection.GRID)
                .collect(Collectors.toList());

        List<HomeCategory> shopByCategories=categories.stream()
                .filter(category-> category.getSection() == HomeCategorySection.SHOP_BY_CATEGORIES)
                .collect(Collectors.toList());

        List<HomeCategory> electricCategories=categories.stream()
                .filter(category-> category.getSection() == HomeCategorySection.ELECTRIC_CATEGORIES)
                .collect(Collectors.toList());

        List<HomeCategory> dealCategories=categories.stream()
                .filter(category-> category.getSection() == HomeCategorySection.DEALS)
                .collect(Collectors.toList());

        List<Deal> createdDeal=new ArrayList<>();

        if(dealRepository.findAll().isEmpty()){
            List<Deal> deals=categories.stream()
                    .filter(category-> category.getSection() == HomeCategorySection.DEALS)
                    .map(category ->new Deal(null,10,category))
                    .collect(Collectors.toList());
            dealRepository.saveAll(deals);
        }else dealRepository.findAll();

        Home home=new Home();
        home.setGrid(gridCategories);
        home.setDeals(createdDeal);
        home.setDealCategories(dealCategories);
        home.setElectricCategories(electricCategories);
        home.setShopByCategories(shopByCategories);

        return home;
    }
}
