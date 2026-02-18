package com.backend.E_Commerce.Backend.Service;

import com.backend.E_Commerce.Backend.Model.Product;
import com.backend.E_Commerce.Backend.Repositoty.ProductRepo;
import org.jspecify.annotations.Nullable;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ProductService {
    @Autowired
    ProductRepo productRepo;

    public List<Product> getProduct() {
        return productRepo.findAll();
    }

    public Product createProduct(Product product){

        return productRepo.save(product);
    }

    public String  deleteProduct(Long id) {
        productRepo.deleteById(id);
        return  "Producted deleted successfully";

    }

    public Product updateProduct(Product product, Long id) {
        Product existingProduct=productRepo.findById(id).orElseThrow(()->new RuntimeException("there is no product found in the given id "+id));
        product.setId(existingProduct.getId());
        return productRepo.save(product);
    }

    public Product getProductById(Long id) {
        return productRepo.findById(id).orElseThrow(()->new RuntimeException("Product Not Found For This"+id));
    }
}
