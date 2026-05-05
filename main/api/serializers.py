from rest_framework import serializers
from main.models import Project, Resource, BlogPost, Book, Certification, CertUnit, CertSlide, CertFlashcard
import os

# URL base del backend para construir URLs absolutas de archivos legacy
BACKEND_URL = os.getenv('BACKEND_URL', 'https://fuyu-backend.onrender.com')


def build_absolute_url(field_value):
    """
    Convierte cualquier valor de campo de archivo en una URL absoluta.
    - Si ya es una URL completa (Cloudinary, http...) la devuelve tal cual.
    - Si es una ruta relativa, construye la URL completa apuntando al backend.
    - Si es None o vacío, devuelve None.
    """
    if not field_value:
        return None

    # Si tiene atributo .url (FileField/ImageField de Django), úsalo
    if hasattr(field_value, 'url'):
        try:
            url = field_value.url
            # Si ya es URL completa (Cloudinary devuelve https://), devolver tal cual
            if url.startswith('http'):
                return url
            # Si es relativa, construir URL absoluta del backend
            return f"{BACKEND_URL}{url}"
        except Exception:
            return None

    # Si es string directo
    val = str(field_value)
    if not val:
        return None
    if val.startswith('http'):
        return val
    # Ruta relativa → construir URL media del backend
    clean = val.lstrip('/')
    return f"{BACKEND_URL}/media/{clean}"


class ResourceSerializer(serializers.ModelSerializer):
    file = serializers.SerializerMethodField()

    class Meta:
        model = Resource
        fields = ['id', 'name', 'file', 'resource_type', 'uploaded_at']

    def get_file(self, obj):
        return build_absolute_url(obj.file)


class ProjectSerializer(serializers.ModelSerializer):
    resources = ResourceSerializer(many=True, read_only=True)
    image = serializers.SerializerMethodField()

    class Meta:
        model = Project
        fields = ['id', 'title', 'description', 'tools', 'github_link', 'demo_link',
                  'image', 'tags', 'created_at', 'has_demo', 'api_url', 'resources']

    def get_image(self, obj):
        # Primero: usa el campo image (Cloudinary en producción)
        if obj.image:
            result = build_absolute_url(obj.image)
            if result:
                return result
        # Segundo: usa el campo image_url (URL directa externa)
        if obj.image_url:
            return obj.image_url
        return None


class BlogPostSerializer(serializers.ModelSerializer):
    class Meta:
        model = BlogPost
        fields = ['id', 'title', 'content', 'created_at', 'updated_at']


class BookSerializer(serializers.ModelSerializer):
    cover = serializers.SerializerMethodField()
    pdf_file = serializers.SerializerMethodField()
    epub_file = serializers.SerializerMethodField()

    class Meta:
        model = Book
        fields = ['id', 'title', 'author', 'cover', 'summary_md', 'pdf_file', 'epub_file', 'created_at']

    def get_cover(self, obj):
        return build_absolute_url(obj.cover)

    def get_pdf_file(self, obj):
        return build_absolute_url(obj.pdf_file)

    def get_epub_file(self, obj):
        return build_absolute_url(obj.epub_file)


class CertFlashcardSerializer(serializers.ModelSerializer):
    class Meta:
        model = CertFlashcard
        fields = ['id', 'question', 'answer', 'order']


class CertSlideSerializer(serializers.ModelSerializer):
    pdf_file = serializers.SerializerMethodField()

    class Meta:
        model = CertSlide
        fields = ['id', 'title', 'pdf_file', 'order']

    def get_pdf_file(self, obj):
        return build_absolute_url(obj.pdf_file)


class CertUnitSerializer(serializers.ModelSerializer):
    slides = CertSlideSerializer(many=True, read_only=True)
    flashcards = CertFlashcardSerializer(many=True, read_only=True)

    class Meta:
        model = CertUnit
        fields = ['id', 'name', 'title', 'summary', 'video_url', 'order', 'slides', 'flashcards']


class CertificationSerializer(serializers.ModelSerializer):
    units = CertUnitSerializer(many=True, read_only=True)
    image = serializers.SerializerMethodField()

    class Meta:
        model = Certification
        fields = ['id', 'title', 'description', 'image', 'created_at', 'units']

    def get_image(self, obj):
        return build_absolute_url(obj.image)
