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
@Table(name = "credentials")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Credential {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    private String siteName;
    private String email;
    private String password;
    private String notes;
    private String category;
    private String url;

    public Credential(String siteName, String email, String password, String notes, String category, String url) {
        this.siteName = siteName;
        this.email = email;
        this.password = password;
        this.notes = notes;
        this.category = category;
        this.url = url;
    }
}
