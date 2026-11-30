import urllib.request
import json

url = 'http://127.0.0.1:8081/api/projects/org/1'
req = urllib.request.urlopen(url)
data = json.loads(req.read().decode('utf-8'))
print(f"Total projects in org 1: {len(data)}")
for p in data:
    print(f"ID: {p.get('id')} | Name: {p.get('name')} | Status: {p.get('status')} | Budget: {p.get('budget')} | Progress: {p.get('actualProgress')}% | Location: {p.get('location')} | LocationType: {p.get('locationType')}")
