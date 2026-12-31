---
id: l-co-virtual
grupo: computador
min: 16
titulo: Memoria virtual: cada proceso cree que está solo
resumen: Qué es una página, cómo se traduce una dirección y qué se hace cuando la RAM se llena.
practica: co-7
objetivos:
- Traducir una dirección virtual a una física con la tabla de páginas.
- Explicar qué es un fallo de página.
- Elegir qué página sale con FIFO y con LRU.
clave:
- Página = dirección // tamaño. Desplazamiento = dirección % tamaño.
- Física = marco por tamaño, más el desplazamiento. El desplazamiento no cambia.
- Un fallo de página no es un error: el sistema la trae y repite la instrucción.
- FIFO echa la que entró antes. LRU echa la que lleva más tiempo sin usarse.
---
## La idea: habitaciones de hotel
Tu grupo reservó las habitaciones 0, 1 y 2. En recepción tienen un papel: tu 0 es en realidad la 5, tu 1 es la 2 y tu 2 es la 7. Tú dices "voy a la 2" y recepción sabe adónde ir. Otro grupo también tiene su "habitación 2", y es otra.

Eso es la **memoria virtual**. Cada proceso usa direcciones que empiezan en 0, y el sistema las traduce a sitios reales de la RAM. Así:

- Un proceso no puede ver la memoria de otro: no está en su papel.
- Lo que para ti va seguido puede estar repartido por la RAM.
- Los procesos pueden pedir, entre todos, más memoria de la que hay.

## Páginas y marcos
La memoria se parte en trozos del mismo tamaño:

- **Página:** un trozo de la memoria virtual del proceso.
- **Marco:** un hueco de la RAM donde cabe una página.
- **Tabla de páginas:** el papel de recepción. Dice en qué marco está cada página.

Un tamaño habitual es **4.096 bytes** (4 KB).

## Traducir una dirección
~~~
pagina         = direccion // tamaño
desplazamiento = direccion % tamaño
fisica         = marco * tamaño + desplazamiento
~~~

El **desplazamiento** es la posición dentro del trozo. Es la misma en la página y en el marco.

Con trozos de 100, para verlo a simple vista, y la tabla 0 → 5, 1 → 2, 2 → 7:

~~~
direccion 230
pagina 2, desplazamiento 30
marco 7  →  7 * 100 + 30 = 730
~~~

La traducción la hace un circuito de la CPU, la **MMU**. Para no leer la tabla cada vez, guarda las últimas traducciones en una caché pequeña, la **TLB**.

## Lo que se desperdicia
Un proceso recibe páginas enteras. Si necesita 10.000 bytes con páginas de 4.096, le hacen falta 3: son 12.288 bytes. Sobran **2.288**. Se llama **fragmentación interna**.

## Fallo de página
Una página puede no estar en la RAM: aún no se ha usado, o se guardó en el disco. Si el proceso la toca:

1. La MMU avisa: **fallo de página**.
2. El sistema operativo busca un marco libre. Si no hay, echa a otra página.
3. Trae la página, apunta el marco en la tabla y **repite la instrucción**.

El programa no se entera, solo va más lento. Y el disco es muchísimo más lento que la RAM, como viste en [La memoria](#/leccion/l-co-memoria). Si faltan marcos, el equipo pasa el tiempo trayendo y echando páginas: es la **hiperpaginación** (thrashing). Por eso todo se arrastra cuando abres demasiadas cosas.

Distinto es tocar una dirección que no es tuya: ahí el sistema corta el programa.

## A quién echar
- **FIFO:** la que **entró** hace más tiempo, como una fila.
- **LRU:** la que lleva más tiempo **sin usarse**. Necesita recordar cada uso.

La regla perfecta sería echar la que más tardará en hacer falta, pero nadie conoce el futuro. LRU apuesta a que el futuro se parece al pasado reciente.

## Ejemplo resuelto a mano
**Se piden las páginas 1, 2, 3, 1, 4, 1 y hay 3 marcos. ¿Cuántos fallos hay?**

FIFO:

| Pide | En la RAM, de la más antigua a la más nueva | Resultado |
| --- | --- | --- |
| 1 | 1 | fallo |
| 2 | 1, 2 | fallo |
| 3 | 1, 2, 3 | fallo |
| 1 | 1, 2, 3 | acierto |
| 4 | 2, 3, 4 | fallo: sale la 1 |
| 1 | 3, 4, 1 | fallo: sale la 2 |

Son **5 fallos**.

LRU:

| Pide | En la RAM, de la que lleva más sin usarse a la más reciente | Resultado |
| --- | --- | --- |
| 1 | 1 | fallo |
| 2 | 1, 2 | fallo |
| 3 | 1, 2, 3 | fallo |
| 1 | 2, 3, 1 | acierto: la 1 pasa al final |
| 4 | 3, 1, 4 | fallo: sale la 2 |
| 1 | 3, 4, 1 | acierto |

Son **4 fallos**. LRU recordó que la 1 se acababa de usar. No cuenta **cuántas veces** se usó cada una, sino **cuándo** fue la última.

## Ejercicios
Usa trozos de 100 y la tabla 0 → 5, 1 → 2, 2 → 7.

1. ¿A qué dirección física va la 145?
2. ¿Y la 60?
3. La página 3 es tuya, pero todavía no está en la RAM. ¿Qué pasa si tocas la 310?
4. Con páginas de 4.096, ¿en qué página está la dirección 8.200 y con qué desplazamiento?
5. Se piden 1, 2, 3, 1, 4, 2 y hay 3 marcos. ¿Cuántos fallos hay con FIFO y con LRU?

## Solución de los ejercicios
1. Página 1, desplazamiento 45, marco 2: **245**.
2. Página 0, desplazamiento 60, marco 5: **560**.
3. Hay un **fallo de página**. Como la página es tuya, el sistema la trae y sigues. Si no fuera tuya, cortaría el programa.
4. 8.200 // 4.096 = página **2**, desplazamiento **8**.
5. FIFO **4** y LRU **5**. LRU suele ganar, pero no siempre.
