import os
import re
from collections import Counter, defaultdict

ROOT = r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp"
I18N_PATH = os.path.join(ROOT, "lib", "i18n.tsx")

with open(I18N_PATH, "r", encoding="utf-8") as f:
    i18n_src = f.read()

# Extract EN_TO_TA keys
en_to_ta_block = i18n_src.split("export const EN_TO_TA")[1].split("};")[0]
keys = set(re.findall(r'"([^"]+)"\s*:', en_to_ta_block))
lower_keys = {k.lower() for k in keys}

def is_covered(s: str) -> bool:
    s = s.strip()
    if not s or len(s) < 2:
        return True
    if not re.search(r"[A-Za-z]{2,}", s):
        return True
    if s in keys or s.lower() in lower_keys:
        return True
    # numbered prefix
    m = re.match(r"^\d{1,2}\.\s+(.+)$", s)
    if m and (m.group(1).strip() in keys or m.group(1).strip().lower() in lower_keys):
        return True
    # suffix punctuation
    m2 = re.match(r"^(.+?)\s*(?::|→|↗|🔍|\*)+$", s)
    if m2 and (m2.group(1).strip() in keys or m2.group(1).strip().lower() in lower_keys):
        return True
    # template regexes in translateToTamil
    templates = [
        r"^Good (Morning|Afternoon|Evening),\s*.+$",
        r"^Here's what's happening with .+ today\.?$",
        r"^Real-time MySQL snapshot of .+\(.+Tier\)$",
        r"^Org:\s*.+$",
        r"^Active Organization:\s*.+$",
        r"^\d+\s+(Active|Delayed|Planning|Sites|Sites Online|Workers|Units|Checks|passed|failures|pending|POs|MRs)$",
        r"^\d+\s+cranes under service$",
        r"^\d+%\s+active on-site$",
        r"^.+•\s*Live MySQL$",
        r"^\d+\s+Active Projects Deployed$",
        r"^\d+\s+Projects at 0% Schedule Lag$",
        r"^\d+\s+Projects Currently Lagging Target Milestone$",
        r"^\d+\s+Tradesmen Active Across Sites$",
        r"^\d+\s+Critical Path Slippages Identified$",
        r"^\d+\s*/\s*\d+\s+(Won|Leads)\s*\(\d+%\)$",
    ]
    for pat in templates:
        if re.match(pat, s, re.I):
            return True
    return False

def looks_like_code_or_style(s: str) -> bool:
    if any(ch in s for ch in ["{", "}", "=>", "className", "http://", "https://", "/api/", ".tsx", ".ts", "rgba(", "linear-gradient"]):
        return True
    if re.match(r"^[a-z0-9_-]+(\s+[a-z0-9_-]+)*$", s) and ("-" in s or "_" in s):
        return True
    if re.match(r"^(bg-|text-|border-|flex|grid|p-|px-|py-|m-|mt-|mb-|w-|h-|rounded|shadow|hover:|focus:|dark:)", s):
        return True
    if s in {"GET", "POST", "PUT", "DELETE", "PATCH", "JSON", "CSV", "PDF", "API", "SQL", "MySQL", "ERP", "JWT", "URL", "ID", "BOQ", "PO", "GRN", "RFQ", "NCR", "MEP", "RCC", "PPE", "LTI", "MTD", "YTD", "EBITDA", "ROI", "KPI", "GST", "TDS", "DLP", "OC", "RA", "QA/QC", "HSE", "EHS", "BIM", "CAD", "3D", "2D", "AI", "CEO", "MD", "HR", "PM", "QS"}:
        return True
    return False

all_files = []
for sub in ["app", "components"]:
    base = os.path.join(ROOT, sub)
    for r, _, files in os.walk(base):
        for fn in files:
            if fn.endswith(".tsx"):
                all_files.append(os.path.join(r, fn))

print(f"Total TSX files in app/ & components/: {len(all_files)}")
pages = [f for f in all_files if f.endswith("page.tsx")]
print(f"Total page.tsx routes: {len(pages)}")

missing_counter = Counter()
missing_by_file = defaultdict(set)

# Patterns for visible UI strings in TSX
jsx_text_re = re.compile(r">([A-Za-z0-9][^<>{}\n]{1,100})<")
attr_re = re.compile(r'(?:placeholder|title|label|subtitle|heading|badge|description)\s*[:=]\s*"([A-Za-z][^"\n]{1,100})"')

for fp in all_files:
    with open(fp, "r", encoding="utf-8", errors="ignore") as f:
        src = f.read()
    rel = os.path.relpath(fp, ROOT)
    for m in jsx_text_re.finditer(src):
        s = " ".join(m.group(1).split())
        if looks_like_code_or_style(s) or is_covered(s):
            continue
        missing_counter[s] += 1
        missing_by_file[rel].add(s)
    for m in attr_re.finditer(src):
        s = " ".join(m.group(1).split())
        if looks_like_code_or_style(s) or is_covered(s):
            continue
        missing_counter[s] += 1
        missing_by_file[rel].add(s)

print(f"Unique uncovered UI strings: {len(missing_counter)}")
print("\nTop 80 uncovered strings across all pages & components:")
for s, c in missing_counter.most_common(80):
    print(f"{c:3d} | {s}")
