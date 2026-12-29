---
id: l-buscar
grupo: oficio
min: 9
titulo: Buscar información y elegir una librería
resumen: Cómo preguntar para encontrar respuestas, en qué sitio fiarte y qué mirar antes de instalar código de otros.
practica:
objetivos:
- Convertir un error en una búsqueda que encuentre la respuesta.
- Decidir si una librería merece entrar en tu proyecto.
- Encontrar ideas sin copiar un proyecto entero.
clave:
- Busca el mensaje de error sin tus nombres ni tus rutas, y añade la herramienta y su versión.
- Primero la documentación oficial; después, foros y artículos, mirando siempre la fecha.
- Antes de instalar algo, comprueba si tu lenguaje ya lo trae.
- Una librería se elige por mantenimiento, documentación, licencia y seguridad, no por sus estrellas.
---
Nadie se sabe todo de memoria. Quien programa bien sabe **encontrar** la respuesta y decidir si se fía de ella.

## Convierte el error en una búsqueda
~~~
sqlite3.OperationalError: no such column: codgo
  File "C:\Users\ana\tienda\app.py", line 42
~~~

Busca la parte que le saldría igual a cualquiera, y quita lo tuyo:
- Busca: `sqlite3 OperationalError "no such column"`
- Quita: la ruta de tu carpeta, el número de línea ni tus nombres.

Las comillas piden esas palabras juntas y en ese orden.

## Trucos que ahorran tiempo
| Escribes | Encuentra |
| --- | --- |
| `"no such column"` | La frase exacta |
| `index site:sqlite.org` | Solo resultados de esa web |
| `fastapi upload file` | En inglés suele haber más respuestas |
| `react 19 useEffect` | Respuestas para tu versión |

## De quién te fías
1. **Documentación oficial.** Dice cómo funciona hoy.
2. **El repositorio del proyecto.** En *Issues* suele estar tu mismo error, a veces con la solución.
3. **Stack Overflow.** Lee la fecha y los comentarios, no solo la respuesta marcada.
4. **Artículos, videos e IA.** Sirven para entender la idea. Comprueba el código antes de usarlo.

No pegues nunca un comando que no entiendas, y menos si borra algo o pide permisos de administrador.

## Antes de instalar una librería
Pregúntate primero si la necesitas. Python ya trae `sqlite3`, `csv`, `json` y `datetime`. JavaScript ya trae `fetch`. Cada librería es código de otra persona que tendrás que actualizar.

## Qué mirar en una librería
- **¿Está viva?** Fecha de la última versión y si contestan a los errores.
- **¿Se entiende?** Un ejemplo que funcione en cinco minutos.
- **¿Puedo usarla?** Tiene licencia. MIT, BSD y Apache 2.0 permiten uso comercial; sin licencia, no tienes permiso.
- **¿Es segura?** Busca su nombre en [osv.dev](#/recursos/librerias).
- **¿Es la de verdad?** Copia el nombre desde su documentación. Hay paquetes maliciosos con nombres casi iguales.

Las estrellas de GitHub dicen que gustó, no que siga funcionando.

## Pruébala aparte
Haz un archivo pequeño que use solo lo que necesitas. Si en media hora no lo consigues, prueba la siguiente opción de tu lista.

Después anota en el README por qué la elegiste. En una entrevista, esa explicación vale más que la librería.

## Inspirarte sin copiar
Mira tres proyectos parecidos al tuyo. De cada uno, anota **una** cosa que te guste y **una** que harías distinto. Luego cierra las pestañas y construye el tuyo.

Para practicar, empieza por una versión que puedas terminar en un fin de semana.

## Tu punto de partida
En [Recursos](#/recursos) tienes la documentación, las librerías y las ideas ordenadas, y un buscador que abre cada sitio con tu pregunta ya escrita.
