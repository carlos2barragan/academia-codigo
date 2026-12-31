---
id: l-co-memoria
grupo: computador
min: 18
titulo: La memoria: caché, stack y heap
resumen: Por qué hay varias memorias, cómo decide la caché qué guarda y dónde viven tus variables y tus objetos.
practica: co-3, co-4
objetivos:
- Ordenar las memorias por velocidad y tamaño.
- Decir si un acceso a la caché es acierto o fallo.
- Dibujar el stack y el heap de un programa y encontrar la basura.
clave:
- Cuanto más rápida es una memoria, más pequeña y más cara por byte.
- La caché trae bloques enteros porque lo de al lado suele hacer falta después.
- Tiempo medio = tiempo de caché + fracción de fallos por el tiempo de memoria.
- Un objeto es basura cuando ya no se llega a él desde el stack.
---
## La idea: la mesa, el estante y la bodega
Cuando estudias tienes un libro en la mesa, diez en el estante y mil en la bodega. Lo que usas ahora está cerca. Lo demás, lejos.

El computador hace lo mismo. Los tiempos son aproximados y cambian en cada equipo:

| Memoria | Tarda más o menos | Si 1 ns fuera 1 segundo |
| --- | --- | --- |
| Caché más cercana | 1 ns | 1 segundo |
| RAM | 100 ns | casi 2 minutos |
| Disco SSD | 100.000 ns | algo más de 1 día |
| Disco duro con plato | 10.000.000 ns | unos 4 meses |

**ns** es nanosegundo: la milmillonésima parte de un segundo. Más rápidos todavía son los registros de la CPU.

## Por qué funciona: lo que usas se repite
- **Cercanía en el tiempo:** lo que usaste hace un momento lo volverás a usar. Por ejemplo, el contador de un bucle.
- **Cercanía en el espacio:** si usas la casilla 7, pronto querrás la 8. Por ejemplo, al recorrer una lista.

Por eso la caché no trae una casilla: trae un **bloque** de varias seguidas.

## Acierto o fallo
La caché tiene pocos sitios, llamados **líneas**. En la más sencilla, cada bloque tiene **una sola línea posible**:

~~~
bloque = direccion // tamaño_del_bloque
linea  = bloque % cantidad_de_lineas
~~~

Si en esa línea ya está ese bloque, es un **acierto**. Si no, es un **fallo**: se trae el bloque de la RAM y se echa al que estaba.

Con 4 líneas y bloques de 4 casillas:

| Dirección | Bloque | Línea | Resultado |
| --- | --- | --- | --- |
| 0 | 0 | 0 | fallo: estaba vacía |
| 1 | 0 | 0 | acierto |
| 2 | 0 | 0 | acierto |
| 3 | 0 | 0 | acierto |
| 16 | 4 | 0 | fallo: echa al bloque 0 |
| 0 | 0 | 0 | fallo: lo acaban de echar |

Las cachés reales suelen dar varios sitios posibles a cada bloque, y así chocan menos. Cuando hay que elegir a quién echar, una regla conocida es [LRU](#/reto/est-4).

## El tiempo medio
**tiempo medio = tiempo de caché + fracción de fallos · tiempo de RAM**

El punto **·** significa "por".

Con 1 ns de caché, 100 ns de RAM y 5 fallos de cada 100: 1 + 0,05 · 100 = **6 ns**. Con un solo fallo de cada 100, baja a 2 ns.

## El orden importa
En muchos lenguajes, una tabla se guarda en la memoria **fila tras fila**. Con 4 columnas, la casilla de la fila 2, columna 1 está en la dirección 2 · 4 + 1 = **9**.

~~~
por filas:      0 1 2 3 4 5 ...     casi todo son aciertos
por columnas:   0 4 8 12 1 5 ...    salta de bloque cada vez
~~~

Las dos formas visitan lo mismo y tienen el mismo Big O. Pero en una tabla grande, por filas suele ser bastante más rápido.

## Stack y heap: dónde viven tus cosas
Las dos están en la RAM. Se diferencian en cómo se ordenan.

- **Stack** (la pila): una bandeja por cada función que está en marcha, con sus variables. Al terminar la función, se quita su bandeja.
- **Heap** (el montón): donde viven los objetos, como listas y diccionarios. Pueden durar más que la función que los creó.

En Python, una variable del stack no guarda la lista: guarda **una flecha** hacia el heap.

~~~
def preparar():
    frutas = ["pera"]
    precios = [900]
    return frutas

cesta = preparar()

STACK                    HEAP
cesta  ───────────────→  ["pera"]
                         [900]      ← nadie la señala: es basura
~~~

Si las funciones se llaman sin parar, el stack se llena. Es el **desbordamiento de pila**; Python avisa antes con RecursionError. Hay un ejemplo corto en [Stack y heap](#/leccion/l-ruta-006).

## El recolector de basura
En Python, Java o JavaScript hay un **recolector de basura** que libera los objetos a los que ya no se puede llegar. Hay dos ideas:

1. **Contar flechas:** cada objeto sabe cuántas flechas le llegan. Con 0, se borra. Es rápido.
2. **Seguir flechas:** sale del stack y marca todo lo que alcanza. Lo que quede sin marcar es basura.

La primera falla con los **ciclos**: si A señala a B y B a A, los dos cuentan 1 aunque nadie más los use. Por eso Python cuenta flechas y, además, de vez en cuando busca ciclos.

## Ejemplo resuelto a mano
**¿Qué es basura?** El stack tiene una variable, x, que señala a A. En el heap: A señala a B; B no señala a nadie; C señala a D; D señala a C.

1. Salgo del stack: marco **A**.
2. De A voy a **B** y lo marco. B no tiene flechas.
3. No hay más. Sin marcar quedan **C y D**: son basura.
4. Contando flechas: A 1, B 1, C 1 y D 1. Ninguno tiene 0, así que contar no bastaba.

## Ejercicios
1. Con 4 líneas y bloques de 4 casillas, ¿en qué línea cae la dirección 27?
2. Caché de 8 líneas y bloques de 1 casilla. ¿Qué pasa con 3, 11, 3?
3. Caché de 2 ns, RAM de 80 ns y 10 fallos de cada 100. ¿Tiempo medio?
4. En una tabla de 10 columnas, ¿en qué dirección está la fila 3, columna 7?
5. x señala a A; A señala a B. Haces x = None. ¿Qué es basura?

## Solución de los ejercicios
1. Bloque 27 // 4 = 6. Línea 6 % 4 = **2**.
2. Los dos caen en la línea 3: **fallo, fallo, fallo**.
3. 2 + 0,1 · 80 = **10 ns**.
4. 3 · 10 + 7 = **37**.
5. **A y B**: ya no se llega a ninguno desde el stack.
