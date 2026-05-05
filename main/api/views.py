from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from rest_framework import generics
from .serializers import ProjectSerializer, BlogPostSerializer, BookSerializer, CertificationSerializer
from main.models import Project, BlogPost, Book, Certification
import json
import time
from ..logger import logger  


def health_check(request):
    """
    Verifica el estado del servidor.
    Ideal para monitoreo en Render.
    """
    return JsonResponse({"status": "ok"})


# ==========================================
# DRF REST API VIEWS FOR PROTFOLIO & CERTIFICATIONS
# ==========================================

class ProjectList(generics.ListAPIView):
    queryset = Project.objects.all().order_by('-created_at')
    serializer_class = ProjectSerializer

class ProjectDetail(generics.RetrieveAPIView):
    queryset = Project.objects.all()
    serializer_class = ProjectSerializer

class BlogPostList(generics.ListAPIView):
    queryset = BlogPost.objects.all().order_by('-created_at')
    serializer_class = BlogPostSerializer

class BlogPostDetail(generics.RetrieveAPIView):
    queryset = BlogPost.objects.all()
    serializer_class = BlogPostSerializer

class BookList(generics.ListAPIView):
    queryset = Book.objects.all().order_by('-created_at')
    serializer_class = BookSerializer

class BookDetail(generics.RetrieveAPIView):
    queryset = Book.objects.all()
    serializer_class = BookSerializer

class CertificationList(generics.ListAPIView):
    queryset = Certification.objects.all().order_by('-created_at')
    serializer_class = CertificationSerializer

class CertificationDetail(generics.RetrieveAPIView):
    queryset = Certification.objects.all()
    serializer_class = CertificationSerializer
