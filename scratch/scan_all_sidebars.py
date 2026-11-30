import os
import re

app_dir = r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\app"

for root, dirs, files in os.walk(app_dir):
    for f in files:
        if f == "page.tsx":
            rel = os.path.relpath(root, app_dir)
            path = os.path.join(root, f)
            with open(path, "r", encoding="utf-8", errors="ignore") as fp:
                code = fp.read()
            
            # find nav items / tabs
            # look for { id: '...', label: '...' }
            m1 = re.findall(r'id:\s*[\'"]([^\'"]+)[\'"],\s*label:\s*[\'"]([^\'"]+)[\'"]', code)
            m2 = re.findall(r'label:\s*[\'"]([^\'"]+)[\'"],\s*id:\s*[\'"]([^\'"]+)[\'"]', code)
            
            # Also search for array definitions like tabs = [...]
            # or sub-tabs, activeTab === '...'
            active_tabs = re.findall(r'activeTab\s*===\s*[\'"]([^\'"]+)[\'"]', code)
            
            # Combine
            found = []
            if m1:
                found.extend(m1)
            if m2:
                found.extend([(b, a) for a, b in m2])
            
            unique_found = []
            seen = set()
            for item in found:
                if item[0] not in seen:
                    seen.add(item[0])
                    unique_found.append(item)
            
            extra_active = [t for t in set(active_tabs) if t not in seen]
            
            print(f"ROLE/PATH: {rel}")
            if unique_found:
                for fid, flabel in unique_found:
                    print(f"   [TAB] id: '{fid}', label: '{flabel}'")
            if extra_active:
                for t in extra_active:
                    print(f"   [ACTIVE_TAB_EXTRA] id: '{t}'")
            if not unique_found and not extra_active:
                # check if there are buttons or subnav
                btns = re.findall(r'<button[^>]*>([^<]+)</button>', code)
                clean_btns = [b.strip() for b in btns if len(b.strip()) > 3 and len(b.strip()) < 30]
                if clean_btns:
                    print(f"   [BUTTONS]: {clean_btns[:8]}")
            print()
