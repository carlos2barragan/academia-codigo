---
id: l-fw-django
grupo: frameworks
min: 14
titulo: Django: una web completa con base de datos y panel
resumen: Crear un proyecto de Django en Windows, entender sus carpetas, escribir modelos con relaciones, migrar, consultar con el ORM sin caer en el N+1 y unir vista, URL y plantilla.
practica: fw-7, fw-8
objetivos:
- Crear un proyecto y una app de Django y saber qué hace cada archivo.
- Escribir modelos con relaciones y aplicar migraciones.
- Hacer consultas con el ORM y enseñarlas en una página.
clave:
- Proyecto es la configuración completa. App es una parte con un tema, como tienda o blog.
- Cada cambio en un modelo necesita makemigrations y migrate.
- Las comparaciones van con dos guiones bajos: edad__gt=18.
- select_related evita una consulta extra por cada fila cuando lees una ForeignKey.
---
## Qué es Django
**Django** es un framework de Python que trae casi todo lo que necesita una web con datos. Su lema es "con las pilas incluidas":

- **ORM**: usar la base de datos con clases de Python.
- **Panel de administración**: una web para ver y editar tus datos, casi sin escribir código.
- **Usuarios**: inicio de sesión, contraseñas cifradas y permisos.
- **Formularios, plantillas y protección** contra ataques habituales.

A cambio, tiene su forma de hacer las cosas. Al principio parece mucho. Después, todos los proyectos se parecen, y eso es una ventaja.

## Crear un proyecto en Windows
~~~
mkdir clinica
cd clinica
py -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install django
django-admin startproject config .
python manage.py startapp mascotas
python manage.py migrate
python manage.py runserver
~~~

El punto final de `startproject config .` crea el proyecto en la carpeta actual. Abre `http://127.0.0.1:8000/` y verás la página de bienvenida.

Falta un paso que casi todo el mundo olvida: decirle a Django que tu app existe. En `config/settings.py`:

~~~
INSTALLED_APPS = [
    "mascotas",
    ...
]
~~~

## Mapa de carpetas
~~~
clinica/
  manage.py            las órdenes del proyecto
  config/
    settings.py        configuración: apps, base de datos, idioma
    urls.py            las direcciones principales
    wsgi.py, asgi.py   la puerta de entrada en producción
  mascotas/
    models.py          las tablas
    views.py           la lógica de cada página
    urls.py            las direcciones de esta app (lo creas tú)
    admin.py           qué se ve en el panel
    migrations/        la historia de cambios de las tablas
    templates/mascotas/  los HTML (la creas tú)
~~~

**Proyecto** y **app** no son lo mismo. El proyecto es la web entera. Una app es una parte con un solo tema.

## Modelos: las tablas en Python
~~~
from django.db import models

class Vacuna(models.Model):
    nombre = models.CharField(max_length=80)
    dosis = models.IntegerField(default=1)
    caduca = models.DateField()
~~~

Cada clase es una tabla. Cada atributo es una columna. El `id` lo añade Django.

| Campo | Para | Pide |
| --- | --- | --- |
| `CharField` | Texto corto | `max_length` |
| `TextField` | Texto largo | |
| `IntegerField` | Enteros | |
| `DecimalField` | Dinero y medidas exactas | `max_digits` y `decimal_places` |
| `DateField`, `DateTimeField` | Fechas | |
| `BooleanField` | Sí o no | |
| `ForeignKey` | Relación con otro modelo | el modelo y `on_delete` |

`max_digits` cuenta **todas** las cifras, también las decimales. Para dinero no uses `FloatField`: los decimales de coma flotante no son exactos y las sumas acaban bailando.

### Relaciones
Una **ForeignKey** significa "muchos de aquí pertenecen a uno de allí". Va en el lado de "muchos":

~~~
class Visita(models.Model):
    fecha = models.DateField()
    vacuna = models.ForeignKey(Vacuna, on_delete=models.PROTECT)
~~~

| `on_delete` | Si se borra el otro lado... |
| --- | --- |
| `models.CASCADE` | se borran también los que apuntaban a él. |
| `models.PROTECT` | no deja borrarlo. |
| `models.SET_NULL` | el campo queda vacío (necesita `null=True`). |

### __str__
Sin él, cada fila se ve como "Vacuna object (1)". El método `__str__(self)` devuelve el texto que quieres ver en el panel y en la consola.

## Migraciones
Cambiar la clase no cambia la base de datos. Son dos pasos:

