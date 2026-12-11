package com.example.orderservice.client;

import com.example.orderservice.dto.ProductInfo;
import com.example.orderservice.exception.DependencyErrorException;
import com.example.orderservice.exception.ResourceNotFoundException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientResponseException;

@Component
public class ProductClient {
    private final RestClient restClient;

    public ProductClient(RestClient.Builder builder, @Value("${product-service.url}") String baseUrl) {
        this.restClient = builder.baseUrl(baseUrl).build();
    }

    public ProductInfo getProduct(Long productId) {
        try {
            ProductInfo info = restClient.get()
                    .uri("/api/products/{id}", productId)
                    .retrieve()
                    .body(ProductInfo.class);
            if (info == null) {
                throw new DependencyErrorException("Product Service trả về dữ liệu rỗng");
            }
            return info;
        } catch (HttpClientErrorException.NotFound e) {
            // 404 từ Product Service -> 404 ở Order Service
            throw new ResourceNotFoundException("Sản phẩm", productId);
        } catch (RestClientResponseException e) {
            // Các lỗi HTTP khác (400, 500...) -> 502 Bad Gateway
            throw new DependencyErrorException(
                    "Product Service trả về lỗi không mong đợi (HTTP " + e.getStatusCode().value() + ")");
        }
        // ResourceAccessException (không kết nối được) được GlobalExceptionHandler xử lý -> 503
    }
}
