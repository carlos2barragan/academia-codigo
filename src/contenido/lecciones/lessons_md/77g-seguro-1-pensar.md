---
id: l-seg-pensar
grupo: seguro
min: 11
titulo: Pensar como quien ataca, antes de escribir código
resumen: Cuatro preguntas para encontrar los puntos débiles de cualquier programa tuyo, y los fallos que más se repiten en aplicaciones reales.
objetivos:
- Dibujar por dónde entran y salen los datos de tu programa.
- Encontrar riesgos con cuatro preguntas.
- Decidir qué arreglar primero.
clave:
- La seguridad empieza al diseñar. Añadirla al final cuesta más y deja huecos.
- Todo lo que viene de fuera puede venir mal, por error o a propósito.
- Pon varias defensas: cuando una falle, otra tiene que aguantar.
- Practica ataques solo en tus programas o donde tengas permiso por escrito.
---
## Nadie va "a por ti", y aun así te atacan
La mayoría de los ataques son automáticos. Hay programas que recorren internet probando contraseñas típicas, buscando archivos `.env` publicados y fallos conocidos en librerías antiguas. No les importa que tu proyecto sea pequeño.

La buena noticia: casi todo eso se para con costumbres sencillas.

## Las cuatro preguntas
Hazlas antes de programar algo nuevo. Tardas quince minutos. En el trabajo se llama **modelado de amenazas**.

1. **¿Qué estoy construyendo?** Dibuja las piezas y las flechas de datos.
2. **¿Qué puede salir mal?** Mira cada flecha con mala intención.
3. **¿Qué voy a hacer?** Una defensa por cada riesgo importante.
4. **¿Ha quedado bien?** Pruébalo como lo haría quien ataca.

## Un ejemplo: subir una foto de perfil
~~~
navegador ──foto──▶ tu servidor ──guarda──▶ disco
                        │
                        └──ruta──▶ base de datos
~~~

| ¿Qué puede salir mal? | Defensa |
| --- | --- |
| La foto pesa 5 GB y llena el disco | Tamaño máximo |
| No es una foto, es un programa | Comprobar el contenido y volver a generar la imagen |
| El nombre es `../../app.py` | Inventar tú el nombre |
| Ana cambia la foto de Leo | Comprobar de quién es la cuenta |
| Alguien sube mil fotos | Límite por persona |

Seis palabras que ayudan con la segunda pregunta (en inglés, **STRIDE**):

| Riesgo | Pregunta |
| --- | --- |
| **Suplantar** | ¿Puede alguien hacerse pasar por otra persona? |
| **Alterar** | ¿Puede cambiar datos que no debe? |
| **Negar** | ¿Puede decir "yo no fui" sin que lo sepas? |
| **Filtrar** | ¿Puede ver algo privado? |
| **Tumbar** | ¿Puede dejar el servicio sin funcionar? |
| **Escalar** | ¿Puede conseguir más permisos? |

## La línea de confianza
Dibuja una línea donde los datos pasan de un sitio que **no controlas** a uno que **sí**. En esa línea se comprueba todo.

- El navegador y la app del móvil están **fuera**. Cualquiera puede cambiar su código.
- La respuesta de otra API está **fuera**.
- Un archivo subido, un correo o una web que lee tu agente de IA están **fuera**.

La comprobación del formulario ayuda a la persona. La que protege es la del **servidor**.

## Los fallos que más se repiten
OWASP, una organización sin ánimo de lucro, publica una lista de los riesgos más importantes en aplicaciones web. En la de **2025**, los tres primeros son:

1. **Permisos mal comprobados**: ver o cambiar lo de otra persona.
2. **Mala configuración**: modo de depuración encendido, contraseñas de fábrica, archivos públicos.
3. **Fallos en lo que usas de otros**: librerías, paquetes y herramientas de construcción.

Fíjate: ninguno de los tres necesita trucos de película.

## ¿Qué arreglo primero?
Pregunta dos cosas: **¿cuánto daño hace?** y **¿es fácil que pase?** Primero va lo grave y fácil. Lo leve y rarísimo se apunta y se acepta.

## Lo legal y lo ético
Probar un ataque en una web ajena sin permiso es delito en muchos países, aunque "solo mires". Practica en tu ordenador o en sitios hechos para eso, como **OWASP Juice Shop** o **PortSwigger Web Security Academy**.

Si encuentras un fallo en una web de otros, no sigas tirando del hilo. Avisa: muchas publican cómo en `/.well-known/security.txt`.

## Así sí y así no
- **Sí** empieza cada proyecto con el dibujo y tres riesgos escritos.
- **Sí** decide qué pasa cuando algo falla: ante la duda, se **niega** el acceso.
- **No** confíes en que "nadie conoce esa dirección". Se encuentra.
- **No** inventes tu propio cifrado ni tu propio inicio de sesión si hay algo probado.

## Practica
Elige un proyecto tuyo. Haz el dibujo, marca la línea de confianza y escribe tres cosas que pueden salir mal con su defensa.
