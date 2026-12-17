package com.buildcon.erp.controller;

import com.buildcon.erp.model.NotificationLog;
import com.buildcon.erp.model.Organization;
import com.buildcon.erp.model.PaymentTransaction;
import com.buildcon.erp.model.PlatformQrConfig;
import com.buildcon.erp.repository.NotificationLogRepository;
import com.buildcon.erp.repository.OrganizationRepository;
import com.buildcon.erp.repository.PaymentTransactionRepository;
import com.buildcon.erp.repository.PlatformQrConfigRepository;
import com.buildcon.erp.service.OrganizationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.*;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/payments")
public class PaymentTransactionController {

    @Autowired
    private PlatformQrConfigRepository qrConfigRepository;

    @Autowired
    private PaymentTransactionRepository paymentTransactionRepository;

    @Autowired
    private OrganizationRepository organizationRepository;

    @Autowired
    private OrganizationService organizationService;

    @Autowired
    private NotificationLogRepository notificationLogRepository;

    @GetMapping("/qr-config")
    public ResponseEntity<PlatformQrConfig> getQrConfig() {
        PlatformQrConfig config = qrConfigRepository.findAll().stream().findFirst().orElseGet(() -> {
            PlatformQrConfig def = new PlatformQrConfig();
            def.setUpiId("zenelait@upi");
            def.setPayeeName("Zenelait InfoTech");
            def.setQrImageUrl("");
            def.setInstructions("Scan the UPI QR code using PhonePe, Google Pay, or Paytm, complete the exact payment, and submit your UTR / Transaction ID along with the payment screenshot.");
            return def;
        });
        return ResponseEntity.ok(config);
    }

    @PutMapping("/qr-config")
    public ResponseEntity<?> updateQrConfig(@RequestBody Map<String, String> payload) {
        PlatformQrConfig config = qrConfigRepository.findAll().stream().findFirst().orElse(new PlatformQrConfig());
        if (payload.containsKey("upiId")) config.setUpiId(payload.get("upiId"));
        if (payload.containsKey("payeeName")) config.setPayeeName(payload.get("payeeName"));
        if (payload.containsKey("qrImageUrl")) config.setQrImageUrl(payload.get("qrImageUrl"));
        if (payload.containsKey("instructions")) config.setInstructions(payload.get("instructions"));
        if (payload.containsKey("updatedBy")) config.setUpdatedBy(payload.get("updatedBy"));
        config.setUpdatedAt(LocalDateTime.now());
        PlatformQrConfig saved = qrConfigRepository.save(config);
        return ResponseEntity.ok(saved);
    }

