package com.lcwd.electronic.store.services.impl;


import com.lcwd.electronic.store.entities.Deal;
import com.lcwd.electronic.store.entities.HomeCategory;
import com.lcwd.electronic.store.exceptions.ResourceNotFoundException;
import com.lcwd.electronic.store.repositories.DealRepository;
import com.lcwd.electronic.store.repositories.HomeCategoryRepository;
import com.lcwd.electronic.store.services.DealService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class DealServiceImpl implements DealService {

    private final DealRepository dealRepository;
    private final HomeCategoryRepository homeCategoryRepository;

    @Override
    public List<Deal> getAllDeal() {
        return dealRepository.findAll();
    }

    @Override
    public Deal createDeal(Deal deal) {
        HomeCategory category=homeCategoryRepository.findById(deal.getCategory().getId()).orElse(null);
        Deal newDeal=dealRepository.save(deal);
        newDeal.setId(UUID.randomUUID().toString());
        newDeal.setCategory(category);
        newDeal.setDiscount(deal.getDiscount());
        return dealRepository.save(newDeal);
    }

    @Override
    public Deal updateDeal(Deal deal,String id)  {
        Deal existingDeal=dealRepository.findById(id)
                .orElseThrow(()->new ResourceNotFoundException("Deal not found"));
        HomeCategory category=homeCategoryRepository.findById(deal.getCategory().getId()).orElse(null);

        if(existingDeal!=null){
            if(deal.getDiscount()!=null){
                existingDeal.setDiscount(deal.getDiscount());
            }
            if(category!=null){
                existingDeal.setCategory(category);
            }
            return dealRepository.save(existingDeal);
        }
        throw new ResourceNotFoundException("Deal not found");
    }

    @Override
    public Deal deleteDeal(String dealId)  {

        Deal deal=dealRepository.findById(dealId)
                .orElseThrow(()->new ResourceNotFoundException("Deal Not found"));
        dealRepository.delete(deal);
        return null;
    }
}
