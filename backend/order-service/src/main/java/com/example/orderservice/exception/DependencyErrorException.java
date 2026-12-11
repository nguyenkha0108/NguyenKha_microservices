package com.example.orderservice.exception;

// Service phụ thuộc trả về lỗi không mong đợi (HTTP 502)
public class DependencyErrorException extends RuntimeException {
    public DependencyErrorException(String message) {
        super(message);
    }
}
