import os
os.environ.setdefault('DJANGO_SETTINGS_MODULE','hms.settings')
import django
django.setup()

from rest_framework.test import APIClient
client = APIClient()
resp = client.post('/api/auth/token/', {'username':'patient1','password':'pass1234'}, format='json')
print('status:', resp.status_code)
try:
    print(resp.json())
except Exception as e:
    print('response content:', resp.content)
