package com.swiggy.order.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.stereotype.Service;

import com.swiggy.order.client.RestaurantClient;
import com.swiggy.order.dto.MenuItemResponse;
import com.swiggy.order.dto.OrderItemRequest;
import com.swiggy.order.dto.OrderRequest;
import com.swiggy.order.entity.FoodOrder;
import com.swiggy.order.entity.OrderItem;
import com.swiggy.order.exception.ResourceNotFoundException;
import com.swiggy.order.repository.FoodOrderRepository;
import com.swiggy.order.repository.OrderItemRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final FoodOrderRepository foodOrderRepository;
    private final OrderItemRepository orderItemRepository;
    private final RestaurantClient restaurantClient;

    public FoodOrder placeOrder(OrderRequest request) {
        double total = 0.0;

        FoodOrder order = FoodOrder.builder()
                .customerId(request.getCustomerId())
                .restaurantId(request.getRestaurantId())
                .orderStatus("PLACED")
                .createdAt(LocalDateTime.now())
                .totalAmount(0.0)
                .build();

        FoodOrder savedOrder = foodOrderRepository.save(order);

        for (OrderItemRequest itemRequest : request.getItems()) {
            MenuItemResponse menuItem = restaurantClient.getMenuItemById(itemRequest.getMenuItemId());

            if (!menuItem.isAvailable()) {
                throw new ResourceNotFoundException("Item not available: " + menuItem.getItemName());
            }

            double itemTotal = menuItem.getPrice() * itemRequest.getQuantity();
            total += itemTotal;

            OrderItem orderItem = OrderItem.builder()
                    .orderId(savedOrder.getId())
                    .menuItemId(menuItem.getId())
                    .itemName(menuItem.getItemName())
                    .quantity(itemRequest.getQuantity())
                    .price(menuItem.getPrice())
                    .build();

            orderItemRepository.save(orderItem);
        }

        savedOrder.setTotalAmount(total);
        return foodOrderRepository.save(savedOrder);
    }

    public FoodOrder getOrderById(Long id) {
        return foodOrderRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Order not found"));
    }

    public List<FoodOrder> getOrdersByCustomerId(Long customerId) {
        return foodOrderRepository.findByCustomerId(customerId);
    }
}