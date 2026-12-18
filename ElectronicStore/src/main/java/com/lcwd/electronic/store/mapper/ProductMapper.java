package com.lcwd.electronic.store.mapper;


import com.lcwd.electronic.store.dtos.ProductDto;
import com.lcwd.electronic.store.entities.Product;
import org.springframework.stereotype.Component;

@Component
public class ProductMapper {

    public static ProductDto toProductDto(Product product) {
        ProductDto productDto = new ProductDto();
        productDto.setId(product.getId());
        productDto.setTitle(product.getTitle());
        productDto.setDescription(product.getDescription());
        productDto.setMrpPrice(product.getMrpPrice());
        productDto.setSellingPrice(product.getSellingPrice());
        productDto.setDiscoutPercentage(product.getDiscoutPercentage());
        productDto.setQuantity(product.getQuantity());
        productDto.setColor(product.getColor());
        productDto.setProductImageName(product.getProductImageName());
        productDto.setNumberOfRatings(product.getNumberOfRatings());
        productDto.setSizes(product.getSizes());

        return productDto;
    }
    public Product mapToEntity(ProductDto productDto) {
        return null;
    }
}

