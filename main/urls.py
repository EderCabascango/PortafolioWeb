from django.urls import path, include
from . import views
from django.views.generic import RedirectView
import os
VITE_URL = os.getenv("FRONTEND_URL", "http://localhost:5173")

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
