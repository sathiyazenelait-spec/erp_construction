import os, re

ctrl_dir = r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp-backend\src\main\java\com\buildcon\erp\controller"
app_dir = r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\app"

print("=== 1. CONTROLLERS WITH IN-MEMORY MAPS OR HARDCODED LISTS ===")
for f in sorted(os.listdir(ctrl_dir)):
    if not f.endswith(".java"): continue
    p = os.path.join(ctrl_dir, f)
    with open(p, "r", encoding="utf-8", errors="ignore") as fp:
        lines = fp.readlines()
    txt = "".join(lines)
    
    issues = []
    if "ConcurrentHashMap" in txt:
        issues.append("Uses ConcurrentHashMap (in-memory, resets on restart!)")
    # check endpoints returning Map.of / List.of without repo calls nearby
    map_of_count = txt.count("Map.of(")
    if map_of_count > 5:
        issues.append(f"Has {map_of_count} Map.of(...) literals")
    
    if issues:
        print(f"  * {f}: " + "; ".join(issues))

print("\n=== 2. FRONTEND PAGES WITH NO FETCH OR HARDCODED FALLBACKS ===")
for root, dirs, files in os.walk(app_dir):
    for f in files:
        if f != "page.tsx": continue
        p = os.path.join(root, f)
        rel = os.path.relpath(root, app_dir)
        if rel in [".", "login", "signup", "drawings", "drawing", "audit-logs", "compliance", "meetings", "notifications"]:
            continue
        with open(p, "r", encoding="utf-8", errors="ignore") as fp:
            txt = fp.read()
        
        has_fetch = "fetch(" in txt
        mocks = re.findall(r'(?:const|let)\s+(mock\w*|dummy\w*|static\w*|fallback\w*|FALLBACK_\w*|DEFAULT_\w*|initial[A-Z]\w*)\s*=', txt)
        if not has_fetch or mocks:
            print(f"  * {rel:<45} fetch={has_fetch} | static/fallback={mocks}")
