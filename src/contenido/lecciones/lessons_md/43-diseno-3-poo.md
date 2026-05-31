---
id: l-diseno-poo
grupo: diseno
min: 20
titulo: Programación orientada a objetos: crear y usar clases
resumen: Clases y objetos, atributos y métodos, encapsulación, herencia, composición, polimorfismo y los principios SOLID, en Python con su equivalente en Java y con diagramas UML sencillos.
practica: dc-7, dc-8, dc-9
objetivos:
- Crear una clase con su constructor, atributos y métodos, y crear objetos con ella.
- Proteger las reglas de un objeto con encapsulación.
- Elegir entre herencia y composición.
- Usar polimorfismo para tratar objetos distintos de la misma forma.
- Leer y dibujar un diagrama de clases sencillo.
clave:
- Una clase es el molde; un objeto es cada cosa hecha con ese molde.
- __init__ prepara el objeto; self es "este objeto".
- Encapsulación: el objeto protege sus datos y solo se cambian con sus métodos, que validan las reglas.
- Herencia es "es un" (un Perro es un Animal); composición es "tiene un" (un Coche tiene un Motor).
- Prefiere composición sobre herencia: es más flexible.
- Polimorfismo: objetos distintos responden al mismo método, cada uno a su manera.
---
## Clase y objeto: el molde y la galleta
Una **clase** es un **molde**: describe qué datos tiene algo y qué sabe hacer. Un **objeto** es **cada cosa concreta** hecha con ese molde.

~~~
      CLASE (el molde)                 OBJETOS (las galletas)
┌──────────────────────────┐     ┌─────────────────┐ ┌─────────────────┐
│ Perro                    │ ──▶ │ nombre = "Toby" │ │ nombre = "Luna" │
│ atributos: nombre, edad  │     │ edad   = 3      │ │ edad   = 5      │
│ métodos:   ladrar()      │     └─────────────────┘ └─────────────────┘
└──────────────────────────┘
~~~

- **Atributos**: los datos de cada objeto (`nombre`, `edad`).
- **Métodos**: las funciones que pertenecen a la clase (`ladrar()`).

## Crear una clase
~~~
class Perro:
    def __init__(self, nombre, edad):   # el constructor: se ejecuta al crear el objeto
        self.nombre = nombre            # self.algo = un atributo de ESTE objeto
        self.edad = edad

    def ladrar(self):                   # un método: siempre recibe self primero
        return f"{self.nombre} dice ¡guau!"

toby = Perro("Toby", 3)                 # crear un objeto (una instancia)
luna = Perro("Luna", 5)
print(toby.ladrar())                    # Toby dice ¡guau!
print(luna.edad)                        # 5
~~~

**`self`** significa "este objeto". Cuando escribes `toby.ladrar()`, Python ejecuta `Perro.ladrar(toby)`: `self` es `toby`.

El mismo código en **Java**:

~~~
public class Perro {
    private String nombre;
    private int edad;

    public Perro(String nombre, int edad) {   // constructor
        this.nombre = nombre;                  // this = self
        this.edad = edad;
    }

    public String ladrar() {
        return nombre + " dice ¡guau!";
    }
}

Perro toby = new Perro("Toby", 3);
~~~

## Los cuatro pilares
~~~
                    POO
   ┌──────────┬─────────┴──────┬──────────────┐
ENCAPSULAR  ABSTRAER       HEREDAR       POLIMORFISMO
 proteger    ocultar        reutilizar    mismo mensaje,
 los datos   los detalles   un molde      distinta respuesta
~~~

### 1. Encapsulación: el objeto protege sus reglas
Los datos no se tocan "a mano" desde fuera: se cambian con **métodos que validan**. Así el objeto nunca queda en un estado imposible (como un saldo negativo).

~~~
class Cuenta:
    def __init__(self):
        self._saldo = 0                 # _ = "privado": no lo toques desde fuera

    @property
    def saldo(self):                    # se lee como cuenta.saldo, pero no se puede asignar
        return self._saldo

    def depositar(self, cantidad):
        if cantidad <= 0:
            raise ValueError("La cantidad debe ser positiva")
        self._saldo += cantidad

c = Cuenta()
c.depositar(100)
print(c.saldo)      # 100
c.saldo = 999       # AttributeError: no se puede
~~~

En Python, `_nombre` es una **convención**: avisa de que es interno. En Java se usa `private` y el compilador lo impide.

### 2. Abstracción: usar sin saber cómo funciona por dentro
Quien usa `c.depositar(100)` no necesita saber cómo se guarda el saldo. Como el volante de un coche: lo giras sin conocer la dirección asistida.

### 3. Herencia: "es un"
Una clase **hija** recibe todo lo de la **madre** y puede añadir o cambiar cosas:

~~~
class Animal:
    def __init__(self, nombre):
        self.nombre = nombre
    def sonido(self):
        return "..."

class Gato(Animal):                     # Gato ES UN Animal
    def sonido(self):                   # sobrescribe el de Animal
        return "miau"

