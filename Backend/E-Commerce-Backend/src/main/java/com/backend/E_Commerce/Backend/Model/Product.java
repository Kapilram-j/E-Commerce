package com.backend.E_Commerce.Backend.Model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@AllArgsConstructor
@NoArgsConstructor
@Data
public class Product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private String category;
    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String image;
    private int newPrice;
    private int oldPrice;
    @OneToOne(cascade = CascadeType.ALL)
    @JoinColumn(name="rating_id")
    private Ratings ratings;
    private boolean isPopular;
    private boolean isNewCollection;
    private String description;
    private String size;

}
