---
id: l-rd-requisitos
grupo: requisitos
min: 16
titulo: Requisitos: qué debe hacer y cómo de bien
resumen: Cómo convertir "que sea rápido y fácil" en frases que se pueden comprobar, y cómo decidir qué va primero.
practica: rd-1
objetivos:
- Separar requisitos funcionales y no funcionales.
- Cambiar una frase vaga por otra con una medida.
- Calcular cuántos minutos de caída permite un porcentaje de disponibilidad.
- Ordenar los requisitos por prioridad.
clave:
- Funcional: qué hace el sistema. No funcional: cómo de bien lo hace.
- Un requisito que no se puede comprobar no sirve: nadie sabrá si está terminado.
- Rápido, fácil y seguro no son medidas. Milisegundos, pasos y porcentajes, sí.
---
## La silla que nadie pidió
Le dices a un carpintero: "hazme una silla cómoda". Te trae un sillón enorme que no pasa por la puerta. No hizo mal su trabajo: **faltó decirle lo importante**.

Con los programas pasa igual. Un **requisito** es algo que el sistema debe cumplir, escrito antes de construirlo. La persona que lo encarga y la que programa leen la misma frase y entienden lo mismo.

En este módulo usamos **BusTicket**, una web que vende puestos de bus. Las cifras son de ejemplo.

## De dónde salen
Nadie te entrega una lista perfecta. La sacas tú:

- **Preguntando** a quien lo va a usar: el pasajero, el vendedor de taquilla, el dueño.
- **Mirando** cómo trabajan hoy. A veces hacen cosas que no te cuentan porque les parecen obvias.
- **Leyendo** lo que ya existe: formularios, leyes, el programa viejo.

A cada persona o grupo a quien le importa el sistema se le llama **interesado** (en inglés, stakeholder).

Una pregunta muy útil es **¿para qué?** El dueño pide "un botón para exportar a Excel". ¿Para qué? "Para ver cuánto vendió cada ruta". Quizá lo que necesita es esa pantalla, no el botón.

## Funcional: qué hace
Un **requisito funcional** describe algo que el sistema **hace**. Se le pone un código, para poder nombrarlo después:

| Código | Requisito |
| --- | --- |
| RF-1 | El pasajero puede buscar viajes por origen, destino y fecha. |
| RF-2 | El sistema no vende dos veces el mismo puesto de un viaje. |
| RF-3 | Al pagar, el pasajero recibe el tiquete en su correo. |

Un truco para reconocerlo: puedes imaginar a alguien **haciéndolo** o al sistema **respondiendo**.

## No funcional: cómo de bien
Un **requisito no funcional** dice **con qué calidad** lo hace. Se escribe RNF:

| Tipo | Pregunta | Ejemplo |
| --- | --- | --- |
| Rendimiento | ¿cuánto tarda? | El 95 % de las búsquedas tarda 800 ms o menos. |
| Disponibilidad | ¿cuánto tiempo funciona? | Funciona el 99,9 % del mes. |
| Seguridad | ¿quién puede qué? | Solo un administrador puede cambiar precios. |
| Usabilidad | ¿es fácil? | 8 de cada 10 personas nuevas compran sin ayuda en 3 minutos. |
| Mantenimiento | ¿es fácil de cambiar? | Añadir un medio de pago no obliga a tocar la búsqueda. |

Las letras **ms** son milisegundos: 1000 ms son 1 segundo.

La frontera a veces es borrosa. "Solo un administrador puede cambiar precios" también se puede leer como algo que el sistema hace. No pierdas la tarde discutiéndolo: lo importante es que esté escrito y se pueda comprobar.

## La prueba de fuego: ¿se puede comprobar?
Mira esta frase: "El sistema debe ser **rápido**". Tú dices que lo es. El cliente dice que no. ¿Quién tiene razón? **Nadie lo sabe**, porque falta la medida.

| Vago | Se puede comprobar |
| --- | --- |
| La búsqueda es rápida | El 95 % de las búsquedas tarda 800 ms o menos |
| Aguanta mucha gente | Atiende a 500 personas comprando a la vez, con ese mismo tiempo |
| Las claves están seguras | Las contraseñas se guardan con hash, nunca como texto |

Palabras que deben hacerte parar: rápido, fácil, moderno, seguro, amigable, varios, normalmente, etcétera.

