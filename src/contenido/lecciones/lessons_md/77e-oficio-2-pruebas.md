---
id: l-of-pruebas
grupo: oficio
min: 15
titulo: Pruebas unitarias con pytest y en JavaScript
resumen: Qué es una prueba útil, el patrón AAA, cómo elegir casos, pytest paso a paso, los dobles de prueba y lo mismo en JavaScript con node:test y Vitest.
practica: of-5, of-6
objetivos:
- Escribir pruebas con el patrón preparar, actuar y comprobar.
- Elegir casos en los bordes, que es donde se esconden los errores.
- Sustituir una API o un correo por un doble de prueba.
clave:
- Una prueba que no puede fallar no sirve. Rompe el código a propósito y mira si se queja.
- Prueba los dos lados de cada cambio de regla: el último valor de un tramo y el primero del siguiente.
- Cada prueba tiene tres pasos, preparar, actuar y comprobar, y un nombre que cuenta la regla.
- Un doble ocupa el lugar de lo lento o externo. Para usarlo, tu función tiene que recibir sus dependencias.
---
## Para qué sirve una prueba
Una **prueba unitaria** es un trozo de código que comprueba otro trozo pequeño, normalmente una función. La ejecutas en un segundo, todas las veces que quieras.

Su valor aparece después. Dentro de tres meses cambiarás algo y las pruebas te dirán si has roto otra cosa. Sin ellas, lo descubre un cliente. Por eso las ofertas de trabajo piden pruebas: permiten **cambiar código sin miedo**.

No todas las pruebas son iguales:

| Tipo | Qué comprueba | Velocidad | Cuántas |
| --- | --- | --- | --- |
| Unitaria | Una función o una clase | Muy rápida | Muchas |
| De integración | Varias piezas juntas, por ejemplo tu código y la base de datos | Media | Bastantes |
| De extremo a extremo | La aplicación entera, como la usaría una persona | Lenta | Pocas |

## Tu primera prueba con pytest
**pytest** es la herramienta de pruebas más usada en Python. Se instala con `pip install pytest`. Busca los archivos que se llaman `test_algo.py` y ejecuta las funciones que empiezan por `test_`.

~~~
# envios.py
def coste_envio(kilos):
    if kilos <= 0:
        raise ValueError("el peso debe ser mayor que 0")
    return 4 if kilos < 10 else 9

# test_envios.py
from envios import coste_envio

def test_paquete_ligero_cuesta_4():
    assert coste_envio(3) == 4
~~~

Lo ejecutas desde la carpeta del proyecto:

~~~
pytest                 # todas
pytest -v              # con el nombre de cada una
pytest -k ligero       # solo las que llevan "ligero" en el nombre
~~~

`assert` significa "esto tiene que ser verdad". Si lo es, no pasa nada. Si no, pytest marca la prueba en rojo y te enseña los dos valores: el que salió y el que esperabas.

## AAA: preparar, actuar, comprobar
Casi todas las buenas pruebas tienen la misma forma. En inglés se llama **AAA**: Arrange, Act, Assert.

~~~
def test_anadir_un_libro_a_la_estanteria():
    estanteria = Estanteria()          # preparar
    estanteria.anadir("Momo")          # actuar
    assert estanteria.libros == ["Momo"]   # comprobar
~~~

Si una prueba mezcla varios "actuar" y varios "comprobar", seguramente son dos pruebas. Sepáralas. Así, cuando una falla, sabes qué se rompió con solo leer su nombre.

Un buen nombre cuenta la regla: `test_paquete_de_10_kilos_paga_tarifa_alta`. Un mal nombre es `test_1`.

## Qué casos elegir
No puedes probar todos los números. Elige con cabeza. Para `coste_envio`, la regla cambia en 0 y en 10:

| Caso | Entrada | Esperado |
| --- | --- | --- |
| Normal | 3 | 4 |
| Justo antes del cambio | 9 | 4 |
| Justo en el cambio | 10 | 9 |
| El borde de abajo | 0 | ValueError |
| Imposible | -2 | ValueError |

¿Por qué los **bordes**? Porque el error típico es escribir `<=` donde iba `<`. Con 3 y 50 no se nota. Con 10, sí.

Añade siempre los casos incómodos: lista vacía, texto vacío, un solo elemento, repetidos y `None` si puede llegar.

Cuando varios casos comparten la misma prueba, pytest los agrupa con **parametrize**:

~~~
import pytest

