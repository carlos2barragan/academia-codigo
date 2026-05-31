---
id: l-diseno-paradigmas
grupo: diseno
min: 16
titulo: Paradigmas de programación: las formas de pensar el código
resumen: Imperativo, procedural, orientado a objetos, funcional y por eventos, el mismo problema resuelto de cada forma, con dibujos, cuándo usar cada uno y cómo se mezclan en un proyecto real.
practica: dc-4, dc-5, dc-6
objetivos:
- Explicar con tus palabras qué es un paradigma de programación.
- Reconocer cada paradigma al leer código.
- Resolver el mismo problema de forma imperativa, funcional y orientada a objetos.
- Elegir el paradigma que encaja con cada parte de un proyecto.
clave:
- Un paradigma es una forma de organizar el código y de pensar el problema, no un lenguaje.
- Imperativo: dices paso a paso CÓMO hacerlo. Declarativo y funcional: dices QUÉ quieres.
- Orientado a objetos: juntas los datos con las funciones que los cambian.
- Funcional: funciones puras que no cambian nada de fuera; fáciles de probar.
- Por eventos: el código reacciona cuando pasa algo (un clic, un mensaje, un pedido nuevo).
- Los proyectos reales mezclan paradigmas: lo importante es ser coherente en cada parte.
---
## Qué es un paradigma
Un **paradigma** es una **forma de pensar y organizar el código**. Es como las formas de dar indicaciones para llegar a un sitio:

- "Sal, gira a la derecha, anda 200 metros, gira a la izquierda" → **imperativo** (los pasos).
- "Quiero llegar a la plaza Mayor" (y el GPS decide cómo) → **declarativo** (el resultado).

Un lenguaje no es un paradigma: **Python, JavaScript y Java permiten varios**. Lo que cambia es cómo decides escribir.

~~~
                     PARADIGMAS
          ┌──────────────┴───────────────┐
     IMPERATIVOS                    DECLARATIVOS
   (dices el CÓMO)                (dices el QUÉ)
   ├── Procedural                  ├── Funcional
   └── Orientado a objetos         └── SQL, HTML, consultas

     + Por eventos: una forma de ORGANIZAR el flujo,
       que se combina con cualquiera de los anteriores
~~~

Vamos a resolver **el mismo problema** de cada forma: *"de una lista de notas, calcula la media de los aprobados (nota ≥ 5)"*.

## 1. Imperativo: paso a paso
Le dices al ordenador **cada paso** y vas cambiando variables:

~~~
notas = [3, 7, 5, 9, 4]
suma = 0
cuantos = 0
for n in notas:
    if n >= 5:
        suma = suma + n
        cuantos = cuantos + 1
media = suma / cuantos
~~~

- **Ventaja**: es lo más directo; se lee como una receta.
- **Problema**: cuando crece, muchas variables cambiando a la vez son difíciles de seguir.
- **Cuándo**: scripts cortos, algoritmos, el interior de una función.

## 2. Procedural: recetas con nombre
Es imperativo, pero **agrupado en funciones** (procedimientos) con nombre:

~~~
def aprobados(notas):
    resultado = []
    for n in notas:
        if n >= 5:
            resultado.append(n)
    return resultado

def media(numeros):
    return sum(numeros) / len(numeros)

print(media(aprobados([3, 7, 5, 9, 4])))
~~~

~~~
 programa principal
      │
      ├──▶ aprobados(notas) ──▶ [7, 5, 9]
      │
      └──▶ media([7, 5, 9]) ──▶ 7.0
~~~

- **Ventaja**: cada función se entiende, se prueba y se reutiliza por separado.
- **Cuándo**: casi siempre. Es la base de todo lo demás: C, scripts de Python, Bash.

## 3. Orientado a objetos (POO): datos + comportamiento juntos
Creas **objetos** que guardan sus datos y saben hacer cosas con ellos:

~~~
class Curso:
    def __init__(self, notas):
        self.notas = notas                    # los DATOS

    def aprobados(self):                      # el COMPORTAMIENTO
        return [n for n in self.notas if n >= 5]

    def media_aprobados(self):
        a = self.aprobados()
        return sum(a) / len(a)

curso = Curso([3, 7, 5, 9, 4])
print(curso.media_aprobados())
~~~

~~~
┌──────────── Curso ────────────┐
│ datos:   notas                │
│ métodos: aprobados()          │
│          media_aprobados()    │
└───────────────────────────────┘
~~~

