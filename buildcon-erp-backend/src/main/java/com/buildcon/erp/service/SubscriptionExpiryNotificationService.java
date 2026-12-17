package com.buildcon.erp.service;

import com.buildcon.erp.model.Chairman;
import com.buildcon.erp.model.NotificationLog;
import com.buildcon.erp.model.OrgAdmin;
import com.buildcon.erp.model.Organization;
import com.buildcon.erp.repository.ChairmanRepository;
import com.buildcon.erp.repository.NotificationLogRepository;
import com.buildcon.erp.repository.OrgAdminRepository;
import com.buildcon.erp.repository.OrganizationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoUnit;
import java.util.List;

@Service
public class SubscriptionExpiryNotificationService {

    public static final String TEMPLATE_PLAN_EXPIRY = "PLAN_EXPIRY_7_DAY_ALERT";
    private static final DateTimeFormatter DATE_FMT = DateTimeFormatter.ofPattern("dd MMM yyyy");

    @Autowired
    private OrganizationRepository organizationRepository;

    @Autowired
    private NotificationLogRepository notificationLogRepository;

    @Autowired
    private ChairmanRepository chairmanRepository;

    @Autowired
    private OrgAdminRepository orgAdminRepository;

    /**
     * Daily scheduled check at 08:00 AM for all organizations whose plan expires within 7 days.
     */
    @Scheduled(cron = "0 0 8 * * *")
    public void checkAllOrganizationsForExpiry() {
        List<Organization> orgs = organizationRepository.findAll();
        for (Organization org : orgs) {
            ensureExpiryNotificationsForOrg(org);
        }
    }

    public void ensureExpiryNotificationsForOrg(Long orgId) {
        if (orgId == null) return;
        organizationRepository.findById(orgId).ifPresent(this::ensureExpiryNotificationsForOrg);
    }

    public void ensureExpiryNotificationsForOrg(Organization org) {
        if (org == null || org.getSubscriptionExpiresAt() == null) return;

        LocalDate today = LocalDate.now();
        LocalDate expiresAt = org.getSubscriptionExpiresAt();
        long daysLeft = ChronoUnit.DAYS.between(today, expiresAt);

        // Trigger within 1 week (0 to 7 days remaining)
        if (daysLeft < 0 || daysLeft > 7) {
            return;
        }

        String formattedDate = expiresAt.format(DATE_FMT);
        String tierName = org.getSubscriptionTier() != null ? org.getSubscriptionTier() : "Active";
        String daysText = daysLeft == 0 ? "today" : (daysLeft == 1 ? "in 1 day" : "in " + daysLeft + " days");
        String expiryMarker = "\"expiresAt\":\"" + expiresAt + "\"";

        List<NotificationLog> existing = notificationLogRepository
                .findByOrganizationIdAndTemplateName(org.getId(), TEMPLATE_PLAN_EXPIRY);

        boolean chairmanAlreadyNotified = existing.stream()
                .anyMatch(n -> n.getMetadataJson() != null
                        && n.getMetadataJson().contains("\"targetRole\":\"CHAIRMAN\"")
                        && n.getMetadataJson().contains(expiryMarker));

        boolean adminAlreadyNotified = existing.stream()
                .anyMatch(n -> n.getMetadataJson() != null
                        && n.getMetadataJson().contains("\"targetRole\":\"ORG_ADMIN\"")
                        && n.getMetadataJson().contains(expiryMarker));

        if (!chairmanAlreadyNotified) {
            String chairmanRecipient = chairmanRepository.findByOrganizationId(org.getId()).stream()
                    .map(Chairman::getEmail)
                    .filter(e -> e != null && !e.isBlank())
                    .findFirst()
                    .orElse(org.getEmail() != null ? org.getEmail() : "chairman@org-" + org.getId());

            notificationLogRepository.save(new NotificationLog(
                    "IN_APP",
                    chairmanRecipient,
                    "Chairman",
                    TEMPLATE_PLAN_EXPIRY,
                    "Plan Expiring This Week (" + daysText + ")",
                    "Chairman Alert: " + org.getName() + "'s " + tierName + " Plan expires on " + formattedDate
                            + " (" + daysText + "). Please renew or upgrade your subscription to prevent portal interruption.",
                    "DELIVERED",
                    "EXP-CHM-" + org.getId() + "-" + System.currentTimeMillis(),
                    LocalDateTime.now(),
                    "{\"targetRole\":\"CHAIRMAN\"," + expiryMarker + ",\"daysLeft\":" + daysLeft + "}",
                    org.getId()
            ));
        }

        if (!adminAlreadyNotified) {
            String adminRecipient = orgAdminRepository.findByOrganizationId(org.getId()).stream()
                    .map(OrgAdmin::getEmail)
                    .filter(e -> e != null && !e.isBlank())
                    .findFirst()
                    .orElse("orgadmin@org-" + org.getId());

            notificationLogRepository.save(new NotificationLog(
                    "IN_APP",
                    adminRecipient,
                    "Admin",
                    TEMPLATE_PLAN_EXPIRY,
                    "Plan Expiring This Week (" + daysText + ")",
                    "Admin Alert: " + org.getName() + "'s " + tierName + " Plan expires on " + formattedDate
                            + " (" + daysText + "). Please coordinate renewal or upgrade via Admin Subscription Management.",
                    "DELIVERED",
                    "EXP-ADM-" + org.getId() + "-" + System.currentTimeMillis(),
                    LocalDateTime.now(),
                    "{\"targetRole\":\"ORG_ADMIN\"," + expiryMarker + ",\"daysLeft\":" + daysLeft + "}",
                    org.getId()
            ));
        }
    }
}
