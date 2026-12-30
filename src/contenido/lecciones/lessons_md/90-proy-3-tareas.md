---
id: l-proy-tareas
grupo: proyectos
min: 9
titulo: Proyecto 3: tareas en la terminal, con ramas y pull requests
resumen: Una lista de tareas que se guarda en un archivo JSON, construida como en un equipo real, con una rama y un pull request por mejora. Para hacerlo al terminar Git.
practica: pr-3
objetivos:
- Guardar y leer datos en un archivo JSON.
- Hacer un programa con subcomandos (añadir, listar, hecha, borrar).
- Trabajar con una rama por mejora y fusionar con pull requests en GitHub.
clave:
- json.dump guarda y json.load lee: tus datos sobreviven al cerrar el programa.
- Una rama por mejora; main siempre funciona.
- Un pull request es pedir que se fusione tu rama: describe qué cambia y cómo probarlo.
- El historial de ramas y pull requests es parte de lo que enseñas.
---
## Qué vas a hacer
Un programa `tareas.py` que se usa así:

~~~
python tareas.py añadir "Estudiar Docker"
python tareas.py listar
python tareas.py hecha 1
python tareas.py borrar 1
~~~

Las tareas se guardan en `tareas.json`, así que siguen ahí al volver a abrirlo.

## Estructura
~~~
tareas/
  tareas.py
  test_tareas.py
  README.md
  .gitignore      # incluye tareas.json: son tus datos, no código
~~~

## Guardar y leer JSON
~~~
import json
from pathlib import Path

ARCHIVO = Path("tareas.json")

def cargar():
    if not ARCHIVO.exists():
        return []
    return json.loads(ARCHIVO.read_text(encoding="utf-8"))

def guardar(tareas):
    ARCHIVO.write_text(json.dumps(tareas, indent=2, ensure_ascii=False), encoding="utf-8")
~~~

Cada tarea es un diccionario: `{"id": 1, "texto": "Estudiar Docker", "hecha": False}`.

## Paso a paso, como en un equipo
**Paso 1, en main.** `añadir` y `listar`. Commit y push.

**Paso 2, en una rama.** Para cada mejora:

~~~
git switch -c marcar-hecha
# ...escribes el código, pruebas, commits...
git push -u origin marcar-hecha
~~~

En GitHub aparece el botón **Compare & pull request**. Ábrelo, escribe qué cambia y cómo probarlo, y pulsa **Merge**. Después, en tu PC:

~~~
git switch main
git pull
~~~

Haz así al menos **tres mejoras**, cada una en su rama y su pull request: `hecha`, `borrar` y una tuya.

**Paso 3. Pruebas.** Separa la lógica (funciones que reciben la lista y devuelven la lista nueva) del archivo y de los print, y prueba la lógica con pytest.

**Paso 4. README** con todos los comandos y un ejemplo.

## Extras (elige uno)
- Prioridad (alta, media, baja) y listar por prioridad.
- Fecha límite y avisar de las tareas atrasadas.
- Usar `argparse` para los subcomandos y que `python tareas.py --help` explique cómo usarlo.

## Antes de entregar: seguridad
- Si el JSON está roto, avisa y no lo sobrescribas: podrías borrar todas las tareas.
- Escribe primero en un archivo temporal y después renómbralo. Así un corte de luz no lo deja a medias.
- Añade tu archivo de tareas al `.gitignore`: son tus datos, no parte del programa.

Después pasa [la lista de seguridad](#/leccion/l-seg-lista) y cuenta en tu README qué has comprobado.

## Cómo entregarlo
Pega el README en el reto **pr-3**, con el enlace al repositorio en la primera línea. Quien mire tu repositorio verá tus pull requests cerrados en la pestaña **Pull requests**.
