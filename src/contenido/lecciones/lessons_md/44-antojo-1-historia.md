---
id: l-antojo-historia
grupo: antojo
min: 25
titulo: El primer día: de las servilletas a un programa ordenado
resumen: Empieza Antojo. Modelar el negocio, escribir sus reglas, desconfiar de lo que llega, separar en capas y guardar en una base de datos.
practica: antojo-1, antojo-2, antojo-3, antojo-4, antojo-5
objetivos:
- Convertir las cosas de un negocio en clases pequeñas.
- Escribir reglas de precio que se puedan cambiar sin romper el resto.
- Validar los datos que llegan de fuera y avisar con claridad.
- Separar las reglas (servicio) de los datos (repositorio).
- Guardar datos con sqlite3 usando transacciones y parámetros.
clave:
- Antes de pantallas o bases de datos, decide qué cosas existen y qué saben hacer.
- El dinero se guarda en centavos, con números enteros.
- Cada objeto crea su propio diccionario o lista: en una dataclass se usa default_factory.
- Lo que llega de fuera se valida una vez, en la puerta.
- El servicio tiene las reglas; el repositorio solo guarda y busca.
- Los valores de una consulta van siempre con ?, nunca pegados al texto.
---
## La historia
Lunes. Entras a trabajar en **Antojo**, el negocio de pedidos de comida del barrio. Tu jefa, Marta, tiene los pedidos apuntados en servilletas y en mensajes de WhatsApp. Se pierden, se suman mal y nadie sabe qué está pagado.

Vas a construir su app en 15 etapas. En cada una aparece **un problema de verdad** y aprendes la idea que lo resuelve. No se empieza por la arquitectura grande: se empieza simple y se cambia cuando duele.

~~~
 etapa 1-5              etapa 6-10                 etapa 11-15
 un programa            clientes de verdad         una plataforma
 clases, reglas,   ──▶  API, permisos, errores, ──▶ colas, caché, reintentos,
 capas, base            proveedores, pagos          gateway, todo junto
~~~

Para no darte las respuestas, los ejemplos de estas lecciones son de otro negocio: **la florería de Lupe**.

## Modelar el negocio
**Modelar el dominio** es escribir como código las cosas de las que habla el negocio. En la florería: una flor, un ramo, un encargo.

Una **dataclass** es una forma corta de crear una clase que guarda datos. Python escribe el `__init__` por ti:

~~~
from dataclasses import dataclass, field

@dataclass
class Ramo:
    para: str
    flores: list = field(default_factory=list)

r = Ramo("Julia")
r.flores.append("rosa")
~~~

Fíjate en `field(default_factory=list)`. Significa: "cada ramo nuevo estrena **su propia** lista". Si escribes `flores: list = []`, Python se niega y lanza un error, porque todos los ramos compartirían la misma lista. Con un diccionario es igual: `default_factory=dict`.

### El dinero va en centavos
~~~
print(0.1 + 0.2)      # 0.30000000000000004
~~~
Los decimales de la computadora no son exactos. Por eso el precio se guarda como número entero de centavos: 1990 son $19.90.

### Acumular en un diccionario
`.get(llave, 0)` devuelve lo que haya, o 0 si no hay nada:

~~~
votos = {}
for nombre in ["lirio", "rosa", "lirio"]:
    votos[nombre] = votos.get(nombre, 0) + 1
# {"lirio": 2, "rosa": 1}
~~~

Y para sumar algo de cada elemento, `sum` con un recorrido dentro:

~~~
minutos = {"podar": 10, "envolver": 4}
veces = {"podar": 2, "envolver": 5}
total = sum(minutos[tarea] * n for tarea, n in veces.items())   # 40
~~~

## Las reglas del negocio
Las promociones cambian cada semana. Si todas viven en un `if` gigante, cada cambio es un riesgo. Mejor: **una función por regla** y una lista con todas.

~~~
def extra_domingo(ramo, dia):
    if dia != "domingo":
        return 0
    return 500

def extra_urgente(ramo, dia):
    return 800 if len(ramo) > 12 else 0

EXTRAS = [extra_domingo, extra_urgente]          # sin paréntesis: no se llaman todavía

suma = sum(extra(["rosa"] * 15, "domingo") for extra in EXTRAS)   # 1300
~~~

