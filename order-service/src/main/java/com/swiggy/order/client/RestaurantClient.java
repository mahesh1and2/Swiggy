package com.swiggy.order.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import com.swiggy.order.dto.MenuItemResponse;


@FeignClient(name = "RESTAURANT-SERVICE")
public interface RestaurantClient {
	
	@GetMapping("/menu/item/{id}")
	MenuItemResponse getMenuItemById(@PathVariable("id") Long id);

}