- **Ventaja**: modela bien "cosas" del mundo real (usuarios, pedidos, cuentas) que tienen estado y reglas.
- **Problema**: si se abusa (clases para todo, herencias profundas) se vuelve rígido.
- **Cuándo**: aplicaciones con entidades que tienen estado: tiendas, juegos, sistemas de gestión. Lo verás a fondo en la lección siguiente.

## 4. Funcional: transformar sin cambiar nada
Construyes el resultado **encadenando funciones puras**: reciben datos y devuelven datos nuevos, **sin modificar nada de fuera**.

~~~
notas = [3, 7, 5, 9, 4]
aprobados = [n for n in notas if n >= 5]    # filtrar
media = sum(aprobados) / len(aprobados)     # reducir
~~~

~~~
[3, 7, 5, 9, 4] ──filter(≥5)──▶ [7, 5, 9] ──sum/len──▶ 7.0
     (la lista original NO cambia en ningún paso)
~~~

Las tres herramientas clásicas: **map** (transformar cada elemento), **filter** (quedarse con algunos) y **reduce** (juntarlos en uno, como `sum`).

| Función pura ✅ | Función impura ❌ |
| --- | --- |
| Mismo dato de entrada → siempre el mismo resultado | Depende de la hora, de un archivo o de una variable global |
| No cambia nada de fuera | Modifica la lista que le pasas, escribe en disco, imprime |
| `def doble(x): return x * 2` | `def doble(lista): lista.append(...)` |

- **Ventaja**: muy fácil de probar y de razonar; no hay sorpresas por datos que cambian a escondidas.
- **Cuándo**: transformar datos (listas, informes, ETL), cálculos, React en el frontend.

## 5. Por eventos: reaccionar cuando pasa algo
El programa no sigue un orden fijo: **espera a que pase algo** (un evento) y ejecuta las funciones **suscritas** a ese evento.

~~~
                      ┌──▶ enviar_correo(pedido)
 "pedido_nuevo" ──────┼──▶ restar_stock(pedido)
   (evento)           └──▶ avisar_almacen(pedido)

 Quien emite el evento NO sabe quién lo escucha.
~~~

~~~
suscritos = {}

def on(evento, funcion):
    suscritos.setdefault(evento, []).append(funcion)

def emitir(evento, dato):
    for funcion in suscritos.get(evento, []):
        funcion(dato)

on("pedido_nuevo", lambda p: print("Correo para", p))
emitir("pedido_nuevo", "pedido 42")
~~~

- **Ventaja**: añades reacciones nuevas sin tocar el código que emite el evento.
- **Problema**: cuesta seguir el flujo ("¿quién reacciona a esto?").
- **Cuándo**: interfaces (clics), servidores, webhooks, colas de mensajes, automatizaciones.

## Tabla para elegir
| Necesitas... | Paradigma |
| --- | --- |
| Un script corto o un algoritmo | Imperativo / procedural |
| Modelar cosas con estado y reglas (cuentas, pedidos) | Orientado a objetos |
| Transformar datos de forma fiable | Funcional |
| Reaccionar a clics, mensajes o sucesos | Por eventos |
| Pedir datos a una base de datos | Declarativo (SQL) |

## Cómo se mezclan en un proyecto real
Una tienda online típica usa **todos a la vez**, cada uno donde encaja:

~~~
┌──────────────────────────────────────────────┐
│ Interfaz: botón "Comprar"     → POR EVENTOS   │
├──────────────────────────────────────────────┤
│ Pedido, Carrito, Cliente      → OBJETOS       │
├──────────────────────────────────────────────┤
│ Calcular totales y descuentos → FUNCIONAL     │
├──────────────────────────────────────────────┤
│ Guardar y buscar pedidos      → SQL           │
└──────────────────────────────────────────────┘
~~~

## Tips
- **Empieza procedural**: funciones pequeñas con buen nombre. Es la base de todo.
- **Prefiere funciones puras** siempre que puedas: devuelve datos nuevos en vez de modificar los que te pasan.
- **Usa una clase** cuando tengas datos que viajan juntos y reglas que los protegen.
- **Usa eventos** cuando varias partes deban reaccionar a lo mismo sin conocerse.

## Así sí y así no
- **Sí** elige el paradigma por el problema, no por moda.
- **Sí** mantén puras las funciones de cálculo: son las más fáciles de probar.
- **No** crees una clase solo para meter una función dentro.
- **No** modifiques la lista que te pasan sin avisar: devuelve una nueva.
- **No** abuses de los eventos para todo: un flujo que nadie puede seguir es peor que una llamada directa.
