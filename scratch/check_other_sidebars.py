import os, re

files = [
    r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\app\chairman\page.tsx",
    r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\app\project-director\page.tsx",
    r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\app\construction-manager\page.tsx",
    r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\app\hr-manager\page.tsx",
    r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\app\marketing-manager\page.tsx",
    r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\app\super-admin\page.tsx",
    r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\app\business-director\page.tsx",
    r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\app\finance-director\page.tsx"
]

for f in files:
    if os.path.exists(f):
        name = os.path.basename(os.path.dirname(f))
        with open(f, 'r', encoding='utf-8') as fl:
            txt = fl.read()
        
        # search for sidebar or nav links
        links = re.findall(r'<button[^>]*>([\s\S]*?)</button>', txt)
        # extract short text from button
        clean_btns = [re.sub(r'<[^>]+>', '', b).strip() for b in links if len(re.sub(r'<[^>]+>', '', b).strip()) > 2]
        tabs = re.findall(r'activeTab === ["\']([^"\']+)["\']', txt)
        subdomains = re.findall(r'setActiveTab\(["\']([^"\']+)["\']\)', txt)
        nav_items = re.findall(r'\{\s*id:\s*["\']([^"\']+)["\'],\s*label:\s*["\']([^"\']+)["\']', txt)
        nav_items2 = re.findall(r'label:\s*["\']([^"\']+)["\']', txt)
        print(f"=== {name} ===")
        if nav_items:
            print("NAV ITEMS:", nav_items)
        if subdomains:
            print("SET ACTIVE TABS:", list(dict.fromkeys(subdomains)))
        if tabs:
            print("TABS CHECKED:", list(dict.fromkeys(tabs)))
        # check headings or sections
        headings = re.findall(r'<h[1-3][^>]*>([\s\S]*?)</h[1-3]>', txt)
        clean_headings = [re.sub(r'<[^>]+>', '', h).strip() for h in headings if len(re.sub(r'<[^>]+>', '', h).strip()) > 2]
        print("HEADINGS:", clean_headings[:8])
