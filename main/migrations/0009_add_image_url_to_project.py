from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('main', '0008_alter_project_image'),
    ]

    operations = [
        migrations.AddField(
            model_name='project',
            name='image_url',
            field=models.URLField(
                blank=True,
                null=True,
                verbose_name='URL externa de imagen (respaldo)',
                help_text='Si no sube imagen, pega aquí una URL directa (GitHub raw, imgur, Cloudinary, etc.)'
            ),
        ),
    ]
