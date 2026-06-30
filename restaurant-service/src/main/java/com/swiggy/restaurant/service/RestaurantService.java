package com.swiggy.restaurant.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.PathVariable;

import com.swiggy.restaurant.entity.MenuItem;
import com.swiggy.restaurant.entity.Restaurant;
import com.swiggy.restaurant.repository.MenuItemRepository;
import com.swiggy.restaurant.repository.RestaurantRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class RestaurantService {
	
	private final RestaurantRepository restaurantRepository;
	
	public Restaurant addRestaurant(Restaurant restaurant) {
		return restaurantRepository.save(restaurant);
		
	}
	
	public List<Restaurant> getAllRestaurants(){
		return restaurantRepository.findAll();
	}
	
	
	
	private final MenuItemRepository menuItemRepository;
	
	public MenuItem addmenu(MenuItem menuItem) {
		return menuItemRepository.save(menuItem);
		
	}
	
	public List<MenuItem> getMenuByRestaurant(Long restaurantId){
		return menuItemRepository.findByRestaurantId(restaurantId);
		
	}
	
	public MenuItem getMenuItemById(Long id) {
		return menuItemRepository.findById(id).orElseThrow(() -> new RuntimeException("Menu item not found"));
	}
	
	
}