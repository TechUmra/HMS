# HMS — Health Monitoring System (Local Dev)

This workspace contains a Django REST backend and a React frontend.

Quick start (Windows / PowerShell):

1) Backend

```powershell
cd C:\Users\uwaqu\OneDrive\Desktop\HMS\backend
# (optional) create venv
python -m venv venv
.\venv\Scripts\Activate
pip install -r requirements.txt
python manage.py makemigrations
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver 127.0.0.1:8000
```

2) Frontend (new terminal)

```powershell
cd C:\Users\uwaqu\OneDrive\Desktop\HMS\frontend
npm install
npm start
```

Open the app:
- Frontend: http://localhost:3000 (CRA will prompt for alternate port if 3000 busy)
- Backend (API): http://127.0.0.1:8000/api/
- Admin: http://127.0.0.1:8000/admin/

API endpoints:
- `GET/POST /api/patients/`
- `GET/POST /api/doctors/`
- `GET/POST /api/appointments/`
- `GET/POST /api/billings/`

If anything errors while running, copy the terminal output and paste it into an issue here and I'll help fix it.
