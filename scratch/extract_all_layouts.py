import os, re

app_dir = r"c:\Users\DELL\Documents\erp_construction_project\erp_construction_project\buildcon-erp\app"

for root, dirs, files in os.walk(app_dir):
    for f in files:
        if f == "layout.tsx" and root != app_dir:
            p = os.path.join(root, f)
            rel = os.path.relpath(root, app_dir)
            with open(p, "r", encoding="utf-8", errors="ignore") as fp:
                txt = fp.read()
            
            # find links / nav items
            # Common patterns: { name: '...', href: '...' } or { label: '...', href: '...' } or <Link href="...">Label</Link>
            labels = re.findall(r'(?:label|name|title):\s*[\'"]([^\'"]+)[\'"]', txt)
            hrefs = re.findall(r'href:\s*[\'"]([^\'"]+)[\'"]', txt)
            
            # Also find <Link href="...">(.*?)</Link>
            link_tags = re.findall(r'<Link[^>]*href=[\'"]([^\'"]+)[\'"][^>]*>([\s\S]*?)</Link>', txt)
            
            print(f"==================================================")
            print(f"ROLE LAYOUT: {rel}")
            print(f"==================================================")
            
            if labels and hrefs and len(labels) == len(hrefs):
                for l, h in zip(labels, hrefs):
                    print(f"  * [SIDEBAR ITEM]: '{l}' (href: {h})")
            elif labels:
                for l in labels:
                    print(f"  * [SIDEBAR LABEL]: '{l}'")
            elif link_tags:
                for h, inner in link_tags:
                    # clean inner text
                    clean = re.sub(r'<[^>]+>', '', inner).strip()
                    if clean:
                        print(f"  * [SIDEBAR LINK]: '{clean}' (href: {h})")
            else:
                print("  No static list found, checking component body...")
                # print first 500 chars of return statement
                ret = re.search(r'return\s*\([\s\S]*?\);', txt)
                if ret:
                    sample = ret.group(0)[:400]
                    print(f"  Sample: {sample}")
            print()
