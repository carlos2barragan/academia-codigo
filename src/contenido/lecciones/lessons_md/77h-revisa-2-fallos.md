---
id: l-rv-fallos
grupo: revisa
min: 11
titulo: Los fallos que más se repiten en código de IA
resumen: Funciones inventadas, listas compartidas, SQL pegado, consultas de más y errores callados. Cómo es cada uno y qué señal lo delata.
practica: rv-2, rv-3, rv-4, rv-5, rv-7
objetivos:
- Reconocer seis fallos frecuentes por su señal.
- Comprobar si una función existe antes de fiarte.
- Detectar un código lento sin esperar a producción.
clave:
- Una función con un nombre lógico puede no existir. Búscala en la documentación oficial.
- Cuenta cuántas veces se pregunta a la base de datos.
- Un except vacío no arregla el error, lo esconde.
---
## 1. La función que no existe
Una IA escribe lo que **suena probable**. A veces mezcla dos lenguajes, usa una función de otra versión o recomienda una librería que nadie ha publicado.

~~~
texto.reverse()        # Python: los textos no tienen reverse
lista.reverse()        # existe, pero devuelve None
texto[::-1]            # esto sí da la vuelta a un texto
~~~

**Señal:** un nombre que no has usado nunca. **Qué hacer:** búscalo en la documentación oficial y ejecútalo solo.

Con las **librerías** ten más cuidado: alguien puede publicar una con malas intenciones usando ese nombre inventado. Antes de instalar, mira quién la mantiene y desde cuándo existe.

## 2. La lista compartida
~~~
def apuntar(nombre, lista=[]):     # esa lista se crea UNA vez
    lista.append(nombre)
    return lista

apuntar("Ana")    # ["Ana"]
apuntar("Leo")    # ["Ana", "Leo"]   ← ¿qué hace aquí Ana?
~~~

**Señal:** `=[]` o `={}` en los parámetros. **Qué hacer:** pon `=None` y crea la lista dentro.

## 3. El texto pegado en el SQL
~~~
f"... WHERE ciudad = '{ciudad}'"       # el texto se ejecuta
"... WHERE ciudad = ?", (ciudad,)      # el texto solo es un dato
~~~

**Señal:** una `f` delante de una consulta. **Qué hacer:** usa `?` para los valores. Los **nombres de columna** no admiten `?`: compáralos con una lista de los permitidos.

## 4. La consulta dentro del bucle
~~~
autores = consulta("todos los autores")          # 1 consulta
for a in autores:
    consulta("los libros de", a)                 # 1 más por autor
~~~

Con 3 autores son 4 consultas. Con 10.000 son 10.001. Se llama **N+1** y en tu ordenador no se nota.

**Señal:** una consulta o una petición dentro de un `for`. **Qué hacer:** pídelo todo junto con un `JOIN`. Y prueba con muchos datos, no con tres.

## 5. El error callado
~~~
try:
    guardar(pedido)
except Exception:
    pass                # el pedido se perdió y nadie lo sabe
~~~

El programa ya no se cae. Tampoco avisa. Es de los fallos más caros, porque se descubre semanas después.

**Señal:** `except` con `pass`, o que devuelve 0 o una lista vacía. **Qué hacer:** atrapa solo el error que esperas y **deja constancia** de lo que falló.

## 6. El cambio que nadie pidió
Pides arreglar un botón y el cambio toca nueve archivos: ha renombrado cosas, ha quitado una comprobación "que sobraba" y ha actualizado una librería.

**Señal:** líneas borradas que no tienen que ver con el encargo. **Qué hacer:** lee **primero lo que se borró**. Lo que no se pidió, fuera, o en otro cambio.

## Tabla para tener a mano
| Si ves esto | Pregunta esto |
| --- | --- |
| Un nombre desconocido | ¿Existe en mi versión? |
| `=[]` en los parámetros | ¿Se comparte entre llamadas? |
| `f"SELECT` | ¿Qué parte escribe el usuario? |
| Consulta dentro de un `for` | ¿Cuántas son con 10.000 filas? |
| `except: pass` | ¿Cómo me entero de que falló? |
| Líneas borradas | ¿Para qué estaban? |
