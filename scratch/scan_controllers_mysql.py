import os, re

ctrl_dir = r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp-backend\src\main\java\com\buildcon\erp\controller"

print(f"{'CONTROLLER':<42} {'REPOS':<6} {'IN_MEM_MAP':<11} {'PROJ_FILTER':<12} {'ORG_FILTER'}")
print("-" * 95)

for f in sorted(os.listdir(ctrl_dir)):
    if not f.endswith(".java"):
        continue
    p = os.path.join(ctrl_dir, f)
    with open(p, "r", encoding="utf-8", errors="ignore") as fp:
        txt = fp.read()
    
    repos = re.findall(r'Repository\s+\w+\s*;', txt)
    in_mem = "ConcurrentHashMap" in txt or "static final Map" in txt or "static final List" in txt
    proj_filter = "projectId" in txt or "projectName" in txt or "ProjectRepository" in txt
    org_filter = "organizationId" in txt or "orgId" in txt
    
    print(f"{f:<42} {len(repos):<6} {str(in_mem):<11} {str(proj_filter):<12} {str(org_filter)}")
