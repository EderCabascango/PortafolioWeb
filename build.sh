#!/usr/bin/env bash
# build.sh - Script de construcción para Render
set -o errexit  # Salir si cualquier comando falla

echo "==> Instalando dependencias..."
pip install -r requirements.txt

echo "==> Recolectando archivos estáticos..."
python manage.py collectstatic --noinput

echo "==> Ejecutando migraciones..."
python manage.py migrate --noinput

echo "==> Cargando datos iniciales (si existen)..."
if [ -f "datos_locales.json" ]; then
    python manage.py loaddata datos_locales.json || echo "⚠️  loaddata falló, continuando..."
fi

echo "==> Creando/actualizando superusuario..."
python crear_admin.py

echo "✅ Build completado exitosamente."
