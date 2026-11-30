import os, re

app_dir = r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\app"

portals = [
    "chairman",
    "project-director",
    "business-director",
    "project-manager",
    "construction-manager",
    "site-management",
    "senior-site-engineer",
    "qa-qc-engineer",
    "quantity-surveyor",
    "procurement-manager",
    "store-manager",
    "subcontractor",
    "finance-accounts",
    "workforce-manager",
    "hr-manager",
    "sales-executive",
    "marketing-manager",
    "digital-marketing-tl",
    "digital-marketing-executive",
    "client-portal",
    "vendor-portal",
    "super-admin"
]

all_navs = {}

for p in portals:
    p_path = os.path.join(app_dir, p)
    all_navs[p] = []
    
    # Check page.tsx in portal dir
    main_page = os.path.join(p_path, "page.tsx")
    if os.path.exists(main_page):
        with open(main_page, "r", encoding="utf-8", errors="ignore") as f:
            c = f.read()
            # find items
            m = re.findall(r'(?:sidebarItems|navItems|menuItems|tabs|navigation)\s*=\s*\[([\s\S]*?)\];', c)
            if m:
                labels = re.findall(r'(?:label|name|title):\s*[\'"]([^\'"]+)[\'"]', m[0])
                all_navs[p].extend(labels)
            else:
                # check activeTab checks
                tabs = re.findall(r'activeTab\s*===\s*[\'"]([^\'"]+)[\'"]', c)
                all_navs[p].extend(tabs)
    
    # Also check subdirectories (e.g. chairman/approvals, chairman/safety, etc)
    if os.path.exists(p_path):
        for sub in os.listdir(p_path):
            sub_p = os.path.join(p_path, sub)
            if os.path.isdir(sub_p):
                sub_page = os.path.join(sub_p, "page.tsx")
                if os.path.exists(sub_page):
                    # sub-route is a feature page!
                    feature_name = sub.replace("-", " ").title()
                    all_navs[p].append(f"Route: /{p}/{sub} ({feature_name})")

for p, navs in all_navs.items():
    print(f"=== PORTAL: {p.upper()} ===")
    seen = set()
    for n in navs:
        if n not in seen:
            seen.add(n)
            print(f"  * {n}")
    print()
