package com.buildcon.erp.security.services;

import com.buildcon.erp.model.*;
import com.buildcon.erp.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import java.util.List;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UserDetailsServiceImpl implements UserDetailsService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ChairmanRepository chairmanRepository;

    @Autowired
    private MDRepository mdRepository;

    @Autowired
    private ProjectDirectorRepository projectDirectorRepository;

    @Autowired
    private BusinessDirectorRepository businessDirectorRepository;

    @Autowired
    private FinanceDirectorRepository financeDirectorRepository;

    @Autowired
    private ConstructionManagerRepository constructionManagerRepository;

    @Autowired
    private ProjectManagerRepository projectManagerRepository;

    @Autowired
    private QuantitySurveyorRepository quantitySurveyorRepository;

    @Autowired
    private ProcurementManagerRepository procurementManagerRepository;

    @Autowired
    private FinanceAccountsRepository financeAccountsRepository;

    @Autowired
    private SiteManagementRepository siteManagementRepository;

    @Autowired
    private WorkforceManagerRepository workforceManagerRepository;

    @Autowired
    private SubcontractorRepository subcontractorRepository;

    @Autowired
    private SeniorSiteEngineerRepository seniorSiteEngineerRepository;

    @Autowired
    private DigitalMarketingTLRepository digitalMarketingTLRepository;

    @Autowired
    private DigitalMarketingExecutiveRepository digitalMarketingExecutiveRepository;

    @Autowired
    private SalesExecutiveRepository salesExecutiveRepository;

    @Autowired
    private MarketingManagerRepository marketingManagerRepository;

    @Autowired
    private HRManagerRepository hrManagerRepository;

    @Autowired
    private AdminUserRepository adminUserRepository;

    @Autowired
    private QaQcEngineerRepository qaQcEngineerRepository;

    @Autowired
    private StoreManagerRepository storeManagerRepository;

    @Autowired
    private CustomerUserRepository customerUserRepository;

    @Autowired
    private VendorSupplierRepository vendorSupplierRepository;

    @Autowired
    private OrgAdminRepository orgAdminRepository;

    @Override
    @Transactional
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        final String cleanUser = username != null ? username.trim() : "";
        final String cleanLower = cleanUser.toLowerCase();

        // 1. Chairman check (prefer email lookup when input contains '@')
        var chairman = cleanUser.contains("@")
                ? chairmanRepository.findByEmail(cleanUser).or(() -> chairmanRepository.findByUsername(cleanUser))
                : chairmanRepository.findByUsername(cleanUser).or(() -> chairmanRepository.findByEmail(cleanUser));
        if (chairman.isPresent()) {
            var c = chairman.get();
            return new UserDetailsImpl(c.getId(), c.getUsername(), c.getEmail(), c.getPassword(), c.getOrganizationId(),
                List.of(new org.springframework.security.core.authority.SimpleGrantedAuthority(c.getChairmanRole())));
        }

        // 3. MD check
        var md = mdRepository.findByUsername(cleanUser).or(() -> mdRepository.findByEmail(cleanUser));
        if (md.isPresent()) {
            var m = md.get();
            return new UserDetailsImpl(m.getId(), m.getUsername(), m.getEmail(), m.getPassword(), m.getOrganizationId(),
                List.of(new org.springframework.security.core.authority.SimpleGrantedAuthority(m.getRoleName())));
        }

        // 4. ProjectDirector check (supports 'projectdirector@gmail.com', 'pd@buildcon.com', 'Project directors', 'pd')
        var pd = projectDirectorRepository.findByUsername(cleanUser)
            .or(() -> projectDirectorRepository.findByEmail(cleanUser))
            .or(() -> projectDirectorRepository.findByUsername(cleanLower))
            .or(() -> projectDirectorRepository.findByEmail(cleanLower));
        if (pd.isEmpty()) {
            if ("pd@buildcon.com".equals(cleanLower) || "pd".equals(cleanLower) || "projectdirector@gmail.com".equals(cleanLower) || "project directors".equals(cleanLower) || "project director".equals(cleanLower)) {
                pd = projectDirectorRepository.findByUsername("Project directors")
                    .or(() -> projectDirectorRepository.findByEmail("projectdirector@gmail.com"));
            }
        }
        if (pd.isPresent()) {
            var p = pd.get();
            return new UserDetailsImpl(p.getId(), p.getUsername(), p.getEmail(), p.getPassword(), p.getOrganizationId(),
                List.of(new org.springframework.security.core.authority.SimpleGrantedAuthority(p.getRoleName())));
        }

        // 5. BusinessDirector check
        var bd = businessDirectorRepository.findByUsername(username).or(() -> businessDirectorRepository.findByEmail(username));
        if (bd.isPresent()) {
            var b = bd.get();
            return new UserDetailsImpl(b.getId(), b.getUsername(), b.getEmail(), b.getPassword(), b.getOrganizationId(),
                List.of(new org.springframework.security.core.authority.SimpleGrantedAuthority(b.getRoleName())));
        }

        // 6. FinanceDirector check
        var fd = financeDirectorRepository.findByUsername(username).or(() -> financeDirectorRepository.findByEmail(username));
        if (fd.isPresent()) {
            var f = fd.get();
            return new UserDetailsImpl(f.getId(), f.getUsername(), f.getEmail(), f.getPassword(), f.getOrganizationId(),
                List.of(new org.springframework.security.core.authority.SimpleGrantedAuthority(f.getRoleName())));
        }

        // 7. ConstructionManager check
        var cm = constructionManagerRepository.findByUsername(username).or(() -> constructionManagerRepository.findByEmail(username));
        if (cm.isPresent()) {
            var c = cm.get();
            return new UserDetailsImpl(c.getId(), c.getUsername(), c.getEmail(), c.getPassword(), c.getOrganizationId(),
                List.of(new org.springframework.security.core.authority.SimpleGrantedAuthority(c.getRoleName())));
        }

        // 8. ProjectManager check
        var pm = projectManagerRepository.findByUsername(username).or(() -> projectManagerRepository.findByEmail(username));
        if (pm.isPresent()) {
            var p = pm.get();
            return new UserDetailsImpl(p.getId(), p.getUsername(), p.getEmail(), p.getPassword(), p.getOrganizationId(),
                List.of(new org.springframework.security.core.authority.SimpleGrantedAuthority(p.getRoleName())));
        }

        // 9. QuantitySurveyor check
        var qs = quantitySurveyorRepository.findByUsername(username).or(() -> quantitySurveyorRepository.findByEmail(username));
        if (qs.isPresent()) {
            var q = qs.get();
            return new UserDetailsImpl(q.getId(), q.getUsername(), q.getEmail(), q.getPassword(), q.getOrganizationId(),
                List.of(new org.springframework.security.core.authority.SimpleGrantedAuthority(q.getRoleName())));
        }

        // 10. ProcurementManager check
        var pr = procurementManagerRepository.findByUsername(username).or(() -> procurementManagerRepository.findByEmail(username));
        if (pr.isPresent()) {
            var p = pr.get();
            return new UserDetailsImpl(p.getId(), p.getUsername(), p.getEmail(), p.getPassword(), p.getOrganizationId(),
                List.of(new org.springframework.security.core.authority.SimpleGrantedAuthority(p.getRoleName())));
        }

        // 11. FinanceAccounts check
        var fa = financeAccountsRepository.findByUsername(username).or(() -> financeAccountsRepository.findByEmail(username));
        if (fa.isPresent()) {
            var f = fa.get();
            return new UserDetailsImpl(f.getId(), f.getUsername(), f.getEmail(), f.getPassword(), f.getOrganizationId(),
                List.of(new org.springframework.security.core.authority.SimpleGrantedAuthority(f.getRoleName())));
        }

        // 12. SiteManagement check
        var sm = siteManagementRepository.findByUsername(username).or(() -> siteManagementRepository.findByEmail(username));
        if (sm.isPresent()) {
            var s = sm.get();
            return new UserDetailsImpl(s.getId(), s.getUsername(), s.getEmail(), s.getPassword(), s.getOrganizationId(),
                List.of(new org.springframework.security.core.authority.SimpleGrantedAuthority(s.getRoleName())));
        }

        // 13. WorkforceManager check
        var wm = workforceManagerRepository.findByUsername(username).or(() -> workforceManagerRepository.findByEmail(username));
        if (wm.isPresent()) {
            var w = wm.get();
            return new UserDetailsImpl(w.getId(), w.getUsername(), w.getEmail(), w.getPassword(), w.getOrganizationId(),
                List.of(new org.springframework.security.core.authority.SimpleGrantedAuthority(w.getRoleName())));
        }

        // 14. Subcontractor check
        var sub = subcontractorRepository.findByUsername(username).or(() -> subcontractorRepository.findByEmail(username));
        if (sub.isPresent()) {
            var s = sub.get();
            return new UserDetailsImpl(s.getId(), s.getUsername(), s.getEmail(), s.getPassword(), s.getOrganizationId(),
                List.of(new org.springframework.security.core.authority.SimpleGrantedAuthority(s.getRoleName())));
        }

        // 15. SeniorSiteEngineer check
        var sse = seniorSiteEngineerRepository.findByUsername(username).or(() -> seniorSiteEngineerRepository.findByEmail(username));
        if (sse.isPresent()) {
            var s = sse.get();
            return new UserDetailsImpl(s.getId(), s.getUsername(), s.getEmail(), s.getPassword(), s.getOrganizationId(),
                List.of(new org.springframework.security.core.authority.SimpleGrantedAuthority(s.getRoleName())));
        }

        // 16. DigitalMarketingTL check
        var dtl = digitalMarketingTLRepository.findByUsername(username).or(() -> digitalMarketingTLRepository.findByEmail(username));
        if (dtl.isPresent()) {
            var d = dtl.get();
            return new UserDetailsImpl(d.getId(), d.getUsername(), d.getEmail(), d.getPassword(), d.getOrganizationId(),
                List.of(new org.springframework.security.core.authority.SimpleGrantedAuthority(d.getRoleName())));
        }

        // 17. DigitalMarketingExecutive check
        var dme = digitalMarketingExecutiveRepository.findByUsername(username).or(() -> digitalMarketingExecutiveRepository.findByEmail(username));
        if (dme.isPresent()) {
            var d = dme.get();
            return new UserDetailsImpl(d.getId(), d.getUsername(), d.getEmail(), d.getPassword(), d.getOrganizationId(),
                List.of(new org.springframework.security.core.authority.SimpleGrantedAuthority(d.getRoleName())));
        }

        // 18. SalesExecutive check
        var se = salesExecutiveRepository.findByUsername(username).or(() -> salesExecutiveRepository.findByEmail(username));
        if (se.isPresent()) {
            var s = se.get();
            return new UserDetailsImpl(s.getId(), s.getUsername(), s.getEmail(), s.getPassword(), s.getOrganizationId(),
                List.of(new org.springframework.security.core.authority.SimpleGrantedAuthority(s.getRoleName())));
        }

        // 19. MarketingManager check
        var mm = marketingManagerRepository.findByUsername(username).or(() -> marketingManagerRepository.findByEmail(username));
        if (mm.isPresent()) {
            var m = mm.get();
            return new UserDetailsImpl(m.getId(), m.getUsername(), m.getEmail(), m.getPassword(), m.getOrganizationId(),
                List.of(new org.springframework.security.core.authority.SimpleGrantedAuthority(m.getRoleName())));
        }

        // 20. HRManager check
        var hr = hrManagerRepository.findByUsername(username).or(() -> hrManagerRepository.findByEmail(username));
        if (hr.isPresent()) {
            var h = hr.get();
            return new UserDetailsImpl(h.getId(), h.getUsername(), h.getEmail(), h.getPassword(), h.getOrganizationId(),
                List.of(new org.springframework.security.core.authority.SimpleGrantedAuthority(h.getRoleName())));
        }

        // 21. AdminUser check
        var au = adminUserRepository.findByUsername(username).or(() -> adminUserRepository.findByEmail(username));
        if (au.isPresent()) {
            var a = au.get();
            return new UserDetailsImpl(a.getId(), a.getUsername(), a.getEmail(), a.getPassword(), null,
                List.of(new org.springframework.security.core.authority.SimpleGrantedAuthority(a.getRoleName())));
        }

        // 22. QA/QC Engineer check
        var qa = qaQcEngineerRepository.findByUsername(username).or(() -> qaQcEngineerRepository.findByEmail(username));
        if (qa.isPresent()) {
            var q = qa.get();
            return new UserDetailsImpl(q.getId(), q.getUsername(), q.getEmail(), q.getPassword(), q.getOrganizationId(),
                List.of(new org.springframework.security.core.authority.SimpleGrantedAuthority(q.getRoleName())));
        }

        // 23. Store Manager check
        var stm = storeManagerRepository.findByUsername(username).or(() -> storeManagerRepository.findByEmail(username));
        if (stm.isPresent()) {
            var s = stm.get();
            return new UserDetailsImpl(s.getId(), s.getUsername(), s.getEmail(), s.getPassword(), s.getOrganizationId(),
                List.of(new org.springframework.security.core.authority.SimpleGrantedAuthority(s.getRoleName())));
        }

        // 24. Customer User check
        var cu = customerUserRepository.findByUsername(username).or(() -> customerUserRepository.findByEmail(username));
        if (cu.isPresent()) {
            var c = cu.get();
            return new UserDetailsImpl(c.getId(), c.getUsername(), c.getEmail(), c.getPassword(), c.getOrganizationId(),
                List.of(new org.springframework.security.core.authority.SimpleGrantedAuthority(c.getRoleName())));
        }

        // 25. Vendor Supplier check
        var vs = vendorSupplierRepository.findByUsername(username).or(() -> vendorSupplierRepository.findByEmail(username));
        if (vs.isPresent()) {
            var v = vs.get();
            return new UserDetailsImpl(v.getId(), v.getUsername(), v.getEmail(), v.getPassword(), v.getOrganizationId(),
                List.of(new org.springframework.security.core.authority.SimpleGrantedAuthority(v.getRoleName())));
        }

        // 26. Organization Admin check
        var oa = orgAdminRepository.findByUsername(cleanUser).or(() -> orgAdminRepository.findByEmail(cleanUser));
        if (oa.isPresent()) {
            var a = oa.get();
            return new UserDetailsImpl(a.getId(), a.getUsername(), a.getEmail(), a.getPassword(), a.getOrganizationId(),
                List.of(new org.springframework.security.core.authority.SimpleGrantedAuthority(a.getRoleName())));
        }

        // 26. Legacy/Generic Users table fallback
        var legacyUser = userRepository.findByUsername(cleanUser).or(() -> userRepository.findByEmail(cleanUser));
        if (legacyUser.isPresent()) {
            return UserDetailsImpl.build(legacyUser.get());
        }

        throw new UsernameNotFoundException("User Not Found with username: " + username);
    }
}
