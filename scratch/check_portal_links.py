import os, re

files_to_check = [
    r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\app\chairman\page.tsx",
    r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\app\project-director\page.tsx",
    r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\app\business-director\page.tsx",
    r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\app\marketing-manager\page.tsx",
    r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\app\hr-manager\page.tsx",
    r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\app\super-admin\page.tsx",
    r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\app\construction-manager\page.tsx"
]

for p in files_to_check:
    if os.path.exists(p):
        with open(p, "r", encoding="utf-8", errors="ignore") as f:
            txt = f.read()
        links = re.findall(r'href=[\'"](/[^\'"]+)[\'"]', txt)
        sub_routes = set(links)
        print("=== FILE:", os.path.basename(os.path.dirname(p)), "===")
        for r in sorted(sub_routes):
            if not r.startswith("/login") and not r.startswith("/_"):
                print("  Link:", r)
