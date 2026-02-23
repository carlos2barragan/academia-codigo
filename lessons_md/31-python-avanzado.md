---
id: l-py-avanzado
grupo: python
min: 12
titulo: Python avanzado: decoradores, generadores y asyncio
resumen: Funciones que envuelven funciones, secuencias perezosas con yield y concurrencia cooperativa con async/await.
practica: py-4, py-5, py-6
clave:
- Un decorador es una función que recibe una función y devuelve otra; usa functools.wraps para conservar el nombre.
- Un generador produce valores bajo demanda con yield y usa memoria constante.
- async/await permite miles de esperas de red sin hilos: una tarea cede el control cuando espera.
- Un Semaphore limita cuántas tareas corren a la vez.
---
Tres herramientas que distinguen a quien "sabe Python" de quien solo lo usa.

## Decoradores
En Python las funciones son valores: se pueden pasar y devolver. Un **decorador** aprovecha eso para **añadir comportamiento** a una función sin tocarla.

~~~
import functools

def avisar(func):
    @functools.wraps(func)            # conserva __name__ y la docstring
    def envoltura(*args, **kwargs):
        print(f"llamando a {func.__name__}")
        resultado = func(*args, **kwargs)
        print("listo")
        return resultado              # no olvides devolver lo que devuelve la original
    return envoltura

@avisar
def sumar(a, b):
    return a + b
~~~

`@avisar` sobre `sumar` equivale a `sumar = avisar(sumar)`.

- `*args, **kwargs` aceptan cualquier argumento y lo reenvían.
- `functools.wraps` evita que `sumar.__name__` pase a ser `"envoltura"`.
- Para medir tiempo usa `time.perf_counter()` (reloj de alta precisión que no salta), no `time.time()`.
- Un decorador **con parámetros** (`@reintentar(3)`) necesita un nivel más: una función que recibe los parámetros y devuelve el decorador.

Usos reales: medir tiempos, reintentar, cachear (`functools.lru_cache`), registrar, comprobar permisos.

## Generadores
Una función con `yield` no devuelve una lista: devuelve un **generador** que entrega un valor cada vez que se le pide.

~~~
def contar_desde(n):
    while True:
        yield n
        n += 1

g = contar_desde(5)
next(g)   # 5
next(g)   # 6
~~~

Ventajas:
- **Memoria constante**: no guarda la secuencia entera, solo el estado actual. Puede ser infinito.
- **Perezoso**: calcula solo lo que consumes.

Para tomar un trozo de una secuencia infinita: `itertools.islice(generador, n)` y envuélvelo en `list(...)`. Un generador se **consume**: una vez recorrido, no se reinicia.

## asyncio: concurrencia para esperar
Un programa que descarga páginas pasa casi todo el tiempo **esperando** la red. `asyncio` aprovecha esa espera: mientras una tarea espera, otra avanza, todo en un solo hilo.

~~~
import asyncio

async def descargar(n):
    await asyncio.sleep(0.1)       # "espero" sin bloquear a las demás
    return n * 2

async def main():
    resultados = await asyncio.gather(*(descargar(i) for i in range(5)))
    print(resultados)

asyncio.run(main())
~~~

- `async def` define una **corrutina**; `await` cede el control hasta que lo esperado termine.
- `asyncio.gather` lanza varias corrutinas y devuelve sus resultados **en el orden en que las pasaste**.
- Nunca uses `time.sleep` dentro de una corrutina: bloquea todo. Usa `await asyncio.sleep`.

### Limitar la concurrencia
Lanzar 10 000 descargas a la vez saturaría al servidor. Un `Semaphore` deja pasar un máximo:

~~~
sem = asyncio.Semaphore(3)

async def con_limite(n):
    async with sem:                # solo 3 dentro a la vez
        return await descargar(n)
~~~

Esa idea se llama **backpressure**: no dejar que el trabajo se acumule más rápido de lo que se puede atender.

## Cuándo usar cada cosa
| Necesidad | Herramienta |
| --- | --- |
| Muchas esperas de red o disco | `asyncio` |
| Cálculo pesado en CPU | `multiprocessing` |
| Procesar muchos datos sin cargarlos | generadores |
| Añadir lógica transversal | decoradores |
