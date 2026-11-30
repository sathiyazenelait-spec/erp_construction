import os
import re
import json

app_dir = r"C:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\app"
components_dir = r"C:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\components"

pages_data = {}

for root, dirs, files in os.walk(app_dir):
    for f in files:
        if f in ["page.tsx", "page.jsx", "route.ts"]:
            rel_path = os.path.relpath(root, app_dir).replace("\\", "/")
            full_path = os.path.join(root, f)
            with open(full_path, "r", encoding="utf-8", errors="ignore") as file:
                content = file.read()
            
            # Find buttons
            buttons = re.findall(r'<button[\s\S]*?>([\s\S]*?)<\/button>', content)
            cleaned_buttons = []
            for b in buttons:
                # clean tags and whitespace
                txt = re.sub(r'<[^>]+>', ' ', b).strip()
                txt = re.sub(r'\{[^}]+\}', '', txt).strip()
                txt = " ".join(txt.split())
                if txt and len(txt) < 80 and not txt.startswith("/*"):
                    cleaned_buttons.append(txt)
            
            # Deduplicate
            cleaned_buttons = list(dict.fromkeys(cleaned_buttons))

            # Find modals or state toggles
            modals = re.findall(r'(?:setShow|show|open|is)([A-Z]\w+Modal|[A-Z]\w+Dialog)', content)
            modals = list(dict.fromkeys(modals))

            # Find tabs
            tabs = re.findall(r'active(?:Tab|View|Section)\s*===?\s*["\']([^"\']+)["\']', content)
            tabs = list(dict.fromkeys(tabs))

            pages_data[rel_path or "/"] = {
                "route": "/" + (rel_path if rel_path != "." else ""),
                "buttons_count": len(cleaned_buttons),
                "buttons": cleaned_buttons[:25], # top 25 distinct buttons
                "modals": modals,
                "tabs": tabs
            }

print(f"Scanned {len(pages_data)} frontend routes/pages.")
with open(r"C:\Users\DELL\Documents\erp_construction_project\erp_construction_project\all_frontend_actions.json", "w", encoding="utf-8") as f:
    json.dump(pages_data, f, indent=2)
print("Saved to all_frontend_actions.json")
