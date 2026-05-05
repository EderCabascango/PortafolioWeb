from pathlib import Path
import os

BASE_DIR = Path(__file__).resolve().parent.parent

# ==========================================
# SEGURIDAD CENTRAL
# ==========================================
RENDER_ENV = os.getenv('RENDER', 'false').lower() == 'true'
DEBUG = not RENDER_ENV

_default_secret = 'django-insecure-a1=7h)xovwi4k@-7n74q0qd8eqap5y#2dy60cpk=ahnrf-#i1p'
SECRET_KEY = os.environ.get('SECRET_KEY', _default_secret if DEBUG else None)
if not SECRET_KEY:
    raise ValueError("La variable SECRET_KEY no está definida en el entorno de producción.")

ALLOWED_HOSTS = ['*']

INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'cloudinary_storage',
    'django.contrib.staticfiles',
    'cloudinary',
    'rest_framework',
    'corsheaders',
    'main',
]

MIDDLEWARE = [
    'django.middleware.security.SecurityMiddleware',
    'whitenoise.middleware.WhiteNoiseMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'corsheaders.middleware.CorsMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]

ROOT_URLCONF = 'portafolio.urls'

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [BASE_DIR / 'templates'],
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.debug',
                'django.template.context_processors.request',
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
                'django.template.context_processors.media',
            ],
        },
    },
]

WSGI_APPLICATION = 'portafolio.wsgi.application'

# ==========================================
# BASE DE DATOS
# ==========================================
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.sqlite3',
        'NAME': BASE_DIR / 'db.sqlite3',
    }
}

_db_engine = os.getenv('DB_ENGINE')
if _db_engine:
    DATABASES['default'] = {
        'ENGINE': _db_engine,
        'NAME': os.getenv('DB_NAME', 'portafolio_db'),
        'USER': os.getenv('DB_USER', 'wladi'),
        'PASSWORD': os.getenv('DB_PASSWORD', ''),
        'HOST': os.getenv('DB_HOST', 'db'),
        'PORT': os.getenv('DB_PORT', '5432'),
    }

AUTH_PASSWORD_VALIDATORS = [
    {'NAME': 'django.contrib.auth.password_validation.UserAttributeSimilarityValidator'},
    {'NAME': 'django.contrib.auth.password_validation.MinimumLengthValidator'},
    {'NAME': 'django.contrib.auth.password_validation.CommonPasswordValidator'},
    {'NAME': 'django.contrib.auth.password_validation.NumericPasswordValidator'},
]

LANGUAGE_CODE = 'es-ec'
TIME_ZONE = 'America/Guayaquil'
USE_I18N = True
USE_TZ = True

# ==========================================
# ARCHIVOS ESTÁTICOS
# ==========================================
STATIC_URL = '/static/'
STATIC_ROOT = BASE_DIR / 'staticfiles'

_static_src = BASE_DIR / 'main' / 'static'
if _static_src.exists():
    STATICFILES_DIRS = [_static_src]

# WhiteNoiseStorage sirve los archivos estáticos incluyendo el admin de Django
STATICFILES_STORAGE = 'whitenoise.storage.CompressedStaticFilesStorage'

# CLAVE: Sirve archivos desde STATICFILES_DIRS directamente sin necesitar collectstatic
# Esto arregla el problema de /static/ devolviendo 302 en Render
WHITENOISE_USE_FINDERS = True

# ==========================================
# MEDIA - Cloudinary en producción
# ==========================================
MEDIA_URL = '/media/'

if not DEBUG:
    DEFAULT_FILE_STORAGE = 'cloudinary_storage.storage.MediaCloudinaryStorage'
    CLOUDINARY_STORAGE = {
        'CLOUD_NAME': os.getenv('CLOUDINARY_CLOUD_NAME'),
        'API_KEY': os.getenv('CLOUDINARY_API_KEY'),
        'API_SECRET': os.getenv('CLOUDINARY_API_SECRET'),
    }
else:
    MEDIA_ROOT = BASE_DIR / 'media'

DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'

# ==========================================
# SEGURIDAD EN PRODUCCIÓN
# ==========================================
if not DEBUG:
    SECURE_SSL_REDIRECT = False  # Render maneja HTTPS a nivel de proxy
    SECURE_BROWSER_XSS_FILTER = True
    SECURE_CONTENT_TYPE_NOSNIFF = True

# ==========================================
# CORS & DRF
# ==========================================
CORS_ALLOW_ALL_ORIGINS = True
CORS_ALLOW_CREDENTIALS = True

REST_FRAMEWORK = {
    'DEFAULT_PERMISSION_CLASSES': [
        'rest_framework.permissions.AllowAny',
    ]
}
