from django.urls import path, include
from . import views
from main.api.views import predict_lstm, predict_csv

from django.views.generic import RedirectView
import os

# En desarrollo, redirigimos todo al puerto de Vite (5174)
# En producción (Render), esto se manejaría de otra forma o sirviendo el build
VITE_URL = "http://localhost:5174"

urlpatterns = [
    # Redirecciones al Frontend (Vite)
    path('', RedirectView.as_view(url=VITE_URL), name='go-to-vite'),
    path('portfolio/', RedirectView.as_view(url=f"{VITE_URL}/portfolio")),
    path('books/', RedirectView.as_view(url=f"{VITE_URL}/books")),
    path('certifications/', RedirectView.as_view(url=f"{VITE_URL}/certifications")),
    path('blog/', RedirectView.as_view(url=f"{VITE_URL}/blog")),
    
    # API y Backend
    path('api/', include('main.api.urls')),
    path('project/<int:project_id>/demo/', views.project_demo, name='project_demo'),

    # Catch-all redirect para cualquier otra ruta (asegura que siempre usen el Front de Vite)
    path('<path:resource>', RedirectView.as_view(url=f"{VITE_URL}/%(resource)s"), name='catch-all'),
]
