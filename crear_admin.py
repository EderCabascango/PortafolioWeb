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

# Forzamos la creación o actualización del password
user, created = User.objects.get_or_create(username=username)
user.set_password(password)
user.is_superuser = True
user.is_staff = True
user.email = email
user.save()

if created:
    print(f"✅ Superusuario '{username}' creado exitosamente.")
else:
    print(f"🔄 Contraseña y permisos de '{username}' actualizados.")
