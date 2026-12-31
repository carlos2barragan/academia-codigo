---
id: l-co-interbloqueos
grupo: computador
min: 15
titulo: Interbloqueos: todos esperan y nadie avanza
resumen: Por qué dos procesos pueden quedarse esperándose para siempre, cómo evitarlo y cómo saber si es seguro prestar un recurso.
practica: co-6
objetivos:
- Nombrar las cuatro condiciones de un interbloqueo.
- Evitarlo pidiendo los recursos en el mismo orden.
- Usar el algoritmo del banquero para saber si un estado es seguro.
clave:
- Hacen falta las cuatro condiciones a la vez. Rompe una y no ocurre.
- Pedir siempre los cerrojos en el mismo orden rompe la espera en círculo.
- Un estado es seguro si existe un orden en el que todos terminan.
- Inseguro no quiere decir bloqueado: quiere decir que podría pasar.
---
## La idea: dos personas y una receta
Ana tiene el cuchillo y espera la tabla. Beto tiene la tabla y espera el cuchillo. Ninguno suelta lo suyo. Nadie cocina.

Eso es un **interbloqueo** (deadlock): un grupo de procesos en el que cada uno espera algo que tiene otro del grupo.

~~~
hilo 1                    hilo 2
with cuchillo:            with tabla:
    with tabla:               with cuchillo:
        cortar()                  cortar()
~~~

A veces funciona. Falla cuando los dos cogen su primer cerrojo a la vez. Por eso cuesta tanto encontrarlo.

## Las cuatro condiciones
Tienen que darse **todas a la vez**:

1. **Exclusión:** el recurso lo usa uno cada vez.
2. **Retener y esperar:** guardas lo que tienes mientras pides más.
3. **Sin quitar:** nadie te lo puede quitar; solo lo sueltas tú.
4. **Espera en círculo:** Ana espera a Beto y Beto espera a Ana.

## Cómo evitarlo
Basta con romper una. La más fácil suele ser la cuarta: **todos piden en el mismo orden**.

~~~
hilo 1                    hilo 2
with cuchillo:            with cuchillo:      # el mismo primero
    with tabla:               with tabla:
~~~

Quien coge el cuchillo es el único que puede ir a por la tabla. El otro espera sin tener nada.

Otras formas: pedir todo de una vez, o esperar solo un rato, soltarlo todo y volver a intentarlo. Las bases de datos suelen detectar el círculo y cancelar una de las transacciones.

## Prestar con cabeza: el banquero
Un banquero no presta si después no puede terminar de atender a nadie. El sistema puede hacer lo mismo si sabe tres cosas:

- **Libres:** lo que queda por repartir.
- **Tiene:** lo que ya usa cada proceso.
- **Necesita:** lo que todavía le falta, como mucho, para terminar.

Un estado es **seguro** si hay un orden en el que todos terminan. Para buscarlo:

1. Busca un proceso que **necesite** lo mismo o menos que lo **libre**, en todos los recursos.
2. Imagina que termina: devuelve todo lo que **tiene**. Súmalo a lo libre.
3. Repite con los demás. Si terminan todos, es seguro. Si te atascas, no.

Al terminar solo sumas lo que **tenía**. Lo que necesitaba lo coge y lo devuelve: no cambia la cuenta.

## Ejemplo resuelto a mano
**Hay impresoras y escáneres, en ese orden. Libres: (1, 0). ¿Es seguro?**

| Proceso | Tiene | Necesita |
| --- | --- | --- |
| A | (1, 1) | (2, 1) |
| B | (1, 1) | (1, 0) |
| C | (1, 1) | (1, 2) |

1. A no puede: necesita 2 impresoras. C tampoco: necesita 2 escáneres. **B sí.**
2. B termina y devuelve (1, 1). Libres: (2, 1).
3. **A** necesita (2, 1): puede. Devuelve (1, 1). Libres: (3, 2).
4. **C** necesita (1, 2): puede. Libres: (4, 3).

Terminan todos: **es seguro**, con el orden B, A, C.

**¿Y si A pide ahora la impresora libre?** Quedaría libre (0, 0), A con (2, 1) y necesitando (1, 1). B necesita (1, 0), A (1, 1) y C (1, 2): nadie puede terminar. **No es seguro**, así que A debe esperar aunque haya una impresora libre.

## Seguro, inseguro y bloqueado
Inseguro no es lo mismo que bloqueado. Quizá un proceso suelte algo antes de pedir más y no pase nada. El banquero no se arriesga.

En la práctica casi ningún sistema operativo usa el banquero, porque los programas no dicen por adelantado cuánto van a necesitar. Se estudia porque enseña a razonar. En tu código, lo normal es fijar un orden para los cerrojos.

## Ejercicios
1. Hay 3 martillos libres. P tiene 1 y necesita 4 más. Q tiene 2 y necesita 3. ¿Es seguro?
2. ¿Qué condición se rompe si cada proceso pide todo de una vez al empezar?
3. X espera a Y, Y espera a Z, Z espera a X. ¿Hay interbloqueo, si cada recurso es único?
4. X espera a Y, y Z también espera a Y. Y no espera a nadie. ¿Hay interbloqueo?
5. En el ejemplo, ¿es seguro darle a **B** la impresora libre?

## Solución de los ejercicios
1. **Sí.** Q puede (3 ≤ 3) y devuelve 2: quedan 5 libres. P necesita 4 y puede. El signo **≤** se lee "menor o igual que".
2. **Retener y esperar.**
3. **Sí**: es un círculo de tres.
4. **No**: Y termina y suelta. No hay círculo.
5. **Sí.** B se queda sin necesitar nada, termina y devuelve (2, 1). Después siguen A y C.
