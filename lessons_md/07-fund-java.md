---
id: l-fund-java
grupo: fundamentos
min: 12
titulo: Lo mismo en Java: estructura de un programa
resumen: Clase, main, punto y coma, llaves y tipos declarados. Lo que necesitas antes de los retos de Java.
practica: java-1, java-2
objetivos:
- Reconocer la estructura de un programa Java: clase, main, llaves y punto y coma.
- Declarar variables con su tipo.
- Traducir if, for y funciones de Python a Java.
- Evitar los errores de compilación más comunes.
clave:
- Todo el código Java vive dentro de una clase, y el programa empieza en public static void main(String[] args).
- Cada instrucción termina en punto y coma y los bloques van entre llaves { }.
- Al crear una variable dices su tipo: int edad = 30; String nombre = "Ana";
- Los métodos declaran el tipo que devuelven: int suma(int a, int b). void significa que no devuelve nada.
---
Ya sabes variables, bloques, bucles y funciones en Python. En Java son **las mismas ideas**, escritas con más reglas. Esta lección es la traducción.

## El esqueleto mínimo
~~~
public class Hola {
    public static void main(String[] args) {
        System.out.println("Hola mundo");
    }
}
~~~

- `public class Hola`: todo en Java va dentro de una **clase**. El archivo se tiene que llamar igual que la clase: `Hola.java`.
- `public static void main(String[] args)`: el **punto de entrada**. Java empieza a ejecutar aquí. Cópialo tal cual; irás entendiendo cada palabra.
- `System.out.println(...)`: el `print` de Java.
- Cada instrucción termina en **punto y coma** `;`.
- Los bloques se marcan con **llaves** `{ }`. La sangría no es obligatoria, pero úsala siempre: sin ella el código es ilegible.

## Variables con tipo
En Python escribes `edad = 30`. En Java dices **qué tipo** es:

~~~
int edad = 30;
double precio = 9.99;
boolean activo = true;
char inicial = 'A';          // un solo carácter, comillas simples
String nombre = "Ana";       // texto, comillas dobles y S mayúscula
~~~

Una vez declarada, una variable no puede cambiar de tipo:

~~~
int edad = 30;
edad = 31;          // bien
edad = "treinta";   // error al compilar: incompatible types
~~~

## Python y Java, lado a lado
| Idea | Python | Java |
| --- | --- | --- |
| Variable | `x = 5` | `int x = 5;` |
| Imprimir | `print(x)` | `System.out.println(x);` |
| Si | `if x > 3:` | `if (x > 3) {` |
| Y, no | `and`, `not` | `&&`, `!` |
| Lista | `nums = [1, 2]` | `List<Integer> nums = new ArrayList<>();` |
| Largo | `len(nums)` | `nums.size()` (lista) o `arr.length` (array) |
| Recorrer | `for n in nums:` | `for (int n : nums) {` |
| Contar | `for i in range(5):` | `for (int i = 0; i < 5; i++) {` |
| Función | `def suma(a, b):` | `static int suma(int a, int b) {` |
| Nada | `None` | `null` |
| Comentario | `# hola` | `// hola` |

## Decisiones y bucles
~~~
int nota = 7;

if (nota >= 9) {
    System.out.println("Sobresaliente");
} else if (nota >= 5) {
    System.out.println("Aprobado");
} else {
    System.out.println("Suspenso");
}

for (int i = 0; i < 5; i++) {     // desde 0; mientras i < 5; sumando 1 cada vuelta
    System.out.println(i);
}

int n = 1;
while (n < 100) {
    n = n * 2;
}
~~~

La condición del `if` y del `while` va **entre paréntesis**.

Para combinar condiciones, Java usa símbolos en lugar de palabras:

~~~
if (edad >= 18 && tieneEntrada) { ... }   // and
if (edad < 12 || edad > 65) { ... }       // or
if (!tieneEntrada) { ... }                // not
~~~

## Métodos (las funciones de Java)
~~~
public class Calculos {
    static int doble(int n) {
        return n * 2;
    }

    static void saludar(String nombre) {
        System.out.println("Hola " + nombre);
    }

    public static void main(String[] args) {
        int r = doble(21);
        System.out.println(r);    // 42
        saludar("Ana");
    }
}
~~~

- Antes del nombre va **el tipo que devuelve** (`int`). Si no devuelve nada, `void`.
- Cada parámetro lleva su tipo: `(int a, int b)`.
- `static` permite llamarlo sin crear un objeto. En los primeros retos todos tus métodos serán `static`. Las clases y los objetos se explican en la lección **Java: clases, interfaces y polimorfismo**.

## Listas
~~~
import java.util.ArrayList;
import java.util.List;

List<String> nombres = new ArrayList<>();
nombres.add("Ana");
nombres.add("Luis");
nombres.get(0);        // "Ana"
nombres.size();        // 2
~~~

`<String>` dice qué tipo de cosas guarda la lista. Para números se escribe `List<Integer>`, no `List<int>`.

## Así sí y así no
- **No** olvides el `;`: es el error más común. El compilador dice `';' expected` y señala la línea.
- **No** compares textos con `==`. Compara si son *el mismo objeto*, no si dicen lo mismo:

~~~
if (nombre == "Ana")        // mal: puede dar false aunque diga Ana
if (nombre.equals("Ana"))   // bien
~~~

- **No** cambies de nombre la clase sin cambiar el del archivo: `class Calculadora` va en `Calculadora.java`.
- **Sí** cuenta las llaves: cada `{` necesita su `}`. Si sangras bien, lo ves de un vistazo.
- **Ojo** con la división entera: `7 / 2` da `3` porque los dos son `int`. Para decimales, `7 / 2.0` da `3.5`.

## Errores típicos
| Mensaje | Causa |
| --- | --- |
| `';' expected` | Falta un punto y coma al final de la línea anterior. |
| `cannot find symbol` | Nombre mal escrito, variable no declarada o falta un `import`. |
| `incompatible types` | Guardas un valor de un tipo en una variable de otro. |
| `missing return statement` | El método promete devolver algo y hay un camino que no hace `return`. |
| `class X is public, should be declared in a file named X.java` | El nombre de la clase no coincide con el del archivo. |
