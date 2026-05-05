from django.shortcuts import redirect
from django.http import JsonResponse
from django.shortcuts import get_object_or_404
from .models import Project

# =======================================
# VARIABLES DE REDIRECCIÓN
# =======================================
import os
VITE_URL = os.getenv("FRONTEND_URL", "http://localhost:5173")

def home(request):
    return redirect(VITE_URL)

def portfolio(request):
    return redirect(f"{VITE_URL}/projects")

def project_detail(request, project_id):
    return redirect(f"{VITE_URL}/projects/{project_id}")

def blog(request):
    return redirect(f"{VITE_URL}/blog")

def books(request):
    return redirect(f"{VITE_URL}/books")

def aboutme(request):
    return redirect(f"{VITE_URL}/aboutme")

def certifications(request):
    return redirect(f"{VITE_URL}/certifications")

def certification_detail(request, cert_id):
    return redirect(f"{VITE_URL}/certifications")

def health_check(request):
    return JsonResponse({"status": "ok"}, status=200)

def project_demo(request, project_id):
    # Si existe una demo en el front, redirigimos allá
    return redirect(f"{VITE_URL}/projects/{project_id}")