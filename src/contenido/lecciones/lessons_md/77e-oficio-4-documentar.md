---
id: l-of-documentar
grupo: oficio
min: 12
titulo: Documentar código que otros van a usar
resumen: Qué escribir en un README, cómo hacer un docstring útil, para qué sirven las anotaciones de tipo y qué comentarios sobran.
practica: of-9
objetivos:
- Escribir un README con el que otra persona ponga en marcha tu proyecto.
- Documentar una función con tipos, resumen, parámetros y resultado.
- Distinguir un comentario que ayuda de uno que sobra.
clave:
- El README contesta en un minuto a tres preguntas, qué es, cómo se usa y cómo se prueba.
- El docstring explica qué hace la función y qué significan sus datos. No repite su nombre.
- Los tipos avisan a personas, editores y herramientas. Python no los comprueba al ejecutar.
- Documenta en el mismo commit que cambia el código. Una guía falsa es peor que ninguna.
---
## Para quién escribes
Escribes para alguien con prisa que no estaba cuando tomaste las decisiones. Dentro de seis meses, esa persona eres tú.

Cada documento contesta a una pregunta distinta:

| Dónde | Pregunta que contesta |
| --- | --- |
| README | ¿Qué es esto y cómo lo pongo en marcha? |
| Docstring | ¿Cómo uso esta función sin leer su código? |
| Comentario | ¿Por qué está hecho así? |
| Mensaje de commit | ¿Por qué se cambió? |
| Decisión de arquitectura (ADR) | ¿Por qué elegimos este camino y no otro? |

En la ruta de arquitectura ves los diagramas y las decisiones. Aquí nos quedamos con lo que escribirás cada semana.

## Markdown en dos minutos
**Markdown** es texto normal con unas pocas marcas. GitHub lo convierte en una página con formato.

| Escribes | Sale |
| --- | --- |
| `# Título` | El título de la página |
| `## Sección` | El título de una sección |
| Una palabra entre dos asteriscos a cada lado | Texto en negrita |
| `- algo` | Un elemento de una lista |
| Una palabra entre comillas invertidas | Código dentro de una frase |

Para un bloque de código, escribe tres comillas invertidas en una línea, con el nombre del lenguaje pegado. Pon el código debajo y cierra con otras tres comillas invertidas:

~~~
```python
print("Hola")
```
~~~

El nombre del lenguaje da los colores. Los más usados son `python`, `js`, `bash`, `json` y `sql`.

## Un README que funciona
Este es un esqueleto que sirve para casi todo:

~~~
# cumples

Avisa por correo de los cumpleaños del equipo.

## Instalar

```bash
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
```

## Configurar

Copia `.env.ejemplo` como `.env` y pon tu CORREO_CLAVE.

## Uso

```python
from cumples import dias_que_faltan

print(dias_que_faltan("2026-03-10", hoy="2026-03-01"))  # 9
```

## Pruebas

```bash
pytest
```
~~~

Por qué funciona:
- La **primera frase** dice para qué sirve. No dice "Proyecto de Python hecho con pasión".
- Los comandos se pueden **copiar** tal cual y en orden.
- El ejemplo está **completo**: tiene su import y enseña el resultado esperado.
- Dice qué hay que configurar, sin poner ningún secreto.

La prueba definitiva: dáselo a alguien y no le ayudes. Cada pregunta que te haga es una línea que falta.

Si es un proyecto para tu portafolio, añade una captura de pantalla y una sección corta con lo que aprendiste o la decisión más difícil. Es lo primero que mira quien te entrevista.

## El docstring
Un **docstring** es un texto entre tres comillas dobles, en la primera línea dentro de la función. A diferencia de un comentario, Python lo guarda: `help(dias_que_faltan)` lo enseña y tu editor también, al pasar el ratón.

~~~
def convertir(importe: float, cambio: float, decimales: int = 2) -> float:
    """Convierte un importe a otra moneda.

    No descuenta la comisión del banco.

    Args:
        importe: cantidad en la moneda de origen.
        cambio: cuántas unidades de destino vale una de origen.
        decimales: cifras decimales del resultado.

    Returns:
        El importe en la moneda de destino, ya redondeado.

    Raises:
        ValueError: si el cambio no es mayor que 0.
    """
    if cambio <= 0:
        raise ValueError("el cambio debe ser mayor que 0")
    return round(importe * cambio, decimales)
~~~

Las partes:
- **Resumen**: una frase que dice qué hace. Se recomienda que sea una línea, seguida de una línea en blanco.
- **Args**: una línea por parámetro. Cuenta lo que el nombre no dice: unidades, formato, límites.
- **Returns**: qué sale.
- **Raises**: qué errores lanza y cuándo.

Esta forma se conoce como estilo Google. Hay otros, como el de NumPy. Elige el que ya use tu proyecto y no los mezcles.

¿Hace falta en todas las funciones? No. Una función pequeña de uso interno con un buen nombre se explica sola. Documenta lo que usarán otros y lo que tenga alguna sorpresa. "No descuenta la comisión del banco" es justo eso.

## Las anotaciones de tipo
Dicen qué se espera en cada sitio:

~~~
def buscar(nombre: str, limite: int = 10) -> list[str]:
    ...

def primera(lista: list[str]) -> str | None:
    return lista[0] if lista else None
~~~

- `nombre: str` se lee "nombre es un texto".
- `limite: int = 10` es un entero y, si no lo das, vale 10.
- `-> list[str]` dice que devuelve una lista de textos.
- `str | None` avisa de que puede no haber nada. Es la más útil: te obliga a pensar en ese caso.

Python **no** las comprueba al ejecutar. Quien avisa es el editor, o una herramienta como **mypy** o **pyright**, antes de que el error llegue a nadie. Para eso le das pistas al editor y a cambio te autocompleta mejor.

En JavaScript, el mismo papel lo hacen **TypeScript** o los comentarios **JSDoc**:

~~~
/**
 * Convierte un importe a otra moneda.
 * @param {number} importe Cantidad en la moneda de origen.
 * @param {number} cambio Unidades de destino por cada una de origen.
 * @returns {number} El importe convertido.
 */
function convertir(importe, cambio) {
  return importe * cambio;
}
~~~

## Comentarios: el porqué, no el qué
Quien lee ya sabe programar. No le cuentes lo que ve:

~~~
# mal: repite el código
contador = contador + 1   # suma 1 al contador

# bien: explica lo que no se ve
contador = contador + 1   # el banco cuenta también el día de la firma

# bien: avisa de una trampa
# La API devuelve los importes en céntimos, no en euros.
total = datos["importe"] / 100
~~~

Antes de escribir un comentario, prueba a mejorar el nombre. `if u.e >= 18:  # si es mayor de edad` se arregla con `if usuario.es_mayor_de_edad():`.

No dejes código comentado "por si acaso". Git guarda la historia y puedes recuperarlo.

## Que no mienta
La documentación se estropea sola si nadie la cuida. Tres costumbres la mantienen viva:
- Cambia el código y su documentación **en el mismo commit**.
- En una revisión de código, pregunta: "¿el README sigue siendo verdad?".
- Prefiere ejemplos que se puedan ejecutar. Python trae **doctest**, que ejecuta los ejemplos escritos dentro de los docstrings y avisa si el resultado ya no coincide.

Escribe corto. Una página que se lee vale más que diez que nadie abre.
