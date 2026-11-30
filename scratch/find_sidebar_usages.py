import os, re

app_dir = r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\app"

for root, dirs, files in os.walk(app_dir):
    for f in files:
        if f.endswith(".tsx"):
            p = os.path.join(root, f)
            with open(p, "r", encoding="utf-8", errors="ignore") as fp:
                txt = fp.read()
            if "Sidebar" in txt and "items=" in txt:
                rel = os.path.relpath(p, app_dir)
                # find items={...}
                m = re.findall(r'items=\{([a-zA-Z0-9_]+)\}', txt)
                print(f"File: {rel} uses items={m}")
                if m:
                    # search for definition of m[0]
                    var_name = m[0]
                    def_match = re.search(r'(?:const|let|var)\s+' + var_name + r'\s*:\s*NavItem\[\]\s*=\s*\[([\s\S]*?)\];', txt)
                    if not def_match:
                        def_match = re.search(r'(?:const|let|var)\s+' + var_name + r'\s*=\s*\[([\s\S]*?)\];', txt)
                    if def_match:
                        labels = re.findall(r'label:\s*[\'"]([^\'"]+)[\'"]', def_match.group(1))
                        hrefs = re.findall(r'href:\s*[\'"]([^\'"]+)[\'"]', def_match.group(1))
                        for l, h in zip(labels, hrefs):
                            print(f"   - {l} -> {h}")
