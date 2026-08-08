from django.contrib import admin
from django.urls import path, include
from django.views.generic.base import RedirectView
from .views import api_root, backend_home
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)
from . import auth_views

# Customize Django admin site headings
admin.site.site_header = "Medi Track administration"
admin.site.site_title = "Medi Track"
admin.site.index_title = "Medi Track administration"

urlpatterns = [
    path('admin/', admin.site.urls),

    # API root endpoint
    path('api/', api_root),
    # Attractive backend home
    path('backend/', backend_home),

    # Redirect root to frontend dev server (change URL if your frontend runs on a different port)
    path('', RedirectView.as_view(url='http://localhost:3000', permanent=False)),
    
    path('api/patients/', include('patients.urls')),
    path('api/doctors/', include('doctors.urls')),
    path('api/appointments/', include('appointments.urls')),
    path('api/billings/', include('billings.urls')),
    # JWT auth endpoints
    path('api/auth/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/auth/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    # Registration endpoints for patients and doctors
    path('api/auth/register/patient/', auth_views.register_patient, name='register_patient'),
    path('api/auth/register/doctor/', auth_views.register_doctor, name='register_doctor'),
]