~~~
python manage.py makemigrations   # escribe el cambio en un archivo
python manage.py migrate          # lo aplica a la base de datos
~~~

Las migraciones **sí** se suben a Git: así el equipo tiene las mismas tablas.

## El panel de administración
~~~
# mascotas/admin.py
from django.contrib import admin
from .models import Vacuna

admin.site.register(Vacuna)
~~~

Crea tu usuario con `python manage.py createsuperuser` y entra en `/admin`. Ya puedes añadir, buscar y editar filas.

## Consultar con el ORM
Todo empieza en `Modelo.objects`. El resultado se llama **QuerySet**:

~~~
Vacuna.objects.all()
Vacuna.objects.get(id=3)                 # una sola; error si no está
Vacuna.objects.filter(dosis__gte=2)      # las que cumplen
Vacuna.objects.exclude(nombre="Rabia")   # las que no
Vacuna.objects.order_by("-caduca")       # el menos: de mayor a menor
~~~

En `filter` no puedes escribir `dosis >= 2`. La comparación va pegada al campo con **dos** guiones bajos:

| Sufijo | Significa |
| --- | --- |
| `__gt`, `__gte` | mayor que, mayor o igual que |
| `__lt`, `__lte` | menor que, menor o igual que |
| `__icontains` | contiene el texto, sin mirar mayúsculas |
| `__in` | está en una lista |

Con dos guiones bajos también cruzas una relación: `Visita.objects.filter(vacuna__nombre="Rabia")`.

Los QuerySets son **perezosos**. Puedes encadenar varios métodos y la base de datos no recibe nada hasta que recorres el resultado.

### El problema N+1
Si enseñas 100 visitas con el nombre de su vacuna, Django hace 1 consulta para las visitas y **otra por cada visita** al leer `visita.vacuna`. Son 101.

Con `.select_related("vacuna")` las trae juntas en una sola. Es una pregunta clásica de entrevista y una de las causas más habituales de una web lenta. Para relaciones de "muchos", el método es `prefetch_related`.

## Vista, URL y plantilla
Una **vista** recibe la petición y devuelve la respuesta. Esta enseña una sola vacuna:

~~~
# mascotas/views.py
from django.shortcuts import get_object_or_404, render
from .models import Vacuna

def ficha(request, vacuna_id):
    vacuna = get_object_or_404(Vacuna, id=vacuna_id)
    return render(request, "mascotas/ficha.html", {"vacuna": vacuna})
~~~

`get_object_or_404` responde un 404 si no existe. `render` junta la plantilla con los datos: las claves del diccionario son los nombres que usa el HTML.

~~~
# mascotas/urls.py
from django.urls import path
from . import views

urlpatterns = [
    path("vacunas/<int:vacuna_id>/", views.ficha, name="ficha_vacuna"),
]
~~~

La dirección va **sin** barra al principio y **con** barra al final. La vista se pasa sin paréntesis. Y en `config/urls.py` se unen las de la app con `path("", include("mascotas.urls"))`, importando `include` de `django.urls`.

~~~
<!-- mascotas/templates/mascotas/ficha.html -->
<h1>{{ vacuna.nombre }}</h1>
{% if vacuna.dosis > 1 %}<p>Necesita {{ vacuna.dosis }} dosis</p>{% endif %}
<a href="{% url 'ficha_vacuna' vacuna.id %}">Enlace a esta ficha</a>
~~~

El `name` permite crear enlaces sin copiar la dirección. Si un día cambia, los enlaces siguen bien. En todo formulario POST hace falta `{% csrf_token %}`: protege contra envíos falsos desde otras webs.

## El viaje de una petición
~~~
navegador → middleware (sesión, seguridad)
          → config/urls.py → mascotas/urls.py
          → vista → ORM → base de datos
          → plantilla → HTML → navegador
~~~

## APIs con Django REST Framework
Django responde HTML. Para hacer una API se suele añadir **Django REST Framework** (DRF). Su pieza central es el **serializer**: convierte un modelo en JSON y valida lo que llega. Cumple el papel que Pydantic hace en FastAPI.

## Qué piden las ofertas y cuándo no usarlo
Las ofertas de Django suelen pedir ORM, PostgreSQL, DRF, pruebas y Docker. Saber explicar el N+1 y las migraciones te hará destacar.

No lo uses para un servicio de dos rutas sin base de datos: Flask o FastAPI pesan menos. Tampoco si tu equipo no trabaja con Python.