## ¿Por qué "el 95 %" y no "todas"?
Entre miles de búsquedas, alguna será lenta: un corte de red, un móvil viejo. Si exiges **todas**, no lo cumplirás nunca. Si usas el **promedio**, los casos malos se esconden:

~~~
tiempos en ms:  100  100  100  100  100  100  100  100  100  4100

promedio = 5000 / 10 = 500 ms      parece bien
pero 1 de cada 10 personas esperó más de 4 segundos
~~~

Por eso se cuenta **cuántas** cumplen. Aquí, 9 de 10 tardaron 800 ms o menos: el **90 %**. No llega al 95 %, así que **no cumple**.

## Disponibilidad: el porcentaje engaña
99 % suena perfecto. Haz la cuenta para un mes de 30 días:

~~~
minutos del mes = 30 · 24 · 60            = 43 200
caído, con 99 %   = 43 200 · 1 / 100      = 432 minutos    más de 7 horas
caído, con 99,9 % = 43 200 · 0,1 / 100    = 43,2 minutos
~~~

El punto · es "por". Un solo nueve más cuesta mucho trabajo: antes de prometerlo, pregunta si de verdad hace falta.

## ¿Qué va primero?
Nunca hay tiempo para todo. Una forma conocida de repartir es **MoSCoW**. Son las iniciales de cuatro grupos en inglés:

| Grupo | Quiere decir | En BusTicket |
| --- | --- | --- |
| Must | sin esto no se puede abrir | no vender dos veces un puesto |
| Should | importante, pero se puede esperar un poco | enviar el tiquete por correo |
| Could | estaría bien | elegir el color de la aplicación |
| Won't | esta vez **no** | venta de paquetes turísticos |

El último grupo es el más valioso: deja escrito lo que **no** se hará, y así nadie lo espera.

Si todo es Must, nada lo es. Pregunta: "¿podríamos abrir el lunes sin esto?".

## Ejemplo resuelto a mano
**El dueño de una cafetería te dice: "Quiero una app para pedir desde la mesa. Que sea rápida y que no se caiga en la hora del almuerzo. Y algún día, puntos para clientes fieles".**

1. **¿Qué hace?** RF-1: el cliente pide desde su mesa. Falta un detalle, así que pregunto: ¿cómo sabe la app qué mesa es? "Con un código en la mesa". RF-2: al leer el código, el pedido queda unido a esa mesa.
2. **"Que sea rápida"** es vago. Pregunto: ¿cuánto espera hoy? Acordamos RNF-1: el 95 % de los pedidos llega a la cocina en 2 segundos o menos.
3. **"Que no se caiga en el almuerzo"** ya da una pista: importa **a qué hora**. RNF-2: de 12:00 a 14:00 funciona el 99,5 % del tiempo.
4. **¿Cuánto permite eso?** Son 2 horas al día, 30 días: 60 horas, que son 3600 minutos. El 0,5 % es 3600 · 0,5 / 100 = **18 minutos** al mes.
5. **"Algún día, puntos"**: Won't, por ahora. Lo escribo para que no se pierda ni se espere.

## Ejercicios
1. ¿Funcional o no funcional? "El vendedor puede anular un tiquete".
2. ¿Y "La anulación queda guardada en 1 segundo o menos"?
3. Mejora esta frase: "La página carga rápido en el móvil".
4. Diez búsquedas tardan, en ms: 200, 300, 300, 400, 500, 500, 600, 700, 800, 900. ¿Cumple "el 90 % tarda 800 ms o menos"?
5. ¿Cuántos minutos puede estar caído en 30 días un sistema con 99,5 %?
6. El dueño dice que los 40 requisitos son Must. ¿Qué le preguntas?

## Solución de los ejercicios
1. **Funcional**: es algo que se hace.
2. **No funcional**: dice cómo de bien.
3. Por ejemplo: "En un móvil con 4G, el 95 % de las veces la página se puede usar en **2 segundos** o menos". Lo importante es que haya un número y una condición.
4. 800 cuenta, porque dice "o menos". Cumplen 9 de 10: el 90 %. **Sí**, justo.
5. 43 200 · 0,5 / 100 = **216 minutos**.
6. "Si abrimos el lunes y falta este, ¿**se puede** vender?". Si la respuesta es sí, no es Must.
