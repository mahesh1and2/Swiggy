package com.swiggy.order.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.swiggy.order.entity.FoodOrder;

public interface FoodOrderRepository extends JpaRepository<FoodOrder, Long> {
	List<FoodOrder> findByCustomerId(Long customerId);

}
