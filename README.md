# 🌸 Fuyu Portafolio — Arquitectura Híbrida (Django + React + IA)

Este proyecto es el repositorio central del portafolio profesional de Wladimir Cabascango. Ha sido diseñado como una arquitectura **robusta y escalable**, lista para producción, que combina el renderizado tradicional, un SPA moderno en React y la integración nativa de modelos de Machine Learning (PyTorch).

---

## 🚀 Arquitectura y Tecnologías

El sistema está dividido lógicamente para permitir su despliegue tanto en arquitecturas monolíticas como en microservicios:

*   **Backend (Core & API):**
    *   **Framework:** Django 5.x + Django REST Framework (DRF)
    *   **Machine Learning:** PyTorch para inferencia nativa (modelos LSTM/Redes Neuronales).
    *   **Procesamiento de Datos:** Pandas y NumPy.
    *   **Servidor WSGI:** Gunicorn optimizado con Whitenoise para recursos estáticos.
*   **Frontend (SPA):**
    *   **Framework:** React 19 + Vite.
    *   **Estilos:** Bootstrap 5, CSS Modules y componentes dinámicos.
    *   **Integración:** Consume la API REST expuesta por Django (`/api/`).
*   **Despliegue y Contenerización:**
    *   **Docker:** `docker-compose.yml` para levantar la base de datos (PostgreSQL), Backend y Frontend localmente.
    *   **Render:** Configuración `Procfile` y `requirements.txt` hiper-optimizada para despliegue Cloud (Web Services).

---

## 🛠️ Novedades y Optimizaciones Recientes

1.  **Limpieza de Dependencias (Zero Errors):**
    *   Se refactorizó el `requirements.txt` eliminando paquetes innecesarios de Anaconda y Jupyter.
    *   Se forzó la versión de `PyTorch (CPU-only)` (`--index-url https://download.pytorch.org/whl/cpu`) reduciendo drásticamente el peso del entorno de despliegue, previniendo errores de *"Memory Limit Exceeded"* en plataformas Cloud.
2.  **Optimización de Configuración (`settings.py`):**
    *   Manejo de variables de entorno estandarizado (`DEBUG`, `ALLOWED_HOSTS`).
    *   Soporte CORS habilitado de forma global para permitir el acoplamiento limpio del frontend en React.
    *   Integración nativa de `whitenoise` comprimiendo manifiestos estáticos para cargas ultra-rápidas.
3.  **Hibridación Django/React:**
    *   El frontend de React ha sido desacoplado lógicamente bajo la carpeta `/frontend` usando Vite.
    *   El backend puede servirse por sí mismo o actuar como Headless CMS/API de predicciones.

---

## 📦 Guía de Despliegue en Producción (Estrategia Recomendada)

Debido a que el proyecto integra inferencia nativa de Machine Learning con **PyTorch**, el tamaño del compilado excede los límites Serverless tradicionales (como Vercel). 

### 🌟 Recomendación: Render (Web Services) para Backend

**Render** es la plataforma ideal y más rentable para el backend actual. Soporta procesos de larga duración y no tiene restricciones severas de tamaño de *slug* como las plataformas Serverless, lo que permite que PyTorch se ejecute sin problemas de fragmentación.

**Pasos para desplegar el Backend en Render:**
1.  Crea un nuevo **Web Service** en Render conectando este repositorio.
2.  **Build Command:** `pip install -r requirements.txt && python manage.py collectstatic --noinput && python manage.py migrate`
3.  **Start Command:** Usa el predefinido o `gunicorn portafolio.wsgi --bind 0.0.0.0:$PORT`
4.  **Environment Variables:** Añade `DEBUG=False` y configura tu URL de base de datos Postgres si lo deseas (o dejar SQLite por defecto).

### 🚀 Opcional: Vercel para el Frontend (React)

Si deseas el máximo rendimiento en la capa de presentación:
1.  Sube el proyecto a **Vercel** y cambia el *Root Directory* a la carpeta `frontend`.
2.  Vercel detectará Vite automáticamente.
3.  Modifica en `frontend/src/pages/Home.jsx` (y otros llamados a API) el Endpoint `http://127.0.0.1:8000/api/...` para que apunte a la **URL productiva de tu backend en Render**.

---

## ⚡ Instalación y Ejecución Local

Si prefieres ejecutar todo localmente para desarrollo:

1.  **Clona el repositorio:**
    ```bash
    git clone https://github.com/EderCabascango/PortafolioWeb.git
    cd PortafolioWeb
    ```

2.  **Levantar el Backend (Django):**
    ```bash
    # (Opcional) Crea tu entorno virtual
    python -m venv .venv
    source .venv/bin/activate  # En Windows: .venv\Scripts\activate
    
    pip install -r requirements.txt
    python manage.py migrate
    python manage.py runserver
    # El backend y la API estarán en http://localhost:8000
    ```

3.  **Levantar el Frontend (Vite/React):**
    ```bash
    cd frontend
    npm install
    npm run dev
    # El Frontend en vivo estará en http://localhost:5173
    ```

---

## 🧑‍💻 Autor

**Eder Wladimir Cabascango**  
💼 Científico de Datos & MLOps Engineer — Fundador de Fuyu  
🌐 [LinkedIn](https://www.linkedin.com/in/eder-cabascango) | [GitHub](https://github.com/EderCabascango)