    @PostMapping("/submit")
    public ResponseEntity<?> submitPayment(@RequestBody Map<String, Object> payload) {
        try {
            Long orgId = payload.get("organizationId") != null ? Long.valueOf(payload.get("organizationId").toString()) : null;
            if (orgId == null) {
                return ResponseEntity.badRequest().body(Map.of("message", "Organization ID is required."));
            }

            String utrNumber = payload.get("utrNumber") != null ? payload.get("utrNumber").toString().trim() : "";
            if (utrNumber.length() < 6) {
                return ResponseEntity.badRequest().body(Map.of("message", "Valid UTR / Transaction ID (minimum 6 characters) is required."));
            }
            if (paymentTransactionRepository.existsByUtrNumberIgnoreCase(utrNumber)) {
                return ResponseEntity.badRequest().body(Map.of("message", "Duplicate UTR / Transaction ID! This UTR has already been submitted."));
            }

            String screenshotData = payload.get("screenshotData") != null ? payload.get("screenshotData").toString().trim() : "";
            if (screenshotData.isEmpty()) {
                return ResponseEntity.badRequest().body(Map.of("message", "Payment screenshot proof is required."));
            }

            String planTier = payload.get("planTier") != null ? payload.get("planTier").toString().trim() : "";
            if (planTier.isEmpty()) {
                return ResponseEntity.badRequest().body(Map.of("message", "Selected plan tier is required."));
            }

            String paymentMethod = payload.get("paymentMethod") != null ? payload.get("paymentMethod").toString().trim() : "Other UPI";
            String billingPeriod = payload.get("billingPeriod") != null ? payload.get("billingPeriod").toString().trim() : "1 Month (Monthly)";
            String amountLabel = payload.get("amountLabel") != null ? payload.get("amountLabel").toString().trim() : "";

            BigDecimal amount = BigDecimal.ZERO;
            if (payload.get("amount") != null) {
                try {
                    amount = new BigDecimal(payload.get("amount").toString().replaceAll("[^0-9.]", ""));
                } catch (Exception ignored) {}
            }
            if (amount.compareTo(BigDecimal.ZERO) <= 0 && !amountLabel.isEmpty()) {
                String digits = amountLabel.replaceAll("[^0-9.]", "");
                if (!digits.isEmpty()) {
                    try {
                        amount = new BigDecimal(digits);
                    } catch (Exception ignored) {}
                }
            }
            if (amount.compareTo(BigDecimal.ZERO) <= 0) {
                return ResponseEntity.badRequest().body(Map.of("message", "Valid payment amount greater than 0 is required."));
            }

            LocalDateTime paymentDate = LocalDateTime.now();
            if (payload.get("paymentDate") != null && !payload.get("paymentDate").toString().isBlank()) {
                String rawDate = payload.get("paymentDate").toString().trim();
                try {
                    if (rawDate.length() == 10) {
                        paymentDate = LocalDate.parse(rawDate).atStartOfDay();
                    } else {
                        paymentDate = LocalDateTime.parse(rawDate);
                    }
                } catch (Exception ignored) {}
            }

            Organization org = organizationRepository.findById(orgId).orElse(null);
            String orderId = payload.get("orderId") != null && !payload.get("orderId").toString().isBlank()
                    ? payload.get("orderId").toString().trim()
                    : "ORD-2026-" + String.format("%05d", (System.currentTimeMillis() % 90000) + 10000);

            PaymentTransaction tx = new PaymentTransaction();
            tx.setOrderId(orderId);
            tx.setOrganizationId(orgId);
            tx.setOrganizationName(org != null ? org.getName() : "Organization #" + orgId);
            if (payload.get("userId") != null) {
                try { tx.setUserId(Long.valueOf(payload.get("userId").toString())); } catch (Exception ignored) {}
            }
            tx.setUserName(payload.get("userName") != null ? payload.get("userName").toString() : "Organization User");
            tx.setUserRole(payload.get("userRole") != null ? payload.get("userRole").toString() : "chairman");
            tx.setPlanTier(planTier);
            tx.setBillingPeriod(billingPeriod);
            tx.setAmount(amount);
            tx.setAmountLabel(!amountLabel.isEmpty() ? amountLabel : "₹" + amount.toPlainString());
            tx.setPaymentMethod(paymentMethod);
            tx.setUtrNumber(utrNumber);
            tx.setScreenshotData(screenshotData);
            tx.setPaymentDate(paymentDate);
            tx.setPaymentStatus("PENDING_VERIFICATION");
            tx.setCreatedAt(LocalDateTime.now());

            PaymentTransaction saved = paymentTransactionRepository.save(tx);
            return ResponseEntity.ok(saved);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("message", "Payment submission failed: " + e.getMessage()));
        }
    }

    @GetMapping("/org/{orgId}")
    public ResponseEntity<List<PaymentTransaction>> getByOrganization(@PathVariable Long orgId) {
        return ResponseEntity.ok(paymentTransactionRepository.findByOrganizationIdOrderByCreatedAtDesc(orgId));
    }

    @GetMapping("/super-admin/all")
    public ResponseEntity<Map<String, Object>> getAllForSuperAdmin() {
        List<PaymentTransaction> all = paymentTransactionRepository.findAllByOrderByCreatedAtDesc();
        BigDecimal totalVerifiedRevenue = all.stream()
                .filter(t -> "VERIFIED".equalsIgnoreCase(t.getPaymentStatus()))
                .map(PaymentTransaction::getAmount)
                .filter(Objects::nonNull)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        long pendingCount = all.stream().filter(t -> "PENDING_VERIFICATION".equalsIgnoreCase(t.getPaymentStatus())).count();
        long verifiedCount = all.stream().filter(t -> "VERIFIED".equalsIgnoreCase(t.getPaymentStatus())).count();
        long rejectedCount = all.stream().filter(t -> "REJECTED".equalsIgnoreCase(t.getPaymentStatus())).count();

        Map<String, Object> res = new LinkedHashMap<>();
        res.put("transactions", all);
        res.put("totalVerifiedRevenue", totalVerifiedRevenue);
        res.put("pendingCount", pendingCount);
        res.put("verifiedCount", verifiedCount);
        res.put("rejectedCount", rejectedCount);
        res.put("totalTransactions", all.size());
        return ResponseEntity.ok(res);
    }

    @PutMapping("/super-admin/{id}/verify")
    public ResponseEntity<?> verifyPayment(@PathVariable Long id, @RequestBody Map<String, Object> payload) {
        Optional<PaymentTransaction> opt = paymentTransactionRepository.findById(id);
        if (opt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        PaymentTransaction tx = opt.get();

        String action = payload.get("action") != null ? payload.get("action").toString().trim().toUpperCase() : "";
        String statusOverride = payload.get("statusOverride") != null ? payload.get("statusOverride").toString().trim().toUpperCase() : "";
        String reason = payload.get("rejectionReason") != null ? payload.get("rejectionReason").toString().trim() : "";
        String verifiedByName = payload.get("verifiedByName") != null ? payload.get("verifiedByName").toString() : "Super Admin";
        Long verifiedBy = null;
        if (payload.get("verifiedBy") != null) {
            try { verifiedBy = Long.valueOf(payload.get("verifiedBy").toString()); } catch (Exception ignored) {}
        }

        if ("APPROVE".equals(action) || "VERIFIED".equals(statusOverride)) {
            if ("VERIFIED".equalsIgnoreCase(tx.getPaymentStatus())) {
                return ResponseEntity.badRequest().body(Map.of("message", "This payment has already been verified."));
            }
            tx.setPaymentStatus("VERIFIED");
            tx.setVerifiedBy(verifiedBy);
            tx.setVerifiedByName(verifiedByName);
            tx.setRejectionReason(null);
            tx.setVerifiedAt(LocalDateTime.now());
            PaymentTransaction saved = paymentTransactionRepository.save(tx);

            // Activate the upgraded subscription plan on the organization ONLY after verification
            organizationService.updateOrganizationSubscription(
                    tx.getOrganizationId(),
                    tx.getPlanTier(),
                    tx.getBillingPeriod(),
                    tx.getAmountLabel()
            );

            notificationLogRepository.save(new NotificationLog(
                    "IN_APP",
                    tx.getUserName() != null ? tx.getUserName() : "Organization",
                    "Chairman & Admin",
                    "PAYMENT_VERIFIED",
                    "Plan Upgrade Payment Verified (" + tx.getOrderId() + ")",
                    "Payment of " + tx.getAmountLabel() + " (UTR: " + tx.getUtrNumber() + ") has been verified by Super Admin. Your " + tx.getPlanTier() + " plan is now active!",
                    "DELIVERED",
                    "PAY-VER-" + tx.getId(),
                    LocalDateTime.now(),
                    "{\"orderId\":\"" + tx.getOrderId() + "\",\"status\":\"VERIFIED\"}",
                    tx.getOrganizationId()
            ));

            return ResponseEntity.ok(saved);
        }

        if ("REJECT".equals(action) || "REJECTED".equals(statusOverride)) {
            String finalReason = !reason.isEmpty() ? reason : "Payment verification failed: UTR or screenshot did not match bank records.";
            tx.setPaymentStatus("REJECTED");
            tx.setVerifiedBy(verifiedBy);
            tx.setVerifiedByName(verifiedByName);
            tx.setRejectionReason(finalReason);
            tx.setVerifiedAt(LocalDateTime.now());
            PaymentTransaction saved = paymentTransactionRepository.save(tx);

            notificationLogRepository.save(new NotificationLog(
                    "IN_APP",
                    tx.getUserName() != null ? tx.getUserName() : "Organization",
                    "Chairman & Admin",
                    "PAYMENT_REJECTED",
                    "Plan Upgrade Payment Rejected (" + tx.getOrderId() + ")",
                    "Payment of " + tx.getAmountLabel() + " (UTR: " + tx.getUtrNumber() + ") was rejected. Reason: " + finalReason + ". Plan upgrade was not applied; please resubmit.",
                    "DELIVERED",
                    "PAY-REJ-" + tx.getId(),
                    LocalDateTime.now(),
                    "{\"orderId\":\"" + tx.getOrderId() + "\",\"status\":\"REJECTED\"}",
                    tx.getOrganizationId()
            ));

            return ResponseEntity.ok(saved);
        }

        if (!statusOverride.isEmpty()) {
            tx.setPaymentStatus(statusOverride);
            tx.setVerifiedBy(verifiedBy);
            tx.setVerifiedByName(verifiedByName);
            if (!reason.isEmpty()) tx.setRejectionReason(reason);
            tx.setVerifiedAt(LocalDateTime.now());
            return ResponseEntity.ok(paymentTransactionRepository.save(tx));
        }

        return ResponseEntity.badRequest().body(Map.of("message", "Invalid verification action."));
    }
}
