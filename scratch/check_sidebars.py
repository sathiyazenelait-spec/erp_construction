import os
import re

app_dir = r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\app"
role_dirs = [d for d in os.listdir(app_dir) if os.path.isdir(os.path.join(app_dir, d))]

for r in sorted(role_dirs):
    p = os.path.join(app_dir, r, 'page.tsx')
    if os.path.exists(p):
        with open(p, 'r', encoding='utf-8') as f:
            content = f.read()
        
        match = re.search(r'items=\{\[\s*([\s\S]*?)\s*\]\}', content)
        if match:
            labels = re.findall(r'label:\s*["\']([^"\']+)["\']', match.group(1))
            print(f"ROLE [{r}] -> SIDEBAR: {labels}")
        else:
            # check if there's any activeTab or tab state
            tabs = re.findall(r'activeTab === ["\']([^"\']+)["\']', content)
            navs = re.findall(r'<Sidebar[^>]*brand=["\']([^"\']+)["\']', content)
            link_texts = re.findall(r'<Link[^>]*>([^<]+)</Link>', content)
            print(f"ROLE [{r}] -> TABS: {list(set(tabs))} | LINKS: {link_texts[:5]}")
