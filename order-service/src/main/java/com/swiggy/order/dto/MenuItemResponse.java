package com.swiggy.order.dto;

import lombok.Data;

@Data
public class MenuItemResponse {
	private Long id;
	private Long restaurantId;
	private String itemName;
	private Double price;
	private boolean available;

}
