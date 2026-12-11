package com.example.productservice.service;

import com.example.productservice.dto.ProductRequest;
import com.example.productservice.dto.ProductResponse;
import com.example.productservice.entity.Product;
import com.example.productservice.exception.ResourceNotFoundException;
import com.example.productservice.repository.ProductRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class ProductService {
    private final ProductRepository repository;
    private final CategoryService categoryService;
    private final BrandService brandService;

    public ProductService(ProductRepository repository, CategoryService categoryService, BrandService brandService) {
        this.repository = repository;
        this.categoryService = categoryService;
        this.brandService = brandService;
    }

    // GET /api/products hoặc GET /api/products?keyword=mouse
    @Transactional(readOnly = true)
    public List<ProductResponse> getAll(String keyword) {
        List<Product> products = (keyword == null || keyword.isBlank())
                ? repository.findAll()
                : repository.findByNameContainingIgnoreCase(keyword.trim());
        return products.stream().map(this::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public ProductResponse getResponseById(Long id) {
        return toResponse(getById(id));
    }

    // Trả về Entity, dùng nội bộ (ProductImageService)
    @Transactional(readOnly = true)
    public Product getById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Sản phẩm", id));
    }

    @Transactional
    public ProductResponse create(ProductRequest request) {
        Product product = new Product();
        apply(product, request);
        return toResponse(repository.save(product));
    }

    @Transactional
    public ProductResponse update(Long id, ProductRequest request) {
        Product product = getById(id);
        apply(product, request);
        return toResponse(repository.save(product));
    }

    @Transactional
    public void delete(Long id) {
        repository.delete(getById(id));
    }

    // Chuyển dữ liệu từ Request DTO sang Entity, kiểm tra category và brand tồn tại
    private void apply(Product product, ProductRequest request) {
        product.setName(request.name());
        product.setDescription(request.description());
        product.setPrice(request.price());
        product.setQuantity(request.quantity());
        product.setActive(request.active() == null ? true : request.active());
        product.setCategory(categoryService.findEntity(request.categoryId()));
        product.setBrand(brandService.findEntity(request.brandId()));
    }

    private ProductResponse toResponse(Product p) {
        return new ProductResponse(
                p.getId(),
                p.getName(),
                p.getDescription(),
                p.getPrice(),
                p.getQuantity(),
                p.getActive(),
                p.getCategory().getId(),
                p.getCategory().getName(),
                p.getBrand().getId(),
                p.getBrand().getName()
        );
    }
}
