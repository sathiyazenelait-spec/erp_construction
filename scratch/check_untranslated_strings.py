import os, re

i18n_path = r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\lib\i18n.tsx"
with open(i18n_path, "r", encoding="utf-8") as f:
    i18n_txt = f.read()

keys = set(k.lower() for k in re.findall(r'"([^"]+)":\s*"[^"]+"', i18n_txt))

pages = [
    r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\app\chairman\page.tsx",
    r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\app\project-manager\page.tsx",
    r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\app\login\chairman\page.tsx",
    r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\app\login\director\page.tsx",
    r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\app\login\manager\page.tsx",
    r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\app\login\super-admin\page.tsx",
]

unmatched = set()
for p in pages:
    with open(p, "r", encoding="utf-8") as f:
        code = f.read()
    jsx = re.findall(r'>([^<>{}\n]{3,65})<', code)
    for t in jsx:
        c = re.sub(r'\s+', ' ', t).strip()
        if not c or not re.search(r'[A-Za-z]{3,}', c):
            continue
        if "=>" in c or "className" in c or "@" in c or "http" in c or c.startswith("•"):
            continue
        c_clean = re.sub(r'^\d{1,2}\.\s+', '', c)
        c_clean = re.sub(r'\s*(?::|→|↗|🔍|\*)+$', '', c_clean).strip()
        if c_clean.lower() not in keys:
            # check if any phrase key matches
            if not any(k in c_clean.lower() for k in keys if len(k) >= 6):
                unmatched.add(c)

print(f"Unmatched UI strings in key portals ({len(unmatched)}):")
for u in sorted(unmatched)[:60]:
    print(" -", u)
