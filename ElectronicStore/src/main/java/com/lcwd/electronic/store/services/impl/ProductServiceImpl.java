package com.lcwd.electronic.store.services.impl;


import com.lcwd.electronic.store.dtos.ProductDto;
import com.lcwd.electronic.store.entities.Category;
import com.lcwd.electronic.store.entities.Product;
import com.lcwd.electronic.store.exceptions.ResourceNotFoundException;
import com.lcwd.electronic.store.repositories.CategoryRepository;
import com.lcwd.electronic.store.repositories.ProductRepository;
import com.lcwd.electronic.store.services.ProductService;
import jakarta.persistence.criteria.Join;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.UUID;
import jakarta.persistence.criteria.Predicate;
import java.util.stream.Collectors;

@Service
public class ProductServiceImpl implements ProductService {

    @Autowired
    private ProductRepository productRepository;
    @Autowired
    private ModelMapper mapper;

    @Autowired
    private CategoryRepository categoryRepository;

    //other dependency
    @Override
    public ProductDto create(ProductDto productDto) {

        Category category1=categoryRepository.findByCategoryId(productDto.getCategory()).get();

        if(category1 == null){
            Category category=new Category();
            category.setCategoryId(productDto.getCategory());
            category.setLevel(1);
            category1=categoryRepository.save(category);
        }
        Category category2=categoryRepository.findByCategoryId(productDto.getCategory2()).get();

        if(category2 == null){
            Category category=new Category();
            category.setCategoryId(productDto.getCategory2());
            category.setLevel(2);
            category.setParentCategory(category1);
            category2=categoryRepository.save(category);
        }
        Category category3=categoryRepository.findByCategoryId(productDto.getCategory3()).get();

        if(category3 == null){
            Category category=new Category();
            category.setCategoryId(productDto.getCategory3());
            category.setLevel(3);
            category.setParentCategory(category1);
            category3=categoryRepository.save(category);
        }


        Product product = mapper.map(productDto, Product.class);

        Double discountPercentage=calculateDiscountPercentage(productDto.getMrpPrice(),productDto.getSellingPrice());

        //product id
        product.setId(UUID.randomUUID().toString());
        product.setCreatedAt(LocalDateTime.now());
        product.setCategory(category3);
        product.setDiscoutPercentage(discountPercentage);
        Product saveProduct = productRepository.save(product);
        return mapper.map(saveProduct, ProductDto.class);
    }

    @Override
    public ProductDto update(ProductDto productDto, String productId) {



        // fetch existing product
        Product product = productRepository.findById(productId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Product not found of given Id !!"
                        )
                );

        Double discountPercentage=calculateDiscountPercentage(productDto.getMrpPrice(),productDto.getSellingPrice());
        // update fields
        product.setTitle(productDto.getTitle());
        product.setDescription(productDto.getDescription());
        product.setMrpPrice(productDto.getMrpPrice());
        product.setColor(productDto.getColor());
        product.setQuantity(productDto.getQuantity());
        product.setDiscoutPercentage(discountPercentage);
        product.setSellingPrice(productDto.getSellingPrice());
        product.setSizes(productDto.getSizes());
        product.setProductImageName(productDto.getProductImageName());

        // save updated product
        Product updatedProduct = productRepository.save(product);

        // entity -> dto
        ProductDto updatedDto = mapper.map(updatedProduct, ProductDto.class);


        return updatedDto;
    }

    @Override
    public void delete(String productId) {
        Product product = productRepository.findById(productId).orElseThrow(() -> new ResourceNotFoundException("Product not found of given Id !!"));
        productRepository.delete(product);
    }

    @Override
    public ProductDto get(String productId) {
        Product product = productRepository.findById(productId).orElseThrow(() -> new ResourceNotFoundException("Product not found of given Id !!"));
        return mapper.map(product, ProductDto.class);
    }



    @Override
    public List<ProductDto> searchProduct(String keyword) {
        List<Product> products = productRepository.searchProduct(keyword);
        return products.stream()
                .map(product -> mapper.map(product, ProductDto.class))
                .collect(Collectors.toList());
    }

    @Override
    public Page<Product> getAllProduct(String category, String brand, String colors, String sizes, Integer minPrice, Integer maxPrice, Integer minDiscount, String sort, String stock, Integer pageNumber) {

        Specification<Product> specification=(root, query, criteriaBuilder) ->{
            List<Predicate> predicates = new ArrayList<>();

            if(category != null){

                Join<Product,Category> categoryJoin = root.join("category");
                predicates.add(criteriaBuilder.equal(categoryJoin.get("categoryId"),category));
            }

            if(colors != null && !colors.isEmpty()){
                predicates.add(criteriaBuilder.equal(root.get("color"),colors));

            }

            if(sizes !=null && !sizes.isEmpty()){
                predicates.add(criteriaBuilder.equal(root.get("size"),sizes));
            }

            if(minPrice !=null){
                predicates.add(criteriaBuilder.greaterThanOrEqualTo(root.get("sellingPrice"),minPrice));
            }

            if(maxPrice != null){
                predicates.add(criteriaBuilder.lessThanOrEqualTo(root.get("sellingPrice"),maxPrice));
            }

            if(minDiscount != null){

                predicates.add(criteriaBuilder.greaterThanOrEqualTo(root.get("discountPercentage"),maxPrice));
            }

            if(stock !=null){
                predicates.add(criteriaBuilder.equal(root.get("stock"),stock));

            }

            return  criteriaBuilder.and(predicates.toArray(new Predicate[0]));

        };

        Pageable pageable;
        if(sort !=null && !sort.isEmpty()){
            switch (sort){
                case "price_low":
                    pageable= PageRequest.of(pageNumber !=null ?pageNumber:0,10,
                            Sort.by("sellingPrice").ascending());
                    break;

                case "price_high":
                    pageable= PageRequest.of(pageNumber !=null ?pageNumber:0,10,
                            Sort.by("sellingPrice").descending());
                    break;

                default:
                    pageable= PageRequest.of(pageNumber !=null ?pageNumber:0,10,
                            Sort.unsorted());
                    break;
            }
        }else {
            pageable=PageRequest.of(pageNumber !=null? pageNumber:0,10,Sort.unsorted());
        }
        return productRepository.findAll(specification,pageable);
    }


    private Double calculateDiscountPercentage(Double mrpPrice, Double sellingPrice) {

        if(mrpPrice <=0){
            throw new IllegalArgumentException("Actual price must be greater than zero");

        }
        Double discount=mrpPrice-sellingPrice;
        Double discountPercentage= (discount/mrpPrice)*100;

        return discountPercentage;
    }





}
