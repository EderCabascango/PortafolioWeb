# ⚡ Wladimir Cabascango — MLOps Engineer & Data Scientist Portfolio

[![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-646cff?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Django](https://img.shields.io/badge/Django-5.x-092e20?logo=django&logoColor=white)](https://www.djangoproject.com/)
[![Django REST Framework](https://img.shields.io/badge/DRF-3.15-a30000?logo=django&logoColor=white)](https://www.django-rest-framework.org/)
[![PyTorch](https://img.shields.io/badge/PyTorch-2.x-ee4c2c?logo=pytorch&logoColor=white)](https://pytorch.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Plataforma web integral de portafolio profesional y laboratorio de Machine Learning, diseñada con una arquitectura desacoplada moderna: **Frontend en React + Vite** con experiencia visual editorial de alto rendimiento y **Backend en Django REST Framework** con endpoints para modelos predictivos (Deep Learning, LSTM y batch CSV), gestión de contenido dinámico, certificaciones interactivas con flashcards y biblioteca técnica.

---

## 🌟 Características Principales

- 🎯 **Hero Editorial & Responsive**: Composición con tipografía de gran formato escalable mediante unidades de contenedor (`cqw`), integración fotográfica con silueta recortada y gradiente radial cálido.
- 🛠️ **Carrusel Dinámico de Habilidades**: Ticker infinito con logotipos oficiales en color (PyTorch, TensorFlow, Scikit-Learn, XGBoost, Docker, Kubernetes, Azure, GCP, AWS, Databricks, MLflow, Airflow, Kafka, FastAPI, Django, PostgreSQL).
- 📂 **Portafolio de Proyectos & Recursos**: Visualización de proyectos end-to-end con enlaces a repositorios GitHub, demos en vivo y descargas de datasets y Jupyter Notebooks asociados.
- 🎓 **Explorador de Certificaciones & Flashcards**: Sistema modular por unidades con videos explicativos, diapositivas PDF y tarjetas interactivas de estudio (Flashcards).
- 📚 **Biblioteca Técnica**: Catálogo de libros clave con fichas técnicas, resúmenes en Markdown y acceso a lecturas en PDF/ePub.
- 🧠 **Endpoints de Inferencia ML**: APIs listas para predicción en tiempo real utilizando arquitecturas LSTM y procesamiento tabular batch.
- 📄 **Descarga Directa de CV**: Acceso y previsualización del currículum vitae en formato PDF.

---

## 🏗️ Arquitectura del Sistema

```
PortafolioWeb/
├── frontend/                     # Aplicación Frontend React + Vite
│   ├── public/                   # Recursos estáticos servidos por CDN (imágenes, PDFs, CV)
│   │   ├── static/images/        # Portadas, fotos de perfil y capturas de proyectos
│   │   └── static/files/         # Archivos descargables (CVs, datasets, libros)
│   ├── src/
│   │   ├── api/                  # Configuración de clientes Axios y resolución de URLs
│   │   ├── components/           # Navbar, Footer, Tech Ticker, etc.
│   │   ├── pages/                # Vistas principales (Home, Portfolio, Certs, Books, Blog, CV)
│   │   └── index.css             # Sistema de diseño, glassmorphism y estilos responsivos
│   ├── vercel.json               # Configuración de reescritura SPA para Vercel
│   └── vite.config.js            # Configuración de empaquetado Vite
│
├── main/                         # Aplicación Django principal
│   ├── api/                      # Endpoints REST (Views, Serializers, URLs)
│   ├── migrations/               # Migraciones del esquema de base de datos
│   ├── static/                   # Recursos estáticos locales
│   └── models.py                 # Modelos (Project, Resource, Book, Certification, CertUnit...)
│
├── portafolio/                   # Configuración del núcleo Django (settings, wsgi, urls)
├── datos_locales.json            # Fixture JSON con la información completa del portafolio
├── exportar_datos.py             # Script de exportación de base de datos a fixture
├── requirements.txt              # Dependencias de Python
└── Procfile                      # Configuración de proceso para despliegue en Render/Railway
```

---

## ⚙️ Instalación y Desarrollo Local

### Prerrequisitos
- **Node.js** (v18 o superior) y **npm**
- **Python** (v3.11 o v3.12)
- **Git**

### 1. Clonar el repositorio
```bash
git clone <URL_DE_TU_REPOSITORIO_GITHUB>
cd PortafolioWeb
```

### 2. Configurar el Backend (Django)
```bash
# Crear y activar entorno virtual
python -m venv .venv
# En Windows:
.venv\Scripts\activate
# En Linux/macOS:
source .venv/bin/activate

# Instalar dependencias
pip install -r requirements.txt

# Aplicar migraciones y cargar datos iniciales
python manage.py migrate
python manage.py loaddata datos_locales.json

# Iniciar servidor backend
python manage.py runserver 8000
```
El backend estará disponible en `http://localhost:8000`.

### 3. Configurar el Frontend (React + Vite)
En una nueva terminal:
```bash
cd frontend

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```
El frontend estará disponible en `http://localhost:5173`.

---

## 🚀 Guía de Despliegue en Producción

### Opción A: Frontend en Vercel
1. Ve a [Vercel Dashboard](https://vercel.com/) y selecciona **Add New Project**.
2. Importa tu repositorio de GitHub.
3. Configura las opciones del proyecto:
   - **Framework Preset**: `Vite`
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. En **Environment Variables**, añade:
   - `VITE_API_URL`: URL de tu backend desplegado (ejemplo: `https://portafolio-api.onrender.com`).
5. Haz clic en **Deploy**.

> **Nota sobre imágenes en Vercel**: Todas las imágenes estáticas y el CV se encuentran sincronizados dentro de `frontend/public/static/`, permitiendo que Vercel las sirva directamente a través de su CDN global con velocidad instantánea.

---

### Opción B: Backend en Render o Railway
1. Conecta tu repositorio de GitHub en [Render](https://render.com/) o [Railway](https://railway.app/).
2. Configuración en Render (Web Service):
   - **Environment**: `Python 3`
   - **Build Command**: `./build.sh` o `pip install -r requirements.txt && python manage.py migrate && python manage.py loaddata datos_locales.json`
   - **Start Command**: `gunicorn portafolio.wsgi:application`
3. Variables de Entorno del Backend:
   - `RENDER`: `true`
   - `SECRET_KEY`: Una clave secreta segura aleatoria.
   - `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` *(opcional para almacenamiento de medios en la nube)*.

---

## 🔌 Endpoints de la API

| Método | Endpoint | Descripción |
| :--- | :--- | :--- |
| `GET` | `/api/projects/` | Lista de proyectos con tecnologías, enlaces y recursos |
| `GET` | `/api/projects/<id>/` | Detalle del proyecto específico y recursos descargables |
| `GET` | `/api/certifications/` | Lista de certificaciones con módulos, clases y flashcards |
| `GET` | `/api/books/` | Lista de lecturas recomendadas con fichas y archivos |
| `GET` | `/api/blogs/` | Artículos técnicos y publicaciones |
| `GET` | `/health` | Healthcheck del servicio y estado del servidor |
| `POST` | `/predict_lstm` | Inferencia mediante red neuronal recurrente LSTM |
| `POST` | `/predict_csv` | Procesamiento e inferencia por lotes desde archivo CSV |

---

## 👨‍💻 Autor

**Wladimir Cabascango**  
*Senior MLOps Engineer & Data Scientist*  
📍 Ecuador  

- 💼 **LinkedIn**: [linkedin.com/in/wladimir-cabascango](https://www.linkedin.com/in/wladimir-cabascango-7ba342220/)
- 🐙 **GitHub**: [github.com/wladimireder](https://github.com/wladimireder)
- ✉️ **Contacto**: [wladimireder@gmail.com](mailto:wladimireder@gmail.com)

---

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Consulta el archivo `LICENSE` para más detalles.
