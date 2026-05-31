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
