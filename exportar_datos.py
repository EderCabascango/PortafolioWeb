import os
import json
import django
from django.core import serializers

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'portafolio.settings')
django.setup()

from main.models import Project, Resource, BlogPost, Book, Certification, CertUnit, CertSlide, CertFlashcard

def dump_data():
    models_to_dump = [Project, Resource, BlogPost, Book, Certification, CertUnit, CertSlide, CertFlashcard]
    all_objects = []
    for model in models_to_dump:
        all_objects.extend(list(model.objects.all()))
    
    data = serializers.serialize('json', all_objects, indent=2)
    
    with open('datos_locales.json', 'w', encoding='utf-8') as f:
        f.write(data)
    
    print("Datos exportados exitosamente a datos_locales.json")

if __name__ == "__main__":
    dump_data()
