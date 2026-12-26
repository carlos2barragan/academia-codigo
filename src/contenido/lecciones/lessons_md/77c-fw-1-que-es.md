---
id: l-fw-que-es
grupo: frameworks
min: 13
titulo: Qué es un framework y cómo elegir uno
resumen: Librería o framework, qué es la inversión de control, qué te da cada framework de Python y JavaScript, qué piden las ofertas, cuándo no usar ninguno y en qué orden aprenderlos.
practica: fw-1, fw-2
objetivos:
- Explicar la diferencia entre una librería y un framework con tus palabras.
- Entender qué hace un framework por dentro cuando llega una petición.
- Elegir un framework (o ninguno) según el problema, el equipo y el tiempo.
clave:
- A una librería la llamas tú. Un framework llama a tu código: es la inversión de control.
- Registrar una función es guardarla sin ejecutarla. El framework la ejecuta cuando toca.
- Flask es mínimo, FastAPI es para APIs con tipos y Django lo trae casi todo.
- Si HTML y CSS bastan, no uses un framework. Aprende uno bien antes de saltar a otro.
---
## Librería o framework
Las dos cosas son código que escribió otra persona y que tú aprovechas. La diferencia está en **quién manda**.

| | Librería | Framework |
| --- | --- | --- |
| Quién llama a quién | Tu código llama a la librería. | El framework llama a tu código. |
| Quién decide la estructura | Tú. | El framework, en gran parte. |
| Comparación | Una caja de herramientas. | Una casa con las paredes puestas: tú decides los muebles. |
| Cambiarla por otra | Suele ser fácil. | Suele ser caro: todo el proyecto sigue sus reglas. |
| Ejemplos | `math`, `requests`, React | Flask, Django, Next.js, Angular |

A que el framework llame a tu código se le dice **inversión de control**. Suena difícil, pero ya lo has visto: escribes una función, la marcas con una dirección, y un día alguien visita esa dirección y tu función se ejecuta. Tú nunca escribiste la llamada.

React se presenta como una **librería** para pintar interfaces. Mucha gente la llama framework porque se usa rodeada de otras piezas. Si en una entrevista dices "React es una librería y Next.js es un framework construido encima", estarás en lo correcto.

## Qué te da un framework web
Casi todas las webs necesitan lo mismo. Un framework lo trae hecho y probado:

- **Enrutador**: decide qué función atiende cada dirección.
- **Lectura de la petición**: parámetros, formularios, JSON y cabeceras.
- **Respuestas**: HTML, JSON y códigos de estado.
- **Plantillas o componentes**: HTML con huecos que se rellenan con datos.
- **Seguridad básica**: por ejemplo, escapar el texto para que nadie meta código en tu página.
- **Una forma común de ordenar el proyecto**: quien llega nuevo sabe dónde mirar.

El precio también existe: hay que aprender sus reglas, actualizarlo y aceptar su manera de hacer las cosas.

## Qué pasa por dentro
Este es el viaje de una petición en cualquier framework del servidor:

~~~
1. Llega          GET /hola
2. Capas previas  registrar la visita, comprobar la sesión...
3. Enrutador      busca qué función está apuntada para /hola
4. Tu función     hace el trabajo y devuelve algo
5. Respuesta      el framework lo convierte en HTTP
6. Capas previas  otra vez, de salida
~~~

A las capas de los pasos 2 y 6 se les llama **middleware**.

El paso 3 parece magia, pero es un **diccionario**. La clave es la dirección y el valor es la función. Para entenderlo hace falta una idea de Python: **una función es un valor**, y se puede guardar sin ejecutarla.

~~~
def llover():
    return "Coge el paraguas"

consejos = {}
consejos["lluvia"] = llover      # guarda la función
print(consejos["lluvia"]())      # la saca y la ejecuta
~~~

Fíjate en los paréntesis. `llover` es la función. `llover()` es su resultado.

### El decorador
Escribir la línea del diccionario a mano cansa. Un **decorador** la escribe por ti. La línea con `@` se pone encima de la función y se la entrega a otra función:

~~~
def consejo(tiempo):          # recibe el dato del decorador
    def anotar(f):            # recibe la función de abajo
        consejos[tiempo] = f
        return f              # la devuelve sin cambios
    return anotar

@consejo("sol")
def solear():
    return "Ponte crema"
