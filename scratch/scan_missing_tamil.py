import os, re
from collections import Counter

app_dir = r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\app"
i18n_path = r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\lib\i18n.tsx"

with open(i18n_path, "r", encoding="utf-8") as f:
    i18n_txt = f.read()

existing_keys = set(k.lower() for k in re.findall(r'"([^"]+)":\s*"[^"]+"', i18n_txt))

missing = Counter()

for root, dirs, files in os.walk(app_dir):
    for f in files:
        if f not in ("page.tsx", "layout.tsx"):
            continue
        p = os.path.join(root, f)
        with open(p, "r", encoding="utf-8", errors="ignore") as fp:
            code = fp.read()
        
        # 1. Sidebar labels in layout.tsx / page.tsx
        for m in re.findall(r'case\s+"([^"]+)":', code):
            if re.search(r'[A-Za-z]{3,}', m) and m.lower() not in existing_keys:
                missing[m] += 5
        for m in re.findall(r'(?:label|title):\s*["\']([^"\']{3,60})["\']', code):
            if re.search(r'[A-Za-z]{3,}', m) and m.lower() not in existing_keys:
                missing[m] += 5
        
        # 2. JSX text in headings/cards/buttons
        for t in re.findall(r'>([^<>{}\n]{3,70})<', code):
            c = re.sub(r'\s+', ' ', t).strip()
            if not c or not re.search(r'[A-Za-z]{3,}', c):
                continue
            if any(x in c for x in ["=>", "className", "http", "const ", "return ", "&&", "||", "==="]):
                continue
            c_clean = re.sub(r'^\d{1,2}\.\s+', '', c)
            c_clean = re.sub(r'\s*(?::|→|↗|🔍|\*)+$', '', c_clean).strip()
            if c_clean.lower() not in existing_keys and len(c_clean) >= 3:
                missing[c_clean] += 1

print(f"Total missing UI strings across all 24 roles: {len(missing)}")
for s, cnt in missing.most_common(120):
    print(f"{cnt:3d} | {s}")
