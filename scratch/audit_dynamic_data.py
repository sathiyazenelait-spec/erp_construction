import os
import re

frontend_app = r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\app"
backend_ctrl = r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp-backend\src\main\java\com\buildcon\erp\controller"

print("=== FRONTEND AUDIT (app/**/page.tsx) ===")
results = []

for root, dirs, files in os.walk(frontend_app):
    for f in files:
        if f == "page.tsx":
            p = os.path.join(root, f)
            rel = os.path.relpath(root, frontend_app)
            if rel in [".", "login", "signup", "drawings", "drawing", "audit-logs", "compliance"]:
                continue
            with open(p, "r", encoding="utf-8", errors="ignore") as fp:
                txt = fp.read()
            
            has_fetch = "fetch(" in txt or "axios" in txt
            has_org_id = "orgId" in txt or "organizationId" in txt
            has_proj_filter = "projectId" in txt or "selectedProject" in txt or "projects" in txt
            
            # Look for hardcoded mock arrays or fallback defaults
            mock_matches = re.findall(r'(?:const|let)\s+(mock\w*|dummy\w*|static\w*|fallback\w*|INITIAL_\w*|DEFAULT_\w*|sample\w*)\s*=', txt, re.IGNORECASE)
            # Look for hardcoded rupee / crore numbers in useState or initial data
            hardcoded_states = re.findall(r'useState(?:<[^>]+>)?\s*\(\s*(\[[\s\S]{30,300}?\]|"₹[^"]+"|\d{2,})\s*\)', txt)
            
            # Check fetch URLs
            urls = re.findall(r'fetch\([`\'"]([^`\'"]+)[`\'"]', txt)
            
            results.append({
                "path": rel,
                "lines": len(txt.splitlines()),
                "has_fetch": has_fetch,
                "has_org_id": has_org_id,
                "has_proj_filter": has_proj_filter,
                "mock_vars": mock_matches,
                "hardcoded_states_count": len(hardcoded_states),
                "urls": urls[:5]
            })

for r in sorted(results, key=lambda x: x["path"]):
    status = "DYNAMIC" if r["has_fetch"] and r["has_org_id"] else ("PARTIAL" if r["has_fetch"] else "STATIC/NO-FETCH")
    mock_info = f" | MOCK_VARS={r['mock_vars']}" if r["mock_vars"] else ""
    hc_info = f" | HARDCODED_STATES={r['hardcoded_states_count']}" if r["hardcoded_states_count"] > 0 else ""
    print(f"[{status:<15}] {r['path']:<45} org:{r['has_org_id']} proj:{r['has_proj_filter']} fetches:{len(r['urls'])}{mock_info}{hc_info}")

print("\n=== BACKEND CONTROLLERS AUDIT ===")
for f in sorted(os.listdir(backend_ctrl)):
    if f.endswith(".java"):
        p = os.path.join(backend_ctrl, f)
        with open(p, "r", encoding="utf-8", errors="ignore") as fp:
            txt = fp.read()
        repos = re.findall(r'private\s+\w*Repository\s+\w+;', txt)
        maps_put = "Map.of" in txt or "HashMap" in txt
        hardcoded_strs = len(re.findall(r'\"₹[^\"]+\"', txt))
        print(f"{f:<42} repos:{len(repos):2d} | hardcoded_₹_strings:{hardcoded_strs}")
