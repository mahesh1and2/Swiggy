package com.swiggy.restaurant.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.swiggy.restaurant.entity.MenuItem;
import com.swiggy.restaurant.entity.Restaurant;
import com.swiggy.restaurant.service.RestaurantService;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
public class RestaurantController {
	
	private final RestaurantService restaurantService;
	
	@PostMapping("/restaurants")
	public Restaurant addRestaurant(@RequestBody Restaurant restaurant) {
		return restaurantService.addRestaurant(restaurant);
		
	}
	
	@GetMapping("/restaurants")
	public List<Restaurant> getAllRestaurants(){
		return restaurantService.getAllRestaurants();
	}
	
	
	@PostMapping("/menu")
	public MenuItem addmenu(@RequestBody MenuItem menuItem) {
		return restaurantService.addmenu(menuItem);
		
	}
	
	@GetMapping("/menu/{restaurantId}")
	public List<MenuItem> getMenu(@PathVariable Long restaurantId){
		return restaurantService.getMenuByRestaurant(restaurantId);
		
	}
	
	@GetMapping("/menu/item/{id}")
	public MenuItem getMenuItemById(@PathVariable Long id) {
		return restaurantService.getMenuItemById(id);
	}
}
