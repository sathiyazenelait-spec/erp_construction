package com.buildcon.erp.model;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "client_reviews")
public class ClientReview {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "organization_id", nullable = false)
    private Long organizationId;

    @Column(name = "project_id")
    private Long projectId;

    @Column(name = "project_name")
    private String projectName;

    @Column(name = "client_name", nullable = false)
    private String clientName;

    @Column(name = "overall_rating", nullable = false)
    private Double overallRating = 5.0;

    private Double workmanshipRating = 5.0;
    private Double speedRating = 5.0;
    private Double transparencyRating = 5.0;
    private Double safetyRating = 5.0;

    @Column(length = 1000)
    private String reviewText;

    private LocalDate reviewDate = LocalDate.now();

    public ClientReview() {
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getOrganizationId() { return organizationId; }
    public void setOrganizationId(Long organizationId) { this.organizationId = organizationId; }

    public Long getProjectId() { return projectId; }
    public void setProjectId(Long projectId) { this.projectId = projectId; }

    public String getProjectName() { return projectName; }
    public void setProjectName(String projectName) { this.projectName = projectName; }

    public String getClientName() { return clientName; }
    public void setClientName(String clientName) { this.clientName = clientName; }

    public Double getOverallRating() { return overallRating; }
    public void setOverallRating(Double overallRating) { this.overallRating = overallRating; }

    public Double getWorkmanshipRating() { return workmanshipRating; }
    public void setWorkmanshipRating(Double workmanshipRating) { this.workmanshipRating = workmanshipRating; }

    public Double getSpeedRating() { return speedRating; }
    public void setSpeedRating(Double speedRating) { this.speedRating = speedRating; }

    public Double getTransparencyRating() { return transparencyRating; }
    public void setTransparencyRating(Double transparencyRating) { this.transparencyRating = transparencyRating; }

    public Double getSafetyRating() { return safetyRating; }
    public void setSafetyRating(Double safetyRating) { this.safetyRating = safetyRating; }

    public String getReviewText() { return reviewText; }
    public void setReviewText(String reviewText) { this.reviewText = reviewText; }

    public LocalDate getReviewDate() { return reviewDate; }
    public void setReviewDate(LocalDate reviewDate) { this.reviewDate = reviewDate; }
}