class Vaca(Animal):
    def sonido(self):
        return "muu"
~~~

~~~
          ┌────────────┐
          │   Animal   │
          │ sonido()   │
          └─────▲──────┘
         ┌──────┴──────┐        ▲ = "hereda de"
   ┌─────┴────┐  ┌─────┴────┐
   │   Gato   │  │   Vaca   │
   │ sonido() │  │ sonido() │
   └──────────┘  └──────────┘
~~~

Para usar el constructor de la madre desde la hija: `super().__init__(nombre)`.

### 4. Polimorfismo: el mismo mensaje, distinta respuesta
Objetos distintos responden al **mismo método**, cada uno a su manera. El código que los usa **no necesita saber de qué tipo son**:

~~~
animales = [Gato("Michi"), Vaca("Lola")]
for a in animales:
    print(a.nombre, a.sonido())     # sin ningún if por tipo
~~~

Si mañana añades `Pato`, este bucle **no cambia**. Esa es la gracia: añadir tipos sin tocar el código que ya funciona.

## Herencia o composición
- **Herencia** = "**es un**": un `Gato` es un `Animal`.
- **Composición** = "**tiene un**": un `Coche` tiene un `Motor`; un `Pedido` tiene `Lineas`.

~~~
class Motor:
    def arrancar(self):
        return "brrr"

class Coche:
    def __init__(self, motor):
        self.motor = motor              # Coche TIENE UN Motor

    def arrancar(self):
        return self.motor.arrancar()    # delega en su pieza
~~~

~~~
 ┌─────────┐ tiene un ┌─────────┐
 │  Coche  │◆────────▶│  Motor  │      ◆ = composición
 └─────────┘          └─────────┘
~~~

**Prefiere composición.** Con herencia, la hija queda atada a la madre para siempre; con composición puedes cambiar la pieza (`Coche(MotorElectrico())`) sin tocar `Coche`. Usa herencia solo cuando "es un" sea verdad de verdad y la jerarquía sea corta (1 o 2 niveles).

## Leer un diagrama de clases (UML)
~~~
┌──────────────────────┐
│ Cuenta               │  ← nombre de la clase
├──────────────────────┤
│ - saldo: float       │  ← atributos ( - privado, + público )
├──────────────────────┤
│ + depositar(c)       │  ← métodos
│ + retirar(c)         │
└──────────────────────┘
~~~

| Flecha | Significa | Ejemplo |
| --- | --- | --- |
| `──▷` (triángulo) | hereda de ("es un") | Gato ──▷ Animal |
| `◆──` (rombo) | contiene, compuesto de ("tiene un") | Pedido ◆── Linea |
| `──>` | usa | Servicio ──> Repositorio |

## Los principios SOLID (versión corta)
Cinco consejos para que tus clases sigan siendo fáciles de cambiar:

| Letra | Principio | En una frase |
| --- | --- | --- |
| S | Responsabilidad única | Una clase, un trabajo. `Pedido` no envía correos. |
| O | Abierto/cerrado | Añade tipos nuevos sin modificar el código que ya funciona (polimorfismo). |
| L | Sustitución de Liskov | Una hija debe poder usarse donde se usa la madre sin romper nada. |
| I | Segregación de interfaces | Mejor varias interfaces pequeñas que una enorme. |
| D | Inversión de dependencias | Depende de abstracciones: pasa las piezas por el constructor (como el Motor). |

## Cómo diseñar tus clases paso a paso
1. Escribe en una frase qué hace el programa: "Un **cliente** hace un **pedido** con varios **productos**".
2. Los **sustantivos** son candidatos a clase: Cliente, Pedido, Producto.
3. Los **verbos** son candidatos a método: hacer pedido → `pedido.agregar(producto)`.
4. Decide las relaciones: ¿"es un" (herencia) o "tiene un" (composición)?
5. Dibuja el diagrama en papel antes de escribir código.
6. Pon las reglas (validaciones) dentro de los métodos de la clase dueña de los datos.

## Tips
- **Nombres**: clases en singular y `PascalCase` (`Pedido`), métodos con verbo (`calcular_total`).
- **`__str__`** hace que `print(objeto)` muestre algo legible; **`@dataclass`** crea clases de datos sin escribir el `__init__`.
- **Valida en el constructor**: un objeto mal creado es un bug esperando a ocurrir.
- **Lanza excepciones** (`ValueError`) cuando te piden algo imposible, en vez de devolver `None` o imprimir un error.

## Así sí y así no
- **Sí** una clase cuando hay datos que van juntos con reglas que protegerlos.
- **Sí** composición para juntar piezas; herencia solo para "es un" claro.
- **Sí** polimorfismo en vez de cadenas de `if tipo == ...`.
- **No** atributos que se cambian desde fuera saltándose las reglas.
- **No** clases "Dios" que lo hacen todo (`Gestor`, `Manager`, `Utilidades`).
- **No** herencias de 4 niveles: nadie sabe de dónde sale cada método.
