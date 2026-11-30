import os, re

app_dir = r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp"

# Search for sidebar items, menu arrays, nav items
print("=== SEARCHING SIDEBAR / NAV ITEMS ACROSS CODEBASE ===")
results = {}

for root, dirs, files in os.walk(app_dir):
    for f in files:
        if f.endswith(".tsx") or f.endswith(".ts"):
            p = os.path.join(root, f)
            with open(p, "r", encoding="utf-8", errors="ignore") as fp:
                txt = fp.read()
            
            # Find definitions like navItems, sidebarItems, menuItems, navigation
            # e.g. const menuItems = [ ... ]
            matches = re.findall(r'(?:const|let|var)\s+(\w*(?:nav|sidebar|menu|tab|item|link)s?\w*)\s*=\s*(\[[\s\S]*?\]);', txt, re.IGNORECASE)
            for var_name, array_code in matches:
                if len(array_code) > 20 and len(array_code) < 3000:
                    labels = re.findall(r'(?:label|name|title):\s*[\'"]([^\'"]+)[\'"]', array_code)
                    hrefs = re.findall(r'(?:href|path|id):\s*[\'"]([^\'"]+)[\'"]', array_code)
                    if labels:
                        rel = os.path.relpath(p, app_dir)
                        if rel not in results:
                            results[rel] = []
                        results[rel].append((var_name, labels, hrefs))

for rel, items in sorted(results.items()):
    if any(k in rel.lower() for k in ['chairman', 'director', 'manager', 'admin', 'layout', 'nav', 'sidebar', 'portal', 'finance', 'engineer', 'surveyor', 'procurement', 'marketing', 'sales', 'hr']):
        print(f"FILE: {rel}")
        for var_name, labels, hrefs in items:
            print(f"   VAR: {var_name}")
            print(f"   LABELS: {labels}")
        print()
