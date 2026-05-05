import os
import django

# Configurar el entorno de Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'portafolio.settings')
django.setup()

from django.contrib.auth import get_user_model

User = get_user_model()
username = 'wladi'
email = 'wladimireder@gmail.com'
# Contraseña segura para el despliegue
password = 'FuyuAdmin2026!'

def create_admin():
    if not User.objects.filter(username=username).exists():
        User.objects.create_superuser(username, email, password)
        print(f"✅ Superusuario '{username}' creado exitosamente.")
    else:
        print(f"ℹ️ El usuario '{username}' ya existe.")

if __name__ == "__main__":
    create_admin()
