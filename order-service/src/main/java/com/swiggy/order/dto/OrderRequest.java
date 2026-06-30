package com.swiggy.order.dto;

import java.util.List;

import lombok.Data;

@Data
public class OrderRequest {
	private Long customerId;
	private Long restaurantId;
	private List<OrderItemRequest> items;

}
