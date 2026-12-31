---
id: l-br-direcciones
grupo: basesredes
min: 17
titulo: Redes 1: capas, direcciones y rutas
resumen: Cómo se envuelve un mensaje, qué es una dirección IP, cómo saber si dos equipos están en la misma red y quién decide el camino.
practica: br-4
objetivos:
- Explicar para qué sirve cada capa.
- Calcular la red de una dirección IP.
- Elegir la ruta más concreta de una tabla.
clave:
- Cada capa mete lo de la anterior en su propio sobre.
- El número tras la barra dice cuántos bits son de la red.
- Si dos equipos tienen la misma red, se hablan directamente. Si no, por el router.
- Entre varias rutas que sirven, gana la que tiene más bits de red.
---
## Un sobre dentro de otro
Escribes una carta. Va en un sobre con el nombre de la persona. Ese sobre va dentro de otro con la dirección de la casa. El camión le pone una etiqueta más.

En una red pasa igual. Cada **capa** envuelve lo que recibe y añade sus datos:

| Capa | Pregunta que contesta | Ejemplo |
| --- | --- | --- |
| Aplicación | ¿qué quiero decir? | HTTP, DNS |
| Transporte | ¿para qué programa? ¿llegó todo? | TCP, UDP |
| Red | ¿para qué equipo del mundo? | IP |
| Enlace | ¿cuál es el siguiente salto, por este cable o wifi? | cable de red (Ethernet), wifi |

~~~
[ enlace [ IP [ TCP [ GET /menu ] ] ] ]
~~~

Al llegar se abren al revés. La ventaja: el navegador funciona igual por cable o por wifi, porque eso es asunto de otra capa.

En clase verás también el modelo **OSI**, de 7 capas. Es la misma idea con más divisiones.

## La dirección IP
Cada equipo de una red tiene una **dirección IP**. La versión 4 son 4 números de **0 a 255**: 192.168.1.130.

Por dentro son **32 bits**: 8 por cada número. Ya sabes [pasar a binario](#/leccion/l-co-binario).

También se puede ver como **un solo número**, igual que 352 es 3 · 100 + 5 · 10 + 2. Aquí la base es 256:

~~~
192.168.1.130
((192 · 256 + 168) · 256 + 1) · 256 + 130 = 3232235906
~~~

Existe la versión 6, con 128 bits, porque las de la 4 se quedaron cortas.

## Red y equipo: la barra
Una dirección tiene dos partes, como un teléfono con indicativo: primero la **red** y después el **equipo**.

**192.168.1.130/24** quiere decir que los primeros **24 bits** son de la red. Ese 24 es el **prefijo**. Quedan 32 − 24 = 8 bits para equipos: 2⁸ = 256 direcciones.

| Prefijo | Bits para equipos | Direcciones |
| --- | --- | --- |
| /24 | 8 | 256 |
| /25 | 7 | 128 |
| /26 | 6 | 64 |
| /30 | 2 | 4 |

Normalmente dos no se usan para equipos: la **primera** nombra la red y la **última** sirve para hablar a todos. En una /24 quedan 254.

Para calcular la red, pon **a 0 los bits de equipo**. Con el número entero es fácil: las redes van en bloques del mismo tamaño, así que quita lo que sobra del último bloque.

~~~
tamaño = 2 ** (32 - prefijo)
red    = numero - numero % tamaño
~~~

Los dos asteriscos seguidos son la potencia, y el **%** es el resto de la división. Con /32 el bloque mide 1. Con /0 cabe todo.

Para volver a escribirla con puntos, saca los números **del último al primero**. El resto entre 256 es el último, y la división entera **//** deja lo que falta:

~~~
3232235904 % 256  = 128      3232235904 // 256 = 12625921
  12625921 % 256  = 1          12625921 // 256 = 49320
     49320 % 256  = 168           49320 // 256 = 192

al revés: 192.168.1.128
~~~

## Direcciones de casa y de la calle
Estas son **privadas** y se repiten en millones de casas: 10.0.0.0/8, 172.16.0.0/12 y 192.168.0.0/16. No sirven para que te encuentren desde Internet.

El **router** es el aparato que une tu red con las demás. Al salir, cambia esas direcciones por la suya, que es pública. Se llama **NAT**. Es como la recepción de un edificio: afuera hay una sola dirección, y ella sabe a qué apartamento va cada respuesta.

## ¿Directo o por el router?
Tu equipo compara redes:

- **Misma red:** se lo manda directamente.
- **Otra red:** se lo da al **router**, que conoce el camino.

## La tabla de rutas
Un router tiene una lista: "para esta red, sal por aquí".

~~~
10.0.0.0/8      oficinas
10.1.0.0/16     Bogotá
0.0.0.0/0       Internet
~~~

Llega algo para 10.1.5.9. Sirven las tres. Gana **la más concreta**: la de más bits de red, /16. Va a Bogotá. El orden de la lista no importa.

**0.0.0.0/0** acepta cualquier dirección. Es la ruta **por defecto**: se usa si no hay otra mejor.

## Ejemplo resuelto a mano
**¿En qué red está 192.168.1.130/26? ¿Está en la misma que 192.168.1.70?**

1. /26 deja 32 − 26 = 6 bits para equipos: bloques de 2⁶ = **64**.
2. En el último número, los bloques empiezan en 0, 64, 128 y 192.
3. 130 cae en el que empieza en 128. La red es **192.168.1.128**.
4. Va de 128 a 191. El 191 es para hablar a todos. Para equipos quedan del 129 al 190: 62.
5. 70 cae en el bloque del 64: red 192.168.1.64. **No** es la misma: van por el router.

## Ejercicios
1. ¿Cuántas direcciones tiene una /28?
2. ¿Cuál es la red de 10.0.5.200/24?
3. ¿Y la de 172.16.20.5/16?
4. Con la tabla de rutas de arriba, ¿por dónde sale 10.9.0.1? ¿Y 8.8.8.8?
5. ¿192.168.1.300 es una dirección IP?

## Solución de los ejercicios
1. 2⁴ = **16**.
2. **10.0.5.0**.
3. **172.16.0.0**.
4. 10.9.0.1 por **oficinas**. 8.8.8.8 por **Internet**.
5. **No**: 300 pasa de 255.
