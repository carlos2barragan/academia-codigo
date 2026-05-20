---
id: l-java-clases
grupo: java
min: 12
titulo: Clases, encapsulación e interfaces en Java
resumen: Estructura de una clase, métodos estáticos, atributos privados, excepciones e interfaces con polimorfismo.
practica: java-1, java-3, java-5
clave:
- Todo en Java vive dentro de una clase; main es el punto de entrada y debe ser static.
- Atributos private + métodos públicos protegen las reglas de tu objeto (encapsulación).
- IllegalArgumentException es una excepción no comprobada: señala que quien llamó se equivocó.
- Programa contra la interfaz, no contra la clase concreta: así añades tipos sin tocar el resto.
---
Java es un lenguaje **tipado y orientado a objetos**: declaras el tipo de cada variable y organizas el código en clases.

## Estructura mínima
~~~
public class Saludo {
    public static void main(String[] args) {
        System.out.println("Hola");
    }
}
~~~

- El archivo se llama igual que la clase pública: `Saludo.java`.
- `main` es donde empieza el programa. Es `static` porque se invoca **sin crear un objeto**.
- `static` significa "pertenece a la clase, no a una instancia": `Math.max(2, 3)` no necesita un `Math` creado.

## Tipos básicos
| Tipo | Ejemplo | Nota |
| --- | --- | --- |
| `int`, `long` | `42`, `42L` | Enteros |
| `double` | `3.14` | Decimales (poco exactos con dinero) |
| `boolean` | `true` | Verdadero o falso |
| `char` | `'a'` | Un carácter |
| `String` | `"hola"` | Texto (es un objeto, no un primitivo) |

Un método declara su tipo de retorno y sus parámetros:

~~~
static int doble(int x) {
    return x * 2;
}
~~~

Se compila con `javac Saludo.java` y se ejecuta con `java Saludo`.

## Encapsulación
Una clase junta **datos y comportamiento**. La regla: los atributos son `private`, y solo se tocan a través de métodos que protegen las reglas.

~~~
public class Termostato {
    private double grados;                 // nadie lo cambia desde fuera

    public void fijar(double nuevos) {
        if (nuevos < 5 || nuevos > 35) {
            throw new IllegalArgumentException("Fuera de rango: " + nuevos);
        }
        this.grados = nuevos;
    }

    public double getGrados() { return grados; }
}
~~~

¿Para qué? Para que el objeto **nunca quede en un estado inválido**. Esa promesa se llama *invariante*. Si `grados` fuera público, cualquiera lo pondría en 900.

## Excepciones
Cuando algo no se puede hacer, se lanza una excepción con `throw`:

- **No comprobadas** (hijas de `RuntimeException`, como `IllegalArgumentException`): errores de uso. No obligan a capturarlas.
- **Comprobadas** (como `IOException`): el compilador te obliga a manejarlas o declararlas con `throws`.

Valida los argumentos al entrar al método y lanza el error con un mensaje claro: facilita depurar.

## Interfaces y polimorfismo
Una **interfaz** define *qué* sabe hacer algo, sin decir *cómo*:

~~~
interface Sonido {
    String emitir();
}

class Perro implements Sonido {
    public String emitir() { return "guau"; }
}

class Gato implements Sonido {
    public String emitir() { return "miau"; }
}
~~~

Ahora puedes escribir código que trabaje con *cualquier* `Sonido`:

~~~
static void sonar(List<Sonido> animales) {
    for (Sonido s : animales) System.out.println(s.emitir());
}
~~~

Eso es **polimorfismo**: la misma llamada (`emitir()`) hace cosas distintas según el objeto real. Si mañana añades un `Vaca`, `sonar` no cambia ni una línea. Es el principio *abierto/cerrado*: abierto a extensión, cerrado a modificación.

**Evita** hacer `if (s instanceof Perro) ... else if (s instanceof Gato) ...`: es justo lo que el polimorfismo viene a evitar.

## Para recordar al practicar
- Nombra las clases en `PascalCase` y los métodos y variables en `camelCase`.
- Si un método recibe una lista de interfaces, puedes recorrerla con `for` o con streams (`stream().mapToDouble(...).sum()`).
- Lee el mensaje del compilador: indica la línea y casi siempre la causa.
