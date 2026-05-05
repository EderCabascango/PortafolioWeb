import os
import django

# Configurar el entorno de Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'portafolio.settings')
django.setup()

from main.models import Project

def insert():
    # 1. RoseFlow AI
    p1, created = Project.objects.get_or_create(
        title='RoseFlow AI - E2E Logistics Platform',
        defaults={
            'description': 'Plataforma industrial de IA para el sector florícola. Integra Computer Vision para clasificación de exportación, LLMs para ingesta documental y optimización de rutas con Google OR-Tools. Desplegada en Azure.',
            'tools': 'Python, YOLOv8, LangChain, OR-Tools, Azure',
            'github_link': 'https://github.com/EderCabascango/roseflow-ai',
            'tags': 'MLOps, Computer Vision, Optimization, Azure',
            'has_demo': False,
            'image': 'roseflow.png'
        }
    )
    if not created:
        p1.description = 'Plataforma industrial de IA para el sector florícola. Integra Computer Vision para clasificación de exportación, LLMs para ingesta documental y optimización de rutas con Google OR-Tools. Desplegada en Azure.'
        p1.tools = 'Python, YOLOv8, LangChain, OR-Tools, Azure'
        p1.tags = 'MLOps, Computer Vision, Optimization, Azure'
        p1.save()
        print("Actualizado: RoseFlow AI")
    else:
        print("Creado: RoseFlow AI")

    # 2. Fuyu Enterprise RAG
    p2, created = Project.objects.get_or_create(
        title='Fuyu Enterprise RAG',
        defaults={
            'description': 'Sistema de Retrieval Augmented Generation (RAG) para análisis de documentos corporativos. Implementado con ChromaDB y OpenRouter para orquestación de modelos LLM avanzados con contexto dinámico.',
            'tools': 'Python, ChromaDB, OpenRouter, LangChain, RAG',
            'github_link': 'https://github.com/EderCabascango/fuyu-enterprise-rag',
            'tags': 'NLP, RAG, LangChain, LLM',
            'has_demo': False,
            'image': 'fuyu_rag.png'
        }
    )
    if not created:
        p2.description = 'Sistema de Retrieval Augmented Generation (RAG) para análisis de documentos corporativos. Implementado con ChromaDB y OpenRouter para orquestación de modelos LLM avanzados con contexto dinámico.'
        p2.tools = 'Python, ChromaDB, OpenRouter, LangChain, RAG'
        p2.tags = 'NLP, RAG, LangChain, LLM'
        p2.save()
        print("Actualizado: Fuyu Enterprise RAG")
    else:
        print("Creado: Fuyu Enterprise RAG")

if __name__ == '__main__':
    insert()
