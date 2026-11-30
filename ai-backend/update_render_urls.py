import os

target_dir = r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\app\chairman"
for root, dirs, files in os.walk(target_dir):
    for f in files:
        if f.endswith(".tsx"):
            fpath = os.path.join(root, f)
            with open(fpath, "r", encoding="utf-8") as file:
                content = file.read()
            if "https://erp-construction.onrender.com" in content:
                updated = content.replace("https://erp-construction.onrender.com", "http://localhost:8081")
                with open(fpath, "w", encoding="utf-8") as file:
                    file.write(updated)
                print(f"Updated: {f}")
