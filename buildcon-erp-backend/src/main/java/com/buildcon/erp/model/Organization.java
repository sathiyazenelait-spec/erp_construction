package com.buildcon.erp.model;

import jakarta.persistence.*;

@Entity
@Table(name = "organizations")
public class Organization {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String name;

    private String domain;

    private String email;

    private String phone;

    private String address;

    private String status = "Active";

    private String subscriptionTier = "Basic";

    @Column(name = "billing_period")
    private String billingPeriod;

    @Column(name = "billing_price")
    private String billingPrice;

    @Column(name = "subscription_expires_at")
    private java.time.LocalDate subscriptionExpiresAt;

    @Column(name = "org_username")
    private String orgUsername;

    @Column(name = "org_password")
    private String orgPassword;

    @Column(name = "logo_url", columnDefinition = "LONGTEXT")
    private String logoUrl;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "organization_custom_roles", joinColumns = @JoinColumn(name = "organization_id"))
    @Column(name = "role_name")
    private java.util.List<String> customRoles = new java.util.ArrayList<>();

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "organization_custom_features", joinColumns = @JoinColumn(name = "organization_id"))
    @Column(name = "feature_name")
    private java.util.List<String> customFeatures = new java.util.ArrayList<>();

    @Column(name = "created_at")
    private java.time.LocalDateTime createdAt = java.time.LocalDateTime.now();

    public Organization() {
    }

    public Organization(String name, String domain, String email, String phone, String address, String status, String subscriptionTier) {
        this.name = name;
        this.domain = domain;
        this.email = email;
        this.phone = phone;
        this.address = address;
        this.status = status;
        this.subscriptionTier = subscriptionTier;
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

    public String getDomain() {
        return domain;
    }

    public void setDomain(String domain) {
        this.domain = domain;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getSubscriptionTier() {
        return subscriptionTier;
    }

    public void setSubscriptionTier(String subscriptionTier) {
        this.subscriptionTier = subscriptionTier;
    }

    public String getBillingPeriod() {
        return billingPeriod;
    }

    public void setBillingPeriod(String billingPeriod) {
        this.billingPeriod = billingPeriod;
    }

    public String getBillingPrice() {
        return billingPrice;
    }

    public void setBillingPrice(String billingPrice) {
        this.billingPrice = billingPrice;
    }

    public java.time.LocalDate getSubscriptionExpiresAt() {
        return subscriptionExpiresAt;
    }

    public void setSubscriptionExpiresAt(java.time.LocalDate subscriptionExpiresAt) {
        this.subscriptionExpiresAt = subscriptionExpiresAt;
    }

    public String getOrgUsername() {
        return orgUsername;
    }

    public void setOrgUsername(String orgUsername) {
        this.orgUsername = orgUsername;
    }

    public String getOrgPassword() {
        return orgPassword;
    }

    public void setOrgPassword(String orgPassword) {
        this.orgPassword = orgPassword;
    }

    public String getLogoUrl() {
        return logoUrl;
    }

    public void setLogoUrl(String logoUrl) {
        this.logoUrl = logoUrl;
    }

    public java.time.LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(java.time.LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public java.util.List<String> getCustomRoles() {
        return customRoles;
    }

    public void setCustomRoles(java.util.List<String> customRoles) {
        this.customRoles = customRoles;
    }

    public java.util.List<String> getCustomFeatures() {
        return customFeatures;
    }

    public void setCustomFeatures(java.util.List<String> customFeatures) {
        this.customFeatures = customFeatures;
    }
}
