---
id: l-rd-secuencia
grupo: requisitos
min: 18
titulo: UML 2: secuencia y actividades
resumen: Dos dibujos para lo que se mueve. Uno dice quién habla con quién y en qué orden. El otro, qué pasos se siguen y dónde se decide.
practica: rd-4, rd-5
objetivos:
- Leer y dibujar un diagrama de secuencia con llamadas y respuestas.
- Detectar un mensaje que no puede ocurrir.
- Dibujar un diagrama de actividades con decisiones y trabajo en paralelo.
- Calcular cuántas pruebas hacen falta para recorrer un diagrama.
clave:
- En la secuencia, el tiempo baja. Cada llamada espera su respuesta.
- Se responde en orden inverso, como una pila de platos.
- En actividades, un rombo elige un camino y una barra los hace todos.
- Complejidad es flechas menos pasos más 2.
---
## La foto y la película
El diagrama de clases es una foto. Ahora toca la **película**: qué ocurre cuando alguien pulsa Comprar.

La forma básica de los dos dibujos está en [Leer diagramas](#/leccion/l-arqdoc-diagramas). Aquí aprendes sus reglas, para dibujarlos y para encontrar errores.

## Secuencia: quién habla con quién
~~~
Pasajero        Web           Servidor        Banco
   │   comprar   │                │             │
   │────────────▶│   POST /compras│             │
   │             │───────────────▶│   cobrar    │
   │             │                │────────────▶│
   │             │                │◀┄┄┄┄┄┄┄┄┄┄┄┄│
   │             │                │  aprobado   │
   │             │◀┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄│             │
   │             │   201 creado   │             │
   │◀┄┄┄┄┄┄┄┄┄┄┄┄│                │             │
   │ tu tiquete  │                │             │
~~~

- Cada **columna** es un participante. Su raya hacia abajo es su **línea de vida**.
- El tiempo **baja**: lo de arriba pasa antes.
- Flecha **continua**: una **llamada**. Alguien pide algo.
- Flecha **de puntos**: la **respuesta**. Aquí su texto va debajo, para no juntarlo con el de la llamada.

## La regla de la pila de platos
El pasajero espera a la web, la web espera al servidor y el servidor espera al banco. ¿Quién responde primero? **El último al que llamaron**.

Es como una pila de platos: el último que pones es el primero que quitas.

~~~
llama a Web            espera:  Web
llama a Servidor       espera:  Web, Servidor
llama a Banco          espera:  Web, Servidor, Banco
responde Banco         espera:  Web, Servidor
responde Servidor      espera:  Web
responde Web           espera:  nadie
~~~

De ahí salen dos reglas para revisar un dibujo:

1. **Solo habla quien tiene el turno**, que es el último al que llamaron y no ha contestado. Quien está esperando no hace otra cosa.
2. **Se responde a quien preguntó**, no a otro.

Si el servidor contesta a la web mientras el banco sigue pensando, el dibujo está mal: ¿cómo sabe si el pago se aprobó?

Esto vale para llamadas que **esperan**, las **síncronas**. También las hay **asíncronas**: dejas el mensaje y sigues, como al enviar un correo. En UML llevan una punta de flecha abierta.

## Marcos: a veces y varias veces
Un trozo del dibujo se puede encerrar en un marco con una palabra:

| Marco | Significa |
| --- | --- |
| alt | uno u otro, según una condición |
| opt | solo si se cumple la condición |
| loop | se repite |

## Actividades: qué pasos se siguen
Este dibujo se parece a una receta. Aquí no importa tanto **quién**, sino **qué viene después**.

~~~
              ●
              ▼
              ◇ ◀──────────────────┐
              ▼                    │
      ( Elegir puesto )            │
              ▼                    │
              ◇ ───[ocupado]───────┘
              │ [libre]
              ▼
          ( Pagar )
              ▼
              ◇ ───[rechazado]──▶ ( Liberar puesto ) ──┐
              │ [aprobado]                             │
      ━━━━━━━━━━━━━━━                                  │
        ▼           ▼                                  │
( Crear tiquete ) ( Avisar al conductor )              │
        ▼           ▼                                  │
      ━━━━━━━━━━━━━━━                                  │
              ▼                                        │
              ◉ ◀──────────────────────────────────────┘
~~~

| Signo | Qué es |
| --- | --- |
| ● | empieza |
| ◉ | termina |
| caja redondeada | una acción; aquí, entre paréntesis |
| ◇ con texto en corchetes | **decisión**: sigue **un** camino |
| ◇ donde se juntan flechas | **unión**: sigue en cuanto llega **una** |
| barra gruesa que abre | **fork**: empiezan **todos** los caminos a la vez |
| barra gruesa que cierra | **join**: espera a que acaben **todos** |

El error típico es confundir el rombo con la barra. El rombo es "o". La barra es "y".

El primer rombo del dibujo es una unión: se llega desde el inicio **o** volviendo a elegir. En UML, si dos flechas entran directas en una acción, la acción espera a **las dos**. En los dibujos rápidos mucha gente se salta ese rombo, y en esta lección también lo haremos en los ejemplos pequeños. En un parcial, ponlo.

Con la barra, el tiempo **no se suma**. Si crear el tiquete tarda 2 segundos y avisar tarda 5, el tramo dura **5**: el más lento manda.

## Callejones sin salida
Desde **cada** paso debe poder llegarse al final. Si alguien dibuja "Pago en revisión" y no sale ninguna flecha, el pasajero se queda ahí para siempre. Revisarlo en el papel sale mucho más barato que descubrirlo con clientes dentro.

## ¿Cuántas pruebas necesito?
Dos decisiones seguidas, con dos salidas cada una, dan 2 · 2 = **4** caminos. Con diez, 1024. No puedes probarlos todos.

La **complejidad ciclomática** da un número más razonable. Es una resta y una suma:

~~~
complejidad = flechas − pasos + 2
~~~

Los **pasos** son todos los dibujos: el inicio, las acciones, los rombos y el final. Vale para un diagrama con **un** inicio y **un** final, sin barras y sin pasos sueltos.

~~~
        inicio
           ▼
       ¿cupón? ──sí──▶ descuento
           │ no            │
           ▼               │
         pagar ◀───────────┘
           ▼
          fin

pasos:    inicio, ¿cupón?, descuento, pagar, fin                     = 5
flechas:  inicio→¿cupón?, ¿cupón?→descuento, ¿cupón?→pagar,
          descuento→pagar, pagar→fin                                 = 5
complejidad = 5 − 5 + 2 = 2
~~~

Sale 2: con cupón y sin cupón. Con ese número de pruebas, bien elegidas, puedes pasar por **todas las flechas**. Un atajo: si cada rombo tiene dos salidas, es el número de **rombos más 1**.

## Ejemplo resuelto a mano
**"Al entrar, escribes la clave. Si es mala, vuelves a escribirla. Si es buena y tienes el código activado, escribes el código. Después ves tu inicio."**

1. **Pasos:** inicio, clave, ¿buena?, ¿código activado?, código, ver inicio, fin: **7**.
2. **Flechas:** inicio→clave, clave→¿buena?, ¿buena?→clave (mala), ¿buena?→¿código activado?, ¿código activado?→código, ¿código activado?→ver inicio, código→ver inicio, ver inicio→fin: **8**.
3. **Complejidad:** 8 − 7 + 2 = **3**. Con el atajo: 2 rombos + 1 = 3. Coincide.
4. **Pruebas:** clave buena sin código; clave buena con código; una clave mala y después la buena.
5. **¿Hay callejones?** Desde todos se llega al fin. Aunque hay algo que preguntar: ¿puede fallar la clave **sin límite**? Eso es un requisito que falta.

## Ejercicios
1. A llama a B, B llama a C. ¿Quién tiene que contestar primero?
2. En ese caso, ¿puede A llamar a D antes de que B conteste?
3. Preparar la mesa tarda 4 minutos y calentar la sopa, 6. Se hacen a la vez, con una barra. ¿Cuánto dura?
4. Un diagrama tiene 9 flechas y 8 pasos. ¿Qué complejidad tiene?
5. Tres rombos seguidos de dos salidas. ¿Cuántos caminos hay? ¿Y qué complejidad?

## Solución de los ejercicios
1. **C**, a B. Después B, a A.
2. **No**: A está esperando. Con mensajes asíncronos sí podría.
3. **6 minutos**.
4. 9 − 8 + 2 = **3**.
5. 2 · 2 · 2 = **8** caminos. La complejidad es 3 + 1 = **4**.
