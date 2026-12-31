---
id: l-br-dns-tcp
grupo: basesredes
min: 19
titulo: Redes 2: DNS y TCP
resumen: Cómo se encuentra la dirección de un nombre preguntando de uno en uno, y cómo TCP consigue que un mensaje llegue entero y en orden.
practica: br-5, br-6
objetivos:
- Seguir una pregunta DNS desde la raíz hasta la respuesta.
- Explicar qué guarda una caché y cuándo caduca.
- Reconstruir un mensaje de TCP que llega desordenado.
clave:
- DNS reparte el trabajo: cada servidor sabe a quién preguntar después.
- El TTL dice cuántos segundos vale una respuesta guardada.
- TCP numera los datos. El acuse dice cuál es el siguiente que espera.
- UDP no vigila nada: es más simple, y a veces conviene.
---
## DNS: de un nombre a una dirección
Escribes tienda.com. La red solo entiende direcciones IP. El **DNS** es quien traduce.

No hay una lista gigante en un solo sitio. Se pregunta en cadena, como al buscar a alguien en una empresa: recepción te manda al piso, el piso al equipo y el equipo te dice la mesa.

~~~
¿www.tienda.com?

1. servidor raíz      "de .com se encarga este otro"
2. servidor de .com   "de tienda.com se encarga este otro"
3. el de tienda.com   "www.tienda.com es 203.0.113.7"
~~~

Los nombres se leen **de derecha a izquierda**: primero com, después tienda, después www.

Tu equipo no hace todo ese recorrido. Se lo pide a un **resolutor**, que suele ser el de tu proveedor de Internet o uno público.

## Los tipos de respuesta
| Tipo | Qué dice |
| --- | --- |
| A | "su dirección IPv4 es esta" |
| AAAA | "su dirección IPv6 es esta" |
| NS | "de esa zona se encarga este servidor" |
| CNAME | "ese nombre es un apodo de este otro": hay que preguntar por el otro |

Una **zona** es un trozo del árbol de nombres: com, o tienda.com con lo que termina así, menos los trozos que encarga a otro servidor con un NS.

Ojo: "termina así" va **por trozos enteros entre puntos**. mitienda.com no pertenece a tienda.com.

## La caché y el TTL
Preguntar cada vez sería lento. La respuesta se **guarda** un tiempo. Ese tiempo es el **TTL**, en segundos, y lo elige el dueño del nombre.

Con un TTL de 300, la respuesta vale 5 minutos. Por eso, cuando cambias de servidor, algunas personas siguen yendo al viejo un rato. El truco: **baja el TTL antes** de la mudanza.

## Puertos: ¿para qué programa?
La IP llega al equipo, pero en él hay muchos programas. El **puerto** es un número que dice cuál, como el apartamento en un edificio.

| Puerto | Uso habitual |
| --- | --- |
| 53 | DNS |
| 80 | HTTP |
| 443 | HTTPS |

## TCP: que llegue entero y en orden
**TCP** parte el mensaje en trozos, y cada uno viaja en un paquete IP. Un paquete se puede **perder**, **repetir** o **adelantar** a otro. TCP también lo arregla.

**Primero, el saludo**, en tres pasos:

~~~
tú        ── SYN ──────▶  servidor     "¿hablamos?"
tú        ◀── SYN+ACK ──  servidor     "sí, ¿me oyes?"
tú        ── ACK ──────▶  servidor     "te oigo"
~~~

Con el tercer mensaje ya puedes mandar datos. Has esperado **una ida y vuelta**.

**Después, los datos van numerados.** El número es la posición del primer byte del trozo.

**Y cada llegada se contesta** con un acuse, el **ACK**: "tengo todo hasta aquí; espero el número...". Si falta un trozo, el ACK **no avanza**, aunque lleguen los de después. Quien envía nota que se atascó, o que pasó demasiado tiempo, y **repite** lo que falta.

En TCP de verdad la cuenta empieza en un número al azar. Aquí empezamos en 0 para verlo claro. También contamos letras en vez de bytes: es lo mismo si no hay tildes ni eñes, que ocupan 2.

## UDP: sin vigilancia
**UDP** manda y se olvida. No saluda, no numera y no repite. Sirve cuando repetir no ayuda: en una videollamada, un trozo de voz de hace dos segundos ya no interesa. DNS lo usa mucho, porque su pregunta y su respuesta suelen caber en un paquete.

## Ejemplo resuelto a mano
**Mandas "HOLA MUNDO" en trozos de 4 letras. Llegan en este orden: el primero, el tercero y el segundo. ¿Qué ACK se contesta cada vez?**

1. Los trozos, con su número: **0** "HOLA", **4** " MUN", **8** "DO". El espacio también cuenta.
2. Llega el 0. Tengo del 0 al 3. Contesto **4**.
3. Llega el 8. Falta el 4. Guardo el 8 y repito: **4**.
4. Llega el 4. Tengo del 4 al 7, y el 8 ya estaba guardado. Tengo hasta el 9. Contesto **10**.
5. El mensaje completo: "HOLA MUNDO", 10 letras.

Si ahora llega otra vez el 4, ya lo tengo: lo ignoro y contesto 10.

## Ejercicios
1. ¿En qué orden se pregunta por blog.escuela.co?
2. Una respuesta se guardó en el segundo 100 con TTL 60. ¿Vale en el segundo 150? ¿Y en el 160?
3. Mensaje de 25 letras en trozos de 10. ¿Qué números llevan?
4. Llegan los trozos 0 y 20 del ejercicio 3. ¿Qué ACK contestas?
5. ¿TCP o UDP para enviar un contrato en PDF?

## Solución de los ejercicios
1. A la **raíz**, al servidor de **co** y al de **escuela.co**.
2. En el 150, **sí**. En el 160 **ya no**: pasaron los 60 segundos.
3. **0, 10 y 20**. El último lleva 5 letras.
4. **10**: es el que falta.
5. **TCP**: no puede faltar nada.