@pytest.mark.parametrize("kilos, esperado", [(3, 4), (9, 4), (10, 9)])
def test_coste_segun_peso(kilos, esperado):
    assert coste_envio(kilos) == esperado
~~~

## Probar que algo falla
Si la regla dice "lanza un error", también se comprueba. Con pytest:

~~~
def test_peso_cero_es_un_error():
    with pytest.raises(ValueError):
        coste_envio(0)
~~~

Sin pytest se hace con `try`. Llama a la función dentro del `try`, termina la prueba en el `except ValueError` y, si no ha saltado nada, haz que falle. El olvido típico es no poner esa última parte: la prueba pasa siempre.

## ¿Tu prueba vale algo?
Haz este experimento: **rompe el código a propósito**. Cambia un `<` por `<=`, un 4 por un 5, borra un `if`. Ejecuta las pruebas. Si siguen en verde, te falta un caso.

Hay herramientas que lo hacen solas y se llama **mutation testing**. En los retos de esta lección, Forja hace lo mismo con tus pruebas: las ejecuta contra versiones rotas.

La **cobertura** dice qué líneas se ejecutaron durante las pruebas. Sirve para encontrar zonas olvidadas. No demuestra que estén bien probadas: una prueba sin `assert` también cubre líneas.

## Dobles de prueba
Una función que llama a una API tiene un problema: la prueba sería lenta, necesitaría internet y no podrías provocar un fallo cuando quieras. La solución es un **doble**: un objeto con los mismos métodos que responde lo que tú digas.

| Nombre | Qué hace |
| --- | --- |
| Stub | Da respuestas preparadas |
| Spy | Apunta cómo lo llamaron |
| Fake | Una versión simple que funciona, como una base de datos en memoria |
| Mock | Lleva escrito qué llamadas espera y falla si no ocurren |

En el día a día mucha gente llama "mock" a todos. No pasa nada: lo importante es la idea.

~~~
class TraductorFalso:
    def __init__(self, respuesta):
        self.respuesta = respuesta
        self.pedidos = []

    def traducir(self, texto):
        self.pedidos.append(texto)
        return self.respuesta

def test_traduce_el_titulo():
    traductor = TraductorFalso("Hello")
    titulo = preparar_titulo("Hola", traductor)
    assert titulo == "Hello"
    assert traductor.pedidos == ["Hola"]
~~~

Funciona porque `preparar_titulo` **recibe** el traductor. Si lo creara por dentro, no podrías cambiarlo. Python trae además `unittest.mock`, que crea dobles automáticos. Empieza por los tuyos: se entienden mejor.

No abuses. Si todo es de mentira, solo pruebas tus mentiras. Usa dobles para lo externo (red, correo, reloj, pagos) y código real para lo tuyo.

## Lo mismo en JavaScript
Node trae su propia herramienta, sin instalar nada. Guarda la prueba en `envios.test.js`:

~~~
import { test } from "node:test";
import assert from "node:assert/strict";
import { costeEnvio } from "./envios.js";

test("un paquete de 10 kilos paga tarifa alta", () => {
  assert.equal(costeEnvio(10), 9);
});

test("el peso 0 es un error", () => {
  assert.throws(() => costeEnvio(0), RangeError);
});
~~~

Se ejecuta con `node --test`. Fíjate en `assert.throws`: recibe una **función** que hace la llamada. Si llamaras tú directamente, el error saltaría antes de que assert pudiera verlo. Para comparar objetos o arrays se usa `assert.deepEqual`.

En proyectos con Vite, como los de React o Vue, se usa mucho **Vitest**. Se instala con `npm install -D vitest` y se ejecuta con `npx vitest`:

~~~
import { expect, test } from "vitest";
import { costeEnvio } from "./envios.js";

test("un paquete ligero cuesta 4", () => {
  expect(costeEnvio(3)).toBe(4);
});
~~~

`toBe` compara valores simples y `toEqual` compara el contenido de objetos y arrays. Verás casi lo mismo en **Jest**, que está en muchos proyectos.

## Costumbres que funcionan
- Cuando aparezca un error, escribe primero una prueba que lo reproduzca. Tiene que fallar. Después arréglalo y se pondrá verde. Ese error no volverá sin avisar.
- Cada prueba crea sus propios datos. Si una depende de otra, el orden importa y llegan los fallos misteriosos.
- Nada de reloj, azar o red reales dentro de una prueba unitaria.
- Compara el resultado completo, no solo su longitud.
- Prueba lo que hace la función, no cómo lo hace por dentro. Así podrás mejorarla sin reescribir las pruebas.
