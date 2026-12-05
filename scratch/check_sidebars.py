import os
import re

ROOT = r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp"
with open(os.path.join(ROOT, "lib", "i18n.tsx"), "r", encoding="utf-8") as f:
    i18n_src = f.read()

en_to_ta_block = i18n_src.split("export const EN_TO_TA")[1].split("};")[0]
keys = set(re.findall(r'"([^"]+)"\s*:', en_to_ta_block))
lower_keys = {k.lower() for k in keys}

def covered(s):
    s = s.strip()
    if s in keys or s.lower() in lower_keys:
        return True
    m = re.match(r"^\d{1,2}\.\s+(.+)$", s)
    if m and (m.group(1).strip() in keys or m.group(1).strip().lower() in lower_keys):
        return True
    return False

files = [os.path.join(ROOT, "components", "Sidebar.tsx")]
for r, _, fns in os.walk(os.path.join(ROOT, "app")):
    for fn in fns:
        if fn == "layout.tsx":
            files.append(os.path.join(r, fn))

missing = []
for fp in files:
    if not os.path.exists(fp):
        continue
    with open(fp, "r", encoding="utf-8") as f:
        src = f.read()
    # find label: "..." or name: "..." or title: "..."
    for m in re.finditer(r'(?:label|name|title)\s*:\s*"([^"]+)"', src):
        val = m.group(1).strip()
        if re.search(r"[A-Za-z]{2,}", val) and not covered(val):
            missing.append((os.path.relpath(fp, ROOT), val))

print(f"Checked {len(files)} Sidebar/Layout files. Missing nav labels: {len(missing)}")
for fp, val in missing:
    print(f"  {fp} -> {val}")
