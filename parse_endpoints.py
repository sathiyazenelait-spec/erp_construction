import os
import re
import json

controller_dir = r"C:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp-backend\src\main\java\com\buildcon\erp\controller"
controllers = [f for f in os.listdir(controller_dir) if f.endswith(".java")]

all_data = {}
total_endpoints = 0

for c in sorted(controllers):
    path = os.path.join(controller_dir, c)
    with open(path, "r", encoding="utf-8", errors="ignore") as f:
        content = f.read()

    base_match = re.search(r'@RequestMapping\(\s*"(.*?)"', content)
    base_path = base_match.group(1) if base_match else ""

    # Find all methods
    # e.g. @GetMapping("/approvals")
    # public ResponseEntity<?> getApprovals(...)
    pattern = re.compile(r'@(GetMapping|PostMapping|PutMapping|DeleteMapping|PatchMapping)\s*(?:\(\s*(?:value\s*=\s*)?"?(.*?)"?\s*\))?[\s\S]*?(?:public|private|protected)\s+[\w\<\>\[\],\s]+\s+(\w+)\s*\(([\s\S]*?)\)', re.MULTILINE)
    
    matches = pattern.findall(content)
    endpoints = []
    for verb, subpath, func_name, params in matches:
        # clean subpath
        clean_subpath = subpath.strip(' "()')
        if clean_subpath.startswith("value = "):
            clean_subpath = clean_subpath.replace("value = ", "").strip(' "()')
        
        full_path = (base_path.rstrip("/") + "/" + clean_subpath.lstrip("/")).rstrip("/")
        if not full_path:
            full_path = base_path or "/"
            
        clean_verb = verb.replace("Mapping", "").upper()
        endpoints.append({
            "verb": clean_verb,
            "path": full_path,
            "handler": func_name,
            "params": params.strip().replace("\n", " ")
        })
        total_endpoints += 1

    all_data[c] = {
        "base_path": base_path,
        "count": len(endpoints),
        "endpoints": endpoints
    }

print(f"Scanned {len(controllers)} controllers.")
print(f"Found {total_endpoints} mapped endpoints.")

with open(r"C:\Users\DELL\Documents\erp_construction_project\erp_construction_project\all_endpoints.json", "w", encoding="utf-8") as f:
    json.dump(all_data, f, indent=2)
print("Saved to all_endpoints.json")
