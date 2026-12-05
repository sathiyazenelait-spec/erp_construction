import os
import re
from collections import Counter

ROOT = r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp"
I18N_PATH = os.path.join(ROOT, "lib", "i18n.tsx")

with open(I18N_PATH, "r", encoding="utf-8") as f:
    i18n_src = f.read()

en_to_ta_block = i18n_src.split("export const EN_TO_TA")[1].split("};")[0]
keys = set(re.findall(r'"([^"]+)"\s*:', en_to_ta_block))
lower_keys = {k.lower() for k in keys}

def is_covered(s: str) -> bool:
    s = s.strip()
    if not s or len(s) < 2 or not re.search(r"[A-Za-z]{2,}", s):
        return True
    if s in keys or s.lower() in lower_keys:
        return True
    m = re.match(r"^\d{1,2}\.\s+(.+)$", s)
    if m and (m.group(1).strip() in keys or m.group(1).strip().lower() in lower_keys):
        return True
    m2 = re.match(r"^(.+?)\s*(?::|→|↗|🔍|\*)+$", s)
    if m2 and (m2.group(1).strip() in keys or m2.group(1).strip().lower() in lower_keys):
        return True
    return False

def looks_like_code(s: str) -> bool:
    if any(ch in s for ch in ["{", "}", "=>", "className", "http://", "https://", "/api/", ".tsx", ".ts", "rgba(", "linear-gradient"]):
        return True
    if re.match(r"^(bg-|text-|border-|flex|grid|p-|px-|py-|m-|mt-|mb-|w-|h-|rounded|shadow|hover:|focus:|dark:)", s):
        return True
    return False

all_files = []
for sub in ["app", "components"]:
    base = os.path.join(ROOT, sub)
    for r, _, files in os.walk(base):
        for fn in files:
            if fn.endswith(".tsx"):
                all_files.append(os.path.join(r, fn))

c = Counter()
jsx_text_re = re.compile(r">([A-Za-z0-9][^<>{}\n]{1,90})<")
attr_re = re.compile(r'(?:placeholder|title|label|subtitle|heading|badge|description)\s*[:=]\s*"([A-Za-z][^"\n]{1,90})"')
# Also check nav/sidebar/tab array items: title: "..." or name: "..."
obj_re = re.compile(r'(?:name|title|label|tab|status|category)\s*:\s*"([A-Za-z][^"\n]{1,70})"')

for fp in all_files:
    with open(fp, "r", encoding="utf-8", errors="ignore") as f:
        src = f.read()
    for pat in (jsx_text_re, attr_re, obj_re):
        for m in pat.finditer(src):
            s = " ".join(m.group(1).split())
            if looks_like_code(s) or is_covered(s):
                continue
            c[s] += 1

print("Count >= 2 uncovered UI strings:")
for s, n in c.most_common(220):
    if n < 2:
        break
    print(f"{n:3d} | {s}")
