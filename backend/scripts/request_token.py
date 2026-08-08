import json
import urllib.request
import traceback

url = 'http://127.0.0.1:8000/api/auth/token/'
data = json.dumps({
    'username': 'patient1',
    'password': 'pass1234'
}).encode('utf-8')
req = urllib.request.Request(url, data=data, headers={'Content-Type': 'application/json'})
try:
    with urllib.request.urlopen(req, timeout=10) as resp:
        body = resp.read().decode('utf-8')
        print(body)
except Exception:
    traceback.print_exc()
