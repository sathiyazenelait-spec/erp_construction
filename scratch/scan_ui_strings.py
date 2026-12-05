import os, re
from collections import Counter

root_dirs = [
    r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\app",
    r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\components"
]

texts = Counter()

for rd in root_dirs:
    for root, dirs, files in os.walk(rd):
        for f in files:
            if not f.endswith(".tsx"):
                continue
            p = os.path.join(root, f)
            with open(p, "r", encoding="utf-8", errors="ignore") as fp:
                code = fp.read()
            
            # Extract JSX text between > and <
            jsx_texts = re.findall(r'>([^<>{}\n]{2,80})<', code)
            for t in jsx_texts:
                clean = re.sub(r'\s+', ' ', t).strip()
                if clean and re.search(r'[A-Za-z]{2,}', clean) and not clean.startswith("//") and "=>" not in clean and "className" not in clean:
                    texts[clean] += 1
            
            # Extract placeholder="..."
            phs = re.findall(r'placeholder=["\']([^"\']{2,80})["\']', code)
            for ph in phs:
                texts[ph.strip()] += 1
            
            # Extract label: "..." or title: "..."
            lbls = re.findall(r'(?:label|title|name):\s*["\']([^"\']{2,60})["\']', code)
            for l in lbls:
                if re.search(r'[A-Za-z]{2,}', l):
                    texts[l.strip()] += 1

print(f"Total unique UI strings found: {len(texts)}")
for s, cnt in texts.most_common(250):
    print(f"{cnt:3d} | {s}")
