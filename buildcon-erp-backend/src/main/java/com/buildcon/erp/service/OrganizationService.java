package com.buildcon.erp.service;

import com.buildcon.erp.model.Organization;
import com.buildcon.erp.payload.request.OrgCreationRequest;
import java.util.List;

public interface OrganizationService {
    Organization createOrganization(OrgCreationRequest request);
    List<Organization> getAllOrganizations();
    Organization getOrganizationById(Long id);
    void deleteOrganization(Long id);
    Organization updateOrganizationStatus(Long id, String status);
    Organization updateOrganizationSubscription(Long id, String tier);
    Organization updateOrganizationSubscription(Long id, String tier, String billingPeriod, String billingPrice);
    Organization updateOrganizationLogo(Long id, String logoUrl);
    Organization updateOrganizationCustomization(Long id, String tier, List<String> customRoles, List<String> customFeatures);
    Organization updateOrganizationExpiry(Long id, java.time.LocalDate expiresAt);
}
