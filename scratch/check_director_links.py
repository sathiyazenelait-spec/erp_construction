import os, re

dirs = [
    r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\app\project-director",
    r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\app\construction-manager",
    r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\app\chairman",
    r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\app\md",
    r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\app\business-director"
]

for d in dirs:
    portal = os.path.basename(d)
    print(f"=== PORTAL: {portal} ===")
    for root, subdirs, files in os.walk(d):
        for f in files:
            if f.endswith(".tsx"):
                p = os.path.join(root, f)
                with open(p, "r", encoding="utf-8", errors="ignore") as fp:
                    code = fp.read()
                # look for nav items or links inside
                links = re.findall(r'<Link[^>]*href=[\'"]([^\'"]+)[\'"][^>]*>([\s\S]*?)</Link>', code)
                if links:
                    for h, inner in links:
                        c_text = re.sub(r'<[^>]+>', '', inner).strip()
                        if c_text and not h.startswith("/login"):
                            print(f"  [{f}] Link: '{c_text}' -> {h}")
