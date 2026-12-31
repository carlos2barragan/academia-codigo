---
id: l-rd-casos
grupo: requisitos
min: 15
titulo: Casos de uso: contar la historia completa
resumen: Quién quiere conseguir qué, paso a paso, y qué ocurre cuando algo se tuerce. Es la base de tus pruebas.
practica: rd-2
objetivos:
- Escribir un caso de uso con su actor, su condición previa, su flujo principal y sus alternativas.
- Leer un diagrama de casos de uso.
- Sacar una lista de pruebas a partir del texto.
clave:
- El actor es un papel, no una persona. Puede ser otro sistema.
- El flujo principal cuenta el día en que todo va bien. Los alternativos, los demás días.
- Cada flujo alternativo dice dónde se separa y dónde vuelve, o que termina ahí.
- Una prueba por cada flujo es el mínimo.
---
## Un requisito es una frase. Falta la película
"El pasajero compra un tiquete" cabe en un renglón. Pero, ¿en qué orden pasan las cosas? ¿Y si alguien le gana el puesto? ¿Y si el banco dice que no?

Un **caso de uso** cuenta la historia entera: cómo alguien consigue algo con tu sistema.

Las partes básicas están en [Cómo documentar](#/leccion/l-arqdoc-documentar). Aquí vamos más a fondo: el dibujo, los saltos entre pasos y las pruebas.

## El actor es un papel
Un **actor** es quien usa el sistema desde fuera. No es una persona concreta, es un **papel**. Marta puede ser vendedora por la mañana y pasajera por la tarde: una persona, dos actores.

También puede ser **otro sistema**. En BusTicket, el banco que cobra es un actor: está fuera y habla con nosotros.

## El dibujo
~~~
              ┌─────────── BusTicket ────────────┐
              │                                  │
 Pasajero ────┼──── ( Buscar viaje )             │
     │        │                                  │
     └────────┼──── ( Comprar tiquete ) ─────────┼──── Banco
              │              ┊                   │
              │              ┊ «include»         │
              │              ▼                   │
              │     ( Comprobar puesto libre )   │
              │                                  │
 Vendedor ────┼──── ( Anular tiquete )           │
              └──────────────────────────────────┘
~~~

- El **rectángulo** es el límite del sistema: lo que construyes tú.
- Cada **óvalo** es algo que alguien consigue. Aquí los pintamos con paréntesis.
- La **línea** une al actor con lo que hace.

Hay dos flechas de puntos que se confunden mucho:

| Flecha | Significa | Ejemplo |
| --- | --- | --- |
| «include» | lo hace **siempre** | comprar siempre comprueba el puesto |
| «extend» | lo hace **a veces** | aplicar un cupón puede añadirse a comprar |

La flecha de include sale del caso grande y apunta al trozo que incluye: de Comprar a Comprobar puesto. La de extend va al revés: sale del añadido y apunta al grande.

El dibujo es solo el índice. Lo que de verdad ayuda es **el texto**.

## El texto
~~~
Caso de uso:   Comprar un tiquete
Actor:         Pasajero
Antes:         ha iniciado sesión

Flujo principal
  1. Elige un viaje.
  2. Elige un puesto.
  3. Paga.
  4. Recibe el tiquete.

Flujos alternativos
  2a. El puesto ya está ocupado:
        el sistema lo avisa y enseña los libres. Vuelve al paso 2.
  3a. El banco rechaza el pago:
        el sistema libera el puesto. Termina.

Después:       el puesto está vendido y hay un tiquete.
~~~

- **Antes** es la **precondición**: lo que debe ser verdad para empezar. Si no lo es, el caso ni arranca.
- **Después** es la **postcondición**: cómo queda todo si sale bien.

## Leer los alternativos
**2a** quiere decir: en el paso **2**, primera alternativa. Si hubiera otra en el mismo paso, sería 2b.

Cada alternativa responde tres preguntas:

1. **¿Dónde se separa?** En el paso 2.
2. **¿Qué pasa?** El sistema avisa.
3. **¿Y luego?** Vuelve al paso 2, o termina.

La tercera es la que más se olvida. Sin ella, quien programa se la inventa.

## Seguirlo con el dedo
Alguien elige un puesto ocupado, después otro libre, y paga bien. ¿Qué pasos ocurren?

~~~
1  Elige un viaje
2  Elige un puesto            ← ocupado: 2a
      Avisa y enseña los libres
2  Elige un puesto            ← vuelve al 2, ahora sí
3  Paga
4  Recibe el tiquete
~~~

El paso 2 sale **dos veces**. No es un error: es lo que ocurrió.

## De la historia a las pruebas
Cada camino es una prueba. Con este caso, como mínimo:

| Prueba | Qué pasa | Qué debe quedar |
| --- | --- | --- |
| Todo bien | nada raro | puesto vendido y un tiquete |
| 2a | puesto ocupado | puede elegir otro |
| 3a | pago rechazado | el puesto vuelve a estar libre y **no** hay tiquete |
| Sin sesión | falta la precondición | no empieza |

Cuidado con las pruebas que **parecen** cubrir algo. Si en la misma prueba el pago se rechaza y termina, lo que ibas a comprobar en el paso 4 nunca ocurre.

## Historia de usuario y caso de uso
La [historia de usuario](#/leccion/l-agil) es más corta: "Como pasajero, quiero elegir mi puesto para viajar junto a la ventana". Sirve para acordar **qué** se quiere. El caso de uso detalla **cómo** transcurre. Muchos equipos escriben historias para todo y casos de uso solo para lo delicado, como cobrar.

## Ejemplo resuelto a mano
**Escribe el caso "Sacar dinero" de un cajero automático.**

1. **Actor:** el cliente. El banco también, porque confirma el saldo.
2. **Antes:** la tarjeta es válida y está dentro.
3. **Flujo principal:** 1. Escribe la clave. 2. Pide una cantidad. 3. El cajero entrega los billetes. 4. Recoge la tarjeta.
4. **¿Qué se tuerce en el 1?** 1a. Clave mala: avisa y vuelve al 1. 1b. Tercera clave mala: se queda la tarjeta y termina.
5. **¿Y en el 2?** 2a. No hay saldo: avisa y vuelve al 2.
6. **¿Y en el 3?** 3a. No quedan billetes: no descuenta nada, devuelve la tarjeta y termina.
7. **Después:** el saldo bajó exactamente lo entregado.
8. **Pruebas:** el camino bueno más 1a, 1b, 2a y 3a: **5** como mínimo. Y una más, con una tarjeta que no vale.

## Ejercicios
1. BusTicket manda un correo con un servicio externo. ¿Ese servicio es actor?
2. "Anular un tiquete" siempre calcula cuánto se devuelve. ¿Include o extend?
3. Añadir una maleta extra es opcional al comprar. ¿Include o extend?
4. Con el caso "Comprar un tiquete" de arriba: elige puesto y el banco rechaza el pago. Escribe los pasos que ocurren.
5. ¿Qué falta aquí? "3b. Se corta la conexión con el banco: el sistema muestra un aviso".

## Solución de los ejercicios
1. **Sí**: está fuera y habla con el sistema.
2. **Include**, porque es siempre.
3. **Extend**, porque es a veces.
4. Elige un viaje, elige un puesto, paga, el sistema **libera el puesto**. Ahí termina.
5. Decir **qué pasa después**: si vuelve al paso 3 o termina, y si el puesto queda libre.
