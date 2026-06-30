package com.swiggy.restaurant.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.swiggy.restaurant.entity.Restaurant;

public interface RestaurantRepository extends JpaRepository<Restaurant, Long> {

}
