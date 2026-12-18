package com.lcwd.electronic.store.services.impl;


import com.lcwd.electronic.store.dtos.ProductDto;
import com.lcwd.electronic.store.dtos.UserDto;
import com.lcwd.electronic.store.entities.Product;
import com.lcwd.electronic.store.entities.User;
import com.lcwd.electronic.store.entities.Wishlist;
import com.lcwd.electronic.store.exceptions.ResourceNotFoundException;
import com.lcwd.electronic.store.repositories.WishlistRepository;
import com.lcwd.electronic.store.services.WishlistService;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class WishlistServiceImpl implements WishlistService {

    private final WishlistRepository wishlistRepository;
    private final ModelMapper modelMapper;


    @Override
    public Wishlist createWishlist(UserDto user) {

        User user1 = modelMapper.map(user, User.class);

        Wishlist wishlist=new Wishlist();
        wishlist.setUser(user1);
        wishlist.setId(UUID.randomUUID().toString());
        wishlist.setUser(modelMapper.map(user,User.class));
        return wishlistRepository.save(wishlist);
    }

    @Override
    public Wishlist getWishlistByUserId(UserDto user) {
        User user1=modelMapper.map(user,User.class);
        Wishlist wishlist= wishlistRepository.findByUser_UserId(user1.getUserId()).
                orElseThrow(()->new ResourceNotFoundException("User not found with this wishlist "+user1.getUserId()));
        if (wishlist==null){
            wishlist=createWishlist(user);
        }
        return wishlist;
    }

    @Override
    public Wishlist addProductToWishList(UserDto user, ProductDto product) {


        Product product1=modelMapper.map(product,Product.class);

        Wishlist wishlist=getWishlistByUserId(user);
        if (wishlist.getProducts().contains(product1)){
            wishlist.getProducts().remove(product1);
        }else{
            wishlist.getProducts().add(product1);
        }
        return wishlistRepository.save(wishlist);
    }
}
