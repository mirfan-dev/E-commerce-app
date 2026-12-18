package com.lcwd.electronic.store.controllers;


import com.lcwd.electronic.store.dtos.ApiResponse;
import com.lcwd.electronic.store.entities.Deal;
import com.lcwd.electronic.store.services.DealService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@RequestMapping("/admin/deals")
public class DealController {

    private final DealService dealService;

    @PostMapping
    public ResponseEntity<Deal> createDeal(
            @RequestBody Deal deal
    ){
        Deal deal1=dealService.createDeal(deal);
        return new ResponseEntity<>(deal1, HttpStatus.CREATED);
    }

    @PatchMapping("/{id}")
    public ResponseEntity<Deal> updateDeal(
            @RequestBody Deal deal,
            @PathVariable String id
    )  {
        Deal deal1=dealService.updateDeal(deal,id);
        return new ResponseEntity<>(deal1,HttpStatus.OK);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse> deleteDeal(@PathVariable String id)  {
        dealService.deleteDeal(id);
        ApiResponse response=new ApiResponse();
        return new ResponseEntity<>(response,HttpStatus.ACCEPTED);

    }
}
