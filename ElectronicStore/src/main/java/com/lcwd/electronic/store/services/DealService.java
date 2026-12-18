package com.lcwd.electronic.store.services;

import com.lcwd.electronic.store.entities.Deal;

import java.util.List;

public interface DealService {

    List<Deal> getAllDeal();

    Deal createDeal(Deal deal);

    Deal updateDeal(Deal deal,String id) ;

    Deal deleteDeal(String dealId);
}
