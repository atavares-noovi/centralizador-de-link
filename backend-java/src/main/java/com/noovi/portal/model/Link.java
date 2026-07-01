package com.noovi.portal.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "links")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Link {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String iconType;
    private String title;
    private String description;
    private String category;
    private String link;

    public Link(String iconType, String title, String description, String category, String link) {
        this.iconType = iconType;
        this.title = title;
        this.description = description;
        this.category = category;
        this.link = link;
    }
}
