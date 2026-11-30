import os, re

layouts = [
    r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\app\chairman\layout.tsx",
    r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\app\md\layout.tsx",
    r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\app\construction-manager\layout.tsx",
    r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\app\business-director\layout.tsx",
    r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\app\finance-director\layout.tsx"
]

for lp in layouts:
    if os.path.exists(lp):
        role = os.path.basename(os.path.dirname(lp))
        print(f"=== LAYOUT FOR {role.upper()} ===")
        with open(lp, "r", encoding="utf-8", errors="ignore") as f:
            code = f.read()
        
        # Check for sidebarList, default list, getSidebarHref, getSidebarIcon
        list_match = re.search(r'sidebarList\s*=\s*[\s\S]*?:\s*\[([\s\S]*?)\];', code)
        if list_match:
            items = re.findall(r'[\'"]([^\'"]+)[\'"]', list_match.group(1))
            print("  Items from fallback list:", items)
        
        case_matches = re.findall(r'case\s+[\'"]([^\'"]+)[\'"]:\s*return\s+[\'"]([^\'"]+)[\'"]', code)
        if case_matches:
            print("  Href mappings:")
            for m, h in case_matches:
                print(f"    * {m} -> {h}")
        print()
