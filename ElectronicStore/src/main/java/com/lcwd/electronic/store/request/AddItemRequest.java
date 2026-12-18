package com.lcwd.electronic.store.request;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class AddItemRequest {

    private String sizes;

    private Integer quantity;

    private String productId;
}
