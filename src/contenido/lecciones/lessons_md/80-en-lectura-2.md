---
id: l-en-lectura-2
grupo: en-lectura
min: 22
titulo: Leer documentación y mensajes de error
resumen: El inglés técnico es repetitivo: aprende sus palabras clave, cómo está organizada una documentación y cómo leer un error de arriba abajo.
practica: ing-lectura-4
objetivos:
- Orientarte en una página de documentación sin leerla entera.
- Distinguir lo obligatorio, lo opcional y lo peligroso.
- Leer un mensaje de error y saber dónde mirar.
clave:
- En la documentación el verbo suele ir al principio: es una instrucción.
- required = obligatorio; optional = opcional; default = lo que pasa si no pones nada.
- must es obligación, should es recomendación, may es permiso o posibilidad.
- deprecated = todavía funciona, pero no lo uses.
- Un error dice qué pasó, dónde y a veces cómo arreglarlo.
---
## La documentación no se lee como una novela
Se **consulta**. Mira los títulos, busca tu tarea y lee solo esa parte, pero las advertencias léelas siempre.

| Sección habitual | Qué hay |
| `Overview` / `Introduction` | qué es y para qué sirve |
| `Requirements` / `Prerequisites` | lo que necesitas antes |
| `Installation` | cómo instalarlo |
| `Getting started` / `Quick start` | el primer ejemplo |
| `Usage` | cómo se usa |
| `Configuration` | opciones que puedes cambiar |
| `Troubleshooting` | problemas frecuentes |
| `Changelog` | qué cambió en cada versión |

## Instrucciones en imperativo
La documentación te da órdenes cortas, sin "you".

~~~
Download the installer.                  Descarga el instalador.
Open a terminal.                         Abre una terminal.
Run the following command.               Ejecuta el siguiente comando.
Make sure the port is free.              Asegúrate de que el puerto está libre.
Do not close this window.                No cierres esta ventana.
~~~

## Las palabras que deciden
| Palabra | Significado |
| `required` | obligatorio |
| `optional` | opcional |
| `default` | valor si no pones nada |
| `must` / `must not` | obligatorio / prohibido |
| `should` | recomendable |
| `may` | puedes, o puede que |
| `allowed` | permitido |
| `deprecated` | obsoleto: se quitará |
| `instead` | en su lugar |
| `at least` / `at most` | como mínimo / como máximo |
| `or later` | esa versión o una más nueva |
| `warning` | peligro, léelo |
| `cannot be undone` | no se puede deshacer |

## Verbos técnicos
| Verbo | Significado |
| `run` | ejecutar |
| `set` | establecer un valor |
| `fill in` | rellenar |
| `delete` / `remove` | borrar / quitar |
| `store` | guardar |
| `retry` | reintentar |
| `fail` | fallar |
| `listen on` | escuchar en (un puerto) |
| `upgrade` | actualizar a una versión nueva |

## Ejemplo de una opción explicada
~~~
timeout (optional): how long to wait for a response, in seconds.
Default: 30. Must be at least 1.
~~~

Se lee así: es opcional; indica cuántos segundos esperar; si no la pones vale 30; no puede ser menor que 1.

## Anatomía de un error
~~~
TypeError: Cannot read properties of undefined (reading 'price')
    at total (shop/cart.js:27)
    at checkout (shop/pay.js:8)
~~~

1. **Tipo:** `TypeError`, un tipo de dato que no esperabas.
2. **Mensaje:** no se puede leer `price` de algo que no existe.
3. **Dónde:** la primera línea con `at` es el punto exacto: archivo `shop/cart.js`, línea 27.
4. **Camino:** las siguientes líneas dicen quién llamó a quién.

## Frases de error que se repiten
~~~
File not found                           Archivo no encontrado
Permission denied                        Permiso denegado
Connection refused                       Conexión rechazada: nadie escucha ahí
Request timed out                        Se agotó el tiempo de espera
Missing required argument                Falta un argumento obligatorio
Invalid value                            Valor no válido
Port already in use                      El puerto ya está ocupado
~~~

## Estrategia con un error
1. Lee la **primera línea** entera, sin prisa.
2. Busca el archivo y la línea de **tu** código.
3. Mira si hay una pista (`Hint`, `Did you mean...?`).
4. Si lo vas a buscar, copia el mensaje sin tus rutas ni tus datos.

## Cómo practicarlo
Elige la documentación en inglés de una herramienta que ya uses y localiza sus requisitos, una opción con valor por defecto y una advertencia.
