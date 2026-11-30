import os, re

p = r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\app\chairman"
for root, dirs, files in os.walk(p):
    for f in files:
        if f.endswith(".tsx"):
            full = os.path.join(root, f)
            with open(full, "r", encoding="utf-8", errors="ignore") as fp:
                txt = fp.read()
            # check for nav, menu, sidebar, links
            found = re.findall(r'(?:sidebar|menu|nav|items)[\w]*\s*=\s*\[([\s\S]*?)\];', txt, re.IGNORECASE)
            tabs = re.findall(r'activeTab\s*===\s*[\'"]([^\'"]+)[\'"]', txt)
            if found:
                print(f"Found in {f}: {len(found)}")
                for fitem in found:
                    labels = re.findall(r'label:\s*[\'"]([^\'"]+)[\'"]', fitem)
                    if labels:
                        print("  Labels:", labels)
            if tabs:
                print(f"Tabs in {f}: {set(tabs)}")