Aquí los extras **se suman**. En otro negocio puede que solo valga **el mayor**: para eso está `max` en lugar de `sum`. Lee siempre qué pide el negocio.

Dos cosas que usarás mucho:
- La **división entera** `//` dice cuántos grupos completos hay: `7 // 3` es 2. El 15% sin decimales de un precio es `precio * 15 // 100`.
- Los **casos límite**: la lista vacía, justo la cantidad del tope, el día que no toca. Ahí se esconden los errores.

Estas funciones son **puras**: con los mismos datos dan siempre lo mismo y no cambian nada fuera. Probarlas es facilísimo.

## No te fíes de lo que llega
Un formulario puede mandar un ramo de -5 rosas, un nombre en blanco o un texto donde iba un número. Se revisa **en la puerta**, antes de usarlo, y de fuera hacia dentro: primero la forma, luego cada campo.

Para avisar, una **excepción propia** puede llevar información:

~~~
class EncargoMalo(Exception):
    def __init__(self, campo, mensaje):
        super().__init__(mensaje)
        self.campo = campo              # así la app marca la casilla que está mal

def revisar_nota(nota):
    if not isinstance(nota, str) or not nota.strip():
        raise EncargoMalo("nota", "Escribe la dedicatoria")
    return nota.strip()
~~~

- `isinstance(x, str)` pregunta si `x` es un texto.
- `"   ".strip()` quita los espacios de los lados y deja `""`.
- Trampa: para Python, `True` también es un entero (`isinstance(True, int)` es `True`). Si quieres solo enteros de verdad, usa `type(x) is int`.

## Capas: quién hace qué
Cuando hay varias entradas (web, caja, teléfono), las reglas no pueden estar copiadas en cada una.

~~~
 teléfono     mostrador     web
     └────────────┼──────────┘
                  ▼
        ┌──────────────────┐
        │     SERVICIO     │  decide: valida y calcula
        └─────────┬────────┘
                  ▼
        ┌──────────────────┐
        │   REPOSITORIO    │  solo guarda y busca
        └──────────────────┘
~~~

El servicio **recibe** el repositorio desde fuera (eso se llama **inyección de dependencias**). No sabe si guarda en memoria o en una base de datos:

~~~
class AlmacenFlores:
    def __init__(self):
        self.datos = {}

    def poner(self, nombre, cantidad):
        self.datos[nombre] = cantidad

    def cuantas(self, nombre):
        return self.datos.get(nombre, 0)

class ServicioVentas:
    def __init__(self, almacen):
        self.almacen = almacen          # usa sus métodos, nunca almacen.datos
~~~

`{**ficha, "numero": 5}` crea una **copia** del diccionario con un campo más. Devolver copias evita que alguien cambie lo guardado sin querer.

## Guardar de verdad: sqlite3
La memoria se borra al apagar. Una base de datos no. Python trae **sqlite3**:

~~~
import sqlite3

con = sqlite3.connect(":memory:")       # en un trabajo: un archivo o un servidor
con.execute("CREATE TABLE ramos (id INTEGER PRIMARY KEY, para TEXT)")

with con:                                # transacción: todo o nada
    cur = con.execute("INSERT INTO ramos (para) VALUES (?)", ("Julia",))
    numero = cur.lastrowid               # el id que puso la base

fila = con.execute("SELECT para FROM ramos WHERE id = ?", (numero,)).fetchone()
# ("Julia",)  — y si no existe, None
~~~

- **Transacción** (`with con:`): si algo falla a la mitad, no queda nada a medias.
- **Parámetros** (`?`): los valores viajan aparte del texto de la consulta. Así nadie puede colar órdenes SQL escribiendo cosas raras (**inyección SQL**).
- Una tupla de un solo elemento lleva coma: `(numero,)`.
- Una consulta de dos columnas se convierte en diccionario con `dict(...)`: cada fila es una pareja.

## En un trabajo real
- El orden de este primer día (dominio, reglas, validación, capas, datos) es el de casi cualquier backend.
- Para validar se usan librerías como Pydantic, y para la base de datos suele haber PostgreSQL. Las ideas son las mismas.
- **Cuándo no:** para un script de usar y tirar, un diccionario y un `if` bastan. La estructura se paga sola cuando el programa va a vivir y cambiar.
