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
