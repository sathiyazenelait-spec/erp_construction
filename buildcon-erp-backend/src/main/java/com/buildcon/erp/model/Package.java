package com.buildcon.erp.model;

import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "packages")
public class Package {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    private String badge;

    private String price;

    @Column(length = 1000)
    private String description;

    private String themeColor;

    private Boolean isCustomizable = false;

    private String planGroup;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "package_variations", joinColumns = @JoinColumn(name = "package_id"))
    @Column(name = "variation")
    private List<String> planVariations = new ArrayList<>();

    @Column(length = 4000)
    private String variationPricesJson;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "package_features", joinColumns = @JoinColumn(name = "package_id"))
    @Column(name = "feature")
    private List<String> features = new ArrayList<>();

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "package_roles", joinColumns = @JoinColumn(name = "package_id"))
    @Column(name = "role_name")
    private List<String> allowedRoles = new ArrayList<>();

    public Package() {
    }

    public Package(String name, String badge, String price, String description, String themeColor, List<String> features) {
        this.name = name;
        this.badge = badge;
        this.price = price;
        this.description = description;
        this.themeColor = themeColor;
        this.features = features;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getBadge() {
        return badge;
    }

    public void setBadge(String badge) {
        this.badge = badge;
    }

    public String getPrice() {
        return price;
    }

    public void setPrice(String price) {
        this.price = price;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getThemeColor() {
        return themeColor;
    }

    public void setThemeColor(String themeColor) {
        this.themeColor = themeColor;
    }

    public List<String> getFeatures() {
        return features;
    }

    public void setFeatures(List<String> features) {
        this.features = features;
    }

    public Boolean getIsCustomizable() {
        return isCustomizable;
    }

    public void setIsCustomizable(Boolean isCustomizable) {
        this.isCustomizable = isCustomizable;
    }

    public List<String> getAllowedRoles() {
        return allowedRoles;
    }

    public void setAllowedRoles(List<String> allowedRoles) {
        this.allowedRoles = allowedRoles;
    }

    public String getPlanGroup() {
        return planGroup;
    }

    public void setPlanGroup(String planGroup) {
        this.planGroup = planGroup;
    }

    public List<String> getPlanVariations() {
        return planVariations;
    }

    public void setPlanVariations(List<String> planVariations) {
        this.planVariations = planVariations;
    }

    public String getVariationPricesJson() {
        return variationPricesJson;
    }

    public void setVariationPricesJson(String variationPricesJson) {
        this.variationPricesJson = variationPricesJson;
    }
}
