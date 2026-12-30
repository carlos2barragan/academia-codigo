---
id: l-seg-entrada
grupo: seguro
min: 16
titulo: No te fíes de lo que entra: formularios, archivos y direcciones
resumen: Cómo un texto se convierte en un ataque, y cómo pararlo en formularios, consultas, páginas, archivos y enlaces.
practica: sg-1, sg-2, sg-3, sg-4
objetivos:
- Validar con una lista de lo permitido.
- Evitar que un dato se convierta en código.
- Aceptar archivos y direcciones sin abrir la puerta.
clave:
- Di qué aceptas y rechaza el resto. No intentes listar todo lo malo.
- Coge solo los campos que esperas: nunca guardes el objeto entero que te mandan.
- Un dato es peligroso según dónde lo pones: en SQL, en HTML, en una ruta o en un comando.
- El nombre de un archivo subido lo decides tú.
---
## La idea que lo une todo
Casi todos estos ataques son el mismo: metes un **dato** en un sitio donde se lee como **orden**.

| Dónde lo pones | Si no te proteges | La defensa |
| --- | --- | --- |
| Una consulta SQL | Inyección SQL | Parámetros |
| Una página HTML | XSS | Escapar el texto |
| La línea de comandos | Inyección de comandos | Lista de argumentos, sin shell |
| Una ruta de archivo | Salir de la carpeta | Resolver la ruta y comprobar |
| Una petición de tu servidor | SSRF | Lista de destinos permitidos |
| El prompt de una IA | Prompt injection | Tratarlo como dato y limitar permisos |

## Validar: la lista de lo permitido
Comprueba en este orden: **tipo, tamaño, formato y significado**.

~~~
def leer_edad(datos):
    edad = datos.get("edad")
    if type(edad) is not int:
        raise ValueError("La edad tiene que ser un número")
    if not 0 <= edad <= 120:
        raise ValueError("La edad no es válida")
    return edad
~~~

Una lista de lo prohibido siempre se queda corta: bloqueas `<script>` y entran con `<img onerror=...>`.

## Coge solo lo que esperas
Tu formulario manda nombre y correo. Alguien abre las herramientas del navegador y añade un campo:

~~~
{"nombre": "Eva", "email": "eva@correo.com", "rol": "admin"}
~~~

Si tu código guarda **todo** lo que llega, acabas de crear una administradora. Se llama **asignación masiva**. Copia campo a campo, y lo que decide tu programa (rol, saldo, dueño) lo pones tú.

## SQL: siempre con parámetros
~~~
# Mal: con email = "' OR '1'='1" devuelve a todo el mundo
db.execute(f"SELECT * FROM usuarios WHERE email = '{email}'")

# Bien: el dato viaja aparte y nunca se lee como orden
db.execute("SELECT * FROM usuarios WHERE email = ?", (email,))
~~~

Los parámetros sirven para **valores**. El nombre de una columna no se puede pasar así: compáralo con una lista tuya.

## XSS: texto que se ejecuta en el navegador de otros
Alguien escribe `<script>...</script>` en un comentario. Si lo pintas tal cual, se ejecuta en el navegador de quien lo lee, con su sesión abierta.

- **Escapa** al mostrar: `<` pasa a ser `&lt;`. React, Vue, Angular y las plantillas de Django ya lo hacen.
- Cuidado con las puertas de atrás: `innerHTML`, `dangerouslySetInnerHTML`, `v-html`, `|safe`.
- En un enlace, escapar no basta: `javascript:alert(1)` no lleva ni un `<`. Acepta solo `http` y `https`.
- Una cabecera **Content-Security-Policy** es la segunda red, por si se te escapa uno.

## Comandos: sin shell
~~~
# Mal: con nombre = "a.png; rm -rf ~" ejecuta las dos cosas
subprocess.run(f"convert {nombre} salida.jpg", shell=True)

# Mejor: cada argumento va separado
subprocess.run(["convert", nombre, "salida.jpg"])
~~~

Aun así, un nombre que empieza por `-` se lee como una opción. Si inventas tú el nombre del archivo, ese problema desaparece.

## Archivos
**Al servirlos**, alguien pide `../../.env`. Junta la carpeta y el nombre, resuelve la ruta final y comprueba que **sigue dentro**. En un servidor real usa `Path.resolve()` y `is_relative_to()`: también siguen los enlaces del disco que apuntan a otra carpeta.

**Al recibirlos:**

1. Tamaño máximo, comprobado mientras llega.
2. Tipo según el **contenido**. La extensión y el `Content-Type` los escribe quien envía.
3. Nombre inventado por ti.
4. Guardado fuera de la carpeta pública, o en un almacenamiento aparte.
5. Si es una imagen, vuelve a generarla: elimina sorpresas y también la ubicación GPS.

Nunca abras con `pickle` un archivo ajeno: al leerlo puede ejecutar código. Para intercambiar datos, usa JSON.

## SSRF: tu servidor hace recados peligrosos
Tu app pide "pega el enlace de tu foto" y tu servidor la descarga. Alguien pega `http://localhost:5432` o la dirección interna donde la nube guarda credenciales. Tu servidor **sí** llega hasta ahí.

- Acepta solo **https** y una lista de dominios.
- Compara el dominio **entero**: `misfotos.com.malo.net` no es `misfotos.com`.
- No sigas redirecciones sin volver a comprobar.
- Si tienes que aceptar cualquier dirección, comprueba también que la IP no sea interna y sepáralo del resto de tu red.

## Así sí y así no
- **Sí** valida en el servidor, aunque ya lo haga el formulario.
- **Sí** responde con un error claro para la persona y sin detalles internos.
- **No** "limpies" un dato malo para aprovecharlo: recházalo.
- **No** construyas consultas, comandos o HTML pegando textos.

## Para seguir
- [Repositorio SQL seguro](#/reto/bk-7) y [Arregla la inyección SQL](#/reto/ops-1): consultas con parámetros.
- [Defensa contra prompt injection](#/reto/ia-3): lo mismo con modelos de IA.
