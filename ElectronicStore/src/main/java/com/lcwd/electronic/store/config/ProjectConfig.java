package com.lcwd.electronic.store.config;

import com.lcwd.electronic.store.dtos.ProductDto;
import com.lcwd.electronic.store.entities.Category;
import com.lcwd.electronic.store.entities.Product;
import org.modelmapper.ModelMapper;
import org.modelmapper.convention.MatchingStrategies;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class ProjectConfig {

    @Bean
    public ModelMapper mapper() {
        ModelMapper mapper = new ModelMapper();
        mapper.getConfiguration().setMatchingStrategy(MatchingStrategies.STRICT);

        // Category hierarchy on Product <-> ProductDto is mapped explicitly as category/category2/category3 codes.
        mapper.typeMap(Product.class, ProductDto.class)
                .addMappings(m -> m.skip(ProductDto::setCategory))
                .setPostConverter(ctx -> {
                    populateCategoryCodes(ctx.getSource(), ctx.getDestination());
                    return ctx.getDestination();
                });
        mapper.typeMap(ProductDto.class, Product.class)
                .addMappings(m -> m.skip(Product::setCategory));

        return mapper;
    }

    private void populateCategoryCodes(Product product, ProductDto dto) {
        if (product == null || dto == null) {
            return;
        }
        dto.setCategory(null);
        dto.setCategory2(null);
        dto.setCategory3(null);

        Category cat = product.getCategory();
        if (cat == null) {
            return;
        }
        if (cat.getLevel() != null && cat.getLevel() == 3) {
            dto.setCategory3(cat.getCategoryId());
            if (cat.getParentCategory() != null) {
                dto.setCategory2(cat.getParentCategory().getCategoryId());
                if (cat.getParentCategory().getParentCategory() != null) {
                    dto.setCategory(cat.getParentCategory().getParentCategory().getCategoryId());
                }
            }
        } else if (cat.getLevel() != null && cat.getLevel() == 2) {
            dto.setCategory2(cat.getCategoryId());
            if (cat.getParentCategory() != null) {
                dto.setCategory(cat.getParentCategory().getCategoryId());
            }
        } else {
            dto.setCategory(cat.getCategoryId());
        }
    }
}
