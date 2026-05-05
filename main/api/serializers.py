from rest_framework import serializers
from main.models import Project, Resource, BlogPost, Book, Certification, CertUnit, CertSlide, CertFlashcard
import cloudinary

class ResourceSerializer(serializers.ModelSerializer):
    file = serializers.SerializerMethodField()

    class Meta:
        model = Resource
        fields = ['id', 'name', 'file', 'resource_type', 'uploaded_at']

    def get_file(self, obj):
        return self._resolve_url(obj.file)

    def _resolve_url(self, field):
        if not field:
            return None
        url = field.url if hasattr(field, 'url') else str(field)
        return url


class ProjectSerializer(serializers.ModelSerializer):
    resources = ResourceSerializer(many=True, read_only=True)
    image = serializers.SerializerMethodField()

    class Meta:
        model = Project
        fields = ['id', 'title', 'description', 'tools', 'github_link', 'demo_link', 'image', 'tags', 'created_at', 'has_demo', 'api_url', 'resources']

    def get_image(self, obj):
        return obj.get_image_url()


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
        if not obj.cover:
            return None
        try:
            return obj.cover.url
        except Exception:
            return None

    def get_pdf_file(self, obj):
        if not obj.pdf_file:
            return None
        try:
            return obj.pdf_file.url
        except Exception:
            return None

    def get_epub_file(self, obj):
        if not obj.epub_file:
            return None
        try:
            return obj.epub_file.url
        except Exception:
            return None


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
        if not obj.pdf_file:
            return None
        try:
            return obj.pdf_file.url
        except Exception:
            return None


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
        if not obj.image:
            return None
        try:
            return obj.image.url
        except Exception:
            return None
