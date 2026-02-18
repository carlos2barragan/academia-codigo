---
id: l-java-colecciones
grupo: java
min: 10
titulo: Colecciones en Java: List, Map y cómo recorrerlas
resumen: ArrayList, HashMap, bucles, módulo y texto como base para resolver problemas de datos.
practica: java-2, java-4
clave:
- List guarda elementos en orden; Map asocia una clave con un valor y busca en O(1) promedio.
- El operador % da el resto: n % 3 == 0 significa "n es múltiplo de 3".
- El orden de las condiciones importa: comprueba el caso más específico primero.
- map.merge(clave, 1, Integer::sum) es la forma idiomática de contar.
---
Las **colecciones** son los contenedores estándar de Java. Casi todo programa real usa listas y mapas.

## List: una secuencia ordenada
~~~
import java.util.*;

List<String> nombres = new ArrayList<>();
nombres.add("Ana");
nombres.add("Luis");
System.out.println(nombres.get(0));   // Ana
System.out.println(nombres.size());   // 2
~~~

- `List<String>` es el **tipo** (la interfaz); `ArrayList` es la **implementación**. Declara con la interfaz, crea con la clase.
- Los `<String>` son *genéricos*: indican qué contiene la lista.

Recorrerla:

~~~
for (String n : nombres) {
    System.out.println(n);
}
~~~

## Condiciones y el módulo
`%` devuelve el resto de una división: `10 % 3` es `1`. Un número es múltiplo de otro cuando el resto es `0`.

~~~
for (int i = 1; i <= 20; i++) {
    if (i % 2 == 0 && i % 5 == 0) {
        System.out.println(i + " múltiplo de 2 y de 5");
    } else if (i % 2 == 0) {
        System.out.println(i + " par");
    }
}
~~~

**El orden de las condiciones importa.** Si preguntas primero `i % 2 == 0`, un número que cumple ambas nunca llegará a la rama más específica. Regla: **lo más específico, primero**.

Para convertir un número en texto: `String.valueOf(i)` o `"" + i`.

## Map: clave → valor
~~~
Map<String, Integer> edades = new HashMap<>();
edades.put("Ana", 30);
edades.put("Luis", 25);
System.out.println(edades.get("Ana"));            // 30
System.out.println(edades.getOrDefault("Zoe", 0)); // 0
~~~

Buscar por clave en un `HashMap` es **O(1) en promedio**: no recorre todo. Por eso es la herramienta ideal para contar, indexar y agrupar.

## El patrón de contar
~~~
Map<String, Integer> conteo = new HashMap<>();
for (String p : palabras) {
    conteo.merge(p, 1, Integer::sum);
}
~~~

`merge` dice: "si no existe, pon 1; si existe, suma con `Integer::sum`". Equivale a:

~~~
conteo.put(p, conteo.getOrDefault(p, 0) + 1);
~~~

Para recorrer un mapa: `for (Map.Entry<String, Integer> e : conteo.entrySet())` con `e.getKey()` y `e.getValue()`.

## Trabajar con texto
Casi todo ejercicio con palabras necesita normalizar primero:

~~~
String limpio = texto.toLowerCase().replaceAll("[^\\p{L}\\s]", "");
String[] palabras = limpio.trim().split("\\s+");
~~~

- `toLowerCase()` iguala mayúsculas y minúsculas.
- `replaceAll` con una **expresión regular** quita lo que no sea letra (`\p{L}`) ni espacio. En Java cada `\` se escribe `\\` dentro de un `String`.
- `split("\\s+")` separa por uno o más espacios.
- Cuidado con el texto vacío: `"".split(...)` devuelve un arreglo con un elemento vacío. Comprueba ese caso.

## HashMap, orden y alternativas
`HashMap` no garantiza orden. Si lo necesitas: `LinkedHashMap` (orden de inserción) o `TreeMap` (ordenado por clave).

## Cómo practicar
1. Escribe el caso más simple a mano y comprueba la salida esperada.
2. Piensa los casos borde: vacío, un solo elemento, mayúsculas, signos de puntuación.
3. Ejecuta y compara. Si falla, imprime valores intermedios con `System.out.println`.
