---
id: l-br-viaje
grupo: basesredes
min: 18
titulo: El viaje completo: TLS y HTTP
resumen: Todo lo que pasa desde que escribes una dirección hasta que ves la página, con el tiempo que cuesta cada paso.
practica: br-7
objetivos:
- Partir una URL en sus piezas.
- Explicar qué protege TLS y qué no.
- Contar cuánto tarda una visita, paso a paso.
clave:
- El viaje es DNS, TCP, TLS y HTTP, en ese orden.
- TLS cifra, detecta cambios y comprueba que el servidor es el del nombre.
- Un candado no dice que la página sea honrada.
- Reutilizar la conexión ahorra casi todo el tiempo de espera.
---
## La pregunta clásica
"¿Qué pasa cuando escribes una dirección en el navegador?" Sale en exámenes y en entrevistas. Ya tienes casi todas las piezas.

## Paso 0: partir la URL
~~~
https://tienda.com:8443/zapatos?talla=40#fotos
└─┬─┘   └───┬────┘ └┬─┘└───────┬───────┘└─┬──┘
esquema   host    puerto     ruta     fragmento
~~~

- El **esquema** dice cómo hablar: http o https.
- El **host** es el nombre del servidor.
- El **puerto** casi nunca se escribe: es 80 en http y 443 en https.
- La **ruta** dice qué quieres. Si no hay, es /. Aquí incluimos lo que va detrás de **?**.
- El **fragmento**, detrás de **#**, es para el navegador. **No se envía** al servidor.

## Paso 1: DNS
Del nombre a la dirección IP, como en la [lección anterior](#/leccion/l-br-dns-tcp). Si está en la caché, se salta.

## Paso 2: TCP
El saludo de tres mensajes, al puerto. Cuesta **una ida y vuelta**.

## Paso 3: TLS
Solo si es https. Navegador y servidor acuerdan una clave secreta para esta conversación. Con TLS 1.3, la versión actual, cuesta **una ida y vuelta** más.

TLS da tres cosas:

| Qué | Contra qué |
| --- | --- |
| Cifrado | quien mira el wifi no puede leer el contenido |
| Integridad | si alguien cambia algo por el camino, se nota |
| Identidad | el **certificado** prueba que el servidor es el de ese nombre |

El navegador rechaza el certificado si caducó, si es de otro nombre o si no lo firmó una autoridad en la que confía.

**Lo que no dice:** que la página sea buena. Un estafador puede tener tlenda.com con su candado. El candado dice "hablas con tlenda.com y nadie más puede leerlo". Mira bien el nombre. Algunos navegadores ya no enseñan el candado: busca https.

Tampoco lo esconde todo. Quien vigila la red suele poder ver **a qué sitio** te conectas, aunque no qué página ni qué escribes.

## Paso 4: HTTP
Por fin, la petición. Es texto:

~~~
GET /zapatos?talla=40 HTTP/1.1
Host: tienda.com

~~~

- La primera línea: **qué hacer**, **con qué** y la versión.
- Después, las **cabeceras**, una por línea: nombre, dos puntos y valor.
- Una **línea vacía** avisa de que terminaron.

Cada línea termina con dos caracteres invisibles: en Python, **"\r\n"**. El final son dos seguidos: "\r\n\r\n".

**Host** hace falta porque en una misma IP puede haber muchas páginas. Si el puerto no es el habitual, también se escribe: tienda.com:8443.

HTTP/2 y HTTP/3 mandan lo mismo en un formato más compacto. HTTP/3 va sobre UDP y junta el saludo y TLS en una sola ida y vuelta.

## Paso 5: la respuesta
Trae un **código** y, casi siempre, contenido:

| Código | Quiere decir |
| --- | --- |
| 200 | aquí está |
| 301, 302, 303, 307, 308 | está en otro sitio: la cabecera Location dice dónde |
| 404 | no existe |
| 500 | el servidor falló |

Tienes más en [Códigos de estado HTTP](#/reto/bk-1).

Con una **redirección**, el navegador empieza otra vez con la dirección nueva. Si dos páginas se mandan la una a la otra, daría vueltas para siempre: por eso hay un límite de saltos.

La dirección nueva puede venir corta: **/nuevo** quiere decir "en el mismo servidor".

## Paso 6: por dentro del servidor
El programa lee la ruta, pregunta a la base de datos y arma la respuesta. Ahí se juntan las dos mitades de este módulo: las tablas y la red.

## Cuánto tarda
Una **ida y vuelta** es lo que tarda un mensaje en ir y su respuesta en volver. Depende sobre todo de la distancia.

~~~
visita nueva por https = DNS + TCP + TLS + HTTP
                       = DNS + 3 idas y vueltas
~~~

La segunda petición al mismo sitio usa la **misma conexión**: solo HTTP, **una** ida y vuelta. Por eso los navegadores no la cierran enseguida. Y por eso conviene tener los archivos cerca de quien los pide.

"El mismo sitio" es el mismo esquema, el mismo host y el mismo puerto. Es una cuenta sencilla: HTTP/2 a veces comparte una conexión entre varios hosts.

## Ejemplo resuelto a mano
**DNS tarda 30 ms y cada ida y vuelta, 50 ms (ms son milésimas de segundo). Abres https://tienda.com/ y después https://tienda.com/zapatos. ¿Cuánto tarda cada una?**

1. **Primera.** El nombre es nuevo: DNS, 30. Conexión nueva: TCP, 50. Es https: TLS, 50. Petición: HTTP, 50. Total: **180 ms**.
2. **Segunda.** Mismo esquema, host y puerto: la conexión está abierta. Solo HTTP: **50 ms**.
3. ¿Y si después abres http://tienda.com/? El nombre ya lo sé. Pero el puerto es el 80: conexión nueva, sin TLS. TCP y HTTP: **100 ms**.

La cuenta no incluye el tiempo que piensa el servidor ni el de descargar archivos grandes.

## Ejercicios
1. ¿Qué puerto usa http://museo.org/salas?
2. ¿Qué ruta se pide en https://museo.org/salas?piso=2#mapa?
3. DNS 20 ms, ida y vuelta 100 ms. ¿Cuánto tarda la primera visita por https?
4. El servidor de museo.org/viejo responde 301 con Location: /nuevo. ¿A dónde vas?
5. ¿Puede tener candado una página falsa?

## Solución de los ejercicios
1. El **80**.
2. **/salas?piso=2**. El mapa no se envía.
3. 20 + 3 · 100 = **320 ms**.
4. A **/nuevo en museo.org**, con el mismo esquema.
5. **Sí**. Solo prueba que hablas con ese nombre.
