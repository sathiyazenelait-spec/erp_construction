import urllib.request
import json

url = 'http://127.0.0.1:8081/api/projects/org/1'
req = urllib.request.urlopen(url)
data = json.loads(req.read().decode('utf-8'))

# Set exactly:
# 12 Active
# 4 Delayed
# 2 Planning
status_plan = ['Active'] * 12 + ['Delayed'] * 4 + ['Planning'] * 2

for i, p in enumerate(data[:18]):
    target_status = status_plan[i]
    p['status'] = target_status
    if target_status == 'Active':
        p['actualProgress'] = 60 + (i * 3) % 35
        p['plannedProgress'] = p['actualProgress'] + 2
    elif target_status == 'Delayed':
        p['actualProgress'] = 30 + (i * 4) % 25
        p['plannedProgress'] = p['actualProgress'] + 15
    else: # Planning
        p['actualProgress'] = 5 + (i * 5) % 15
        p['plannedProgress'] = 20

    put_url = f"http://127.0.0.1:8081/api/projects/{p['id']}"
    put_req = urllib.request.Request(
        put_url,
        data=json.dumps(p).encode('utf-8'),
        headers={'Content-Type': 'application/json'},
        method='PUT'
    )
    res = urllib.request.urlopen(put_req)
    print(f"Project #{p['id']} '{p['name']}' set to {target_status} (progress: {p['actualProgress']}%)")