~~~

Python lee `@consejo("sol")` como: "llama a `consejo("sol")` y pásale `solear` a lo que devuelva". Con esta idea ya puedes leer `@app.get("/hola")` sin miedo. En el primer reto construyes uno.

## Los frameworks de esta ruta
| Framework | Lenguaje | Dónde se ejecuta | Su idea | Encaja en |
| --- | --- | --- | --- | --- |
| **Flask** | Python | Servidor | Núcleo mínimo. Tú eliges las piezas. | Servicios pequeños, prototipos. |
| **FastAPI** | Python | Servidor | Los tipos validan y documentan la API. | APIs, servicios de datos e IA. |
| **Django** | Python | Servidor | "Con las pilas incluidas": usuarios, ORM y panel. | Tiendas, webs de gestión, contenido. |
| **Vue** | JavaScript | Navegador | Progresivo: desde un trocito hasta la web entera. | Interfaces, webs que ya existen. |
| **Next.js** | JavaScript | Servidor y navegador | React con rutas y páginas del servidor. | Webs con React que deben cargar rápido y salir en buscadores. |
| **Angular** | TypeScript | Navegador (y servidor si se activa) | Plataforma completa y oficial. | Aplicaciones grandes con muchos equipos. |

React y Express no están aquí porque tienen su propia ruta: **Frontend y Node**. Si no la has hecho, pasa por ella antes del nivel 4 de esta.

## Cómo elegir
Contesta en orden. Cuando una respuesta deje una sola opción, has terminado.

1. **¿Lo necesito?** ¿Hay datos que cambian, usuarios o muchas páginas parecidas? Si no, la respuesta es ninguno.
2. **¿Qué sabe el equipo?** Un framework peor que todos dominan suele ganar a uno mejor que nadie conoce.
3. **¿Es servidor, interfaz o las dos cosas?** Django y Angular no compiten entre sí: pueden ir juntos.
4. **¿Quiero que venga todo o elegir yo?** Un panel de administración hecho ahorra semanas. Pero si solo tienes dos rutas, sobra.
5. **¿Está vivo?** Mira la fecha de la última versión y si la documentación está al día.

## Cuándo NO usar un framework
- **Una página fija**: un folleto, un menú, una invitación. Con HTML y CSS es más rápida y no hay nada que actualizar.
- **Un script**: leer un archivo y mandar un correo no necesita rutas.
- **Una web que gestionará alguien que no programa**: mejor WordPress. Tiene su propia ruta aquí.
- **Mientras aprendes lo básico**: si aún no distingues un GET de un POST, el framework te tapará lo que falla.

Decir "aquí no hace falta" también es saber de frameworks. En una entrevista se valora mucho.

## Qué piden las ofertas
Lee las ofertas como una lista de deseos, no como un examen. Suelen seguir estos patrones:

| Si la oferta dice... | Suele significar... |
| --- | --- |
| "Python y sus frameworks" | Uno bien aprendido (Django, FastAPI o Flask) y saber en qué se diferencian. |
| "Backend con APIs REST" | Rutas, validación, códigos de estado, SQL y pruebas. |
| "React / Next.js" | React primero. Next.js después. |
| "Angular y TypeScript" | Empresas grandes, banca, consultoras. |
| "Full stack" | Un framework de servidor y otro de interfaz, sin ser experto en los dos. |

Lo que se transfiere de uno a otro es lo que más vale: HTTP, SQL, validar datos, Git y probar el código. Quien domina Flask aprende FastAPI en días.

## En qué orden aprenderlos
1. **Python o JavaScript** con soltura: funciones, listas, diccionarios y objetos.
2. **HTTP**: métodos, códigos de estado y JSON.
3. **Uno pequeño**: Flask o Express. Se ve todo lo que pasa.
4. **Uno para trabajar**: FastAPI si te gustan las APIs y los datos, o Django si quieres hacer webs completas.
5. **Una interfaz**: React y luego Next.js, o Vue, o Angular. Mira cuál piden cerca de ti.
6. **Un proyecto tuyo**, publicado y con pruebas. Vale más que cinco tutoriales a medias.

No aprendas dos a la vez. Haz el mismo proyecto pequeño, por ejemplo una lista de tareas, en el primero que elijas. Cuando pases al segundo, repítelo: verás qué cambia y qué no.
