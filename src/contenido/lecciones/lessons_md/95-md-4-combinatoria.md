---
id: l-md-combinatoria
grupo: discretas
min: 15
titulo: Combinatoria: contar sin enumerar
resumen: Regla del producto y de la suma, factorial, permutaciones y combinaciones, con una pregunta que te dice cuál usar.
practica: md-6
objetivos:
- Usar la regla del producto y la de la suma.
- Calcular factoriales, permutaciones y combinaciones.
- Decidir si el orden importa.
clave:
- "Y" suele multiplicar; "o" suele sumar, si no hay casos repetidos.
- Pregunta primero si el orden importa.
- Si importa, son permutaciones. Si no, son combinaciones.
- Una combinación es una permutación dividida entre las formas de ordenar el grupo.
---
## Para qué sirve
¿Cuántas contraseñas de 4 números hay? ¿Cuántos partidos juega un torneo de 8 equipos? Escribirlos todos sería eterno. La **combinatoria** cuenta sin hacer la lista.

En programación te dice si probar todas las opciones tarda un segundo o mil años.

## Regla del producto y regla de la suma
**Producto:** si haces una elección **y** después otra, multiplicas.

Tienes 3 camisas y 4 pantalones: 3 · 4 = **12** formas de vestirte. El punto **·** es "por".

**Suma:** si eliges una cosa **o** la otra, sumas.

Para ir al trabajo hay 2 buses o 3 rutas de bici: 2 + 3 = **5** formas. Solo vale si ninguna opción está en los dos grupos.

## Factorial: ordenar todo
¿De cuántas formas se sientan 4 personas en 4 sillas?

- En la primera silla, 4 opciones.
- En la segunda quedan 3. En la tercera, 2. En la última, 1.

4 · 3 · 2 · 1 = **24**. Eso es el **factorial** de 4 y se escribe **4!**

Por definición **0! = 1**: solo hay una forma de ordenar nada.

Crece muy rápido: 10! = 3.628.800 y 20! ya tiene 19 cifras.

## Permutaciones: elegir unos pocos, con orden
De **n** cosas coges **k**, y el orden importa. Por ejemplo, oro, plata y bronce entre 8 personas:

8 · 7 · 6 = **336**

P(n, k) = n! / (n − k)!

Con números: 8! / 5! = 40.320 / 120 = 336. Dividir entre 5! borra las posiciones que no te interesan.

## Combinaciones: elegir unos pocos, sin orden
Ahora eliges 3 de 8 personas para un equipo. Ana, Beto y Caro son el mismo equipo que Caro, Ana y Beto.

Cada equipo aparece 3! = 6 veces en la cuenta anterior. Así que divides:

C(n, k) = n! / (k! · (n − k)!)

C(8, 3) = 336 / 6 = **56**

## Cómo saber cuál usar
| Pregunta | Fórmula | Ejemplo |
| --- | --- | --- |
| ¿Usas todos y los ordenas? | n! | Ordenar 5 libros: 120 |
| ¿Eliges k y el orden importa? | P(n, k) | Podio de 8 personas: 336 |
| ¿Eliges k y el orden no importa? | C(n, k) | Equipo de 3 entre 8: 56 |
| ¿Se puede repetir y el orden importa? | nᵏ | PIN de 4 números: 10⁴ = 10.000 |

Prueba rápida: cambia dos elementos de sitio. Si te sale algo **distinto**, el orden importa.

## Ejemplo resuelto a mano
**De 5 hombres y 4 mujeres se forma un comité con 2 hombres y 2 mujeres. ¿Cuántos comités hay?**

1. ¿Importa el orden? No, es un comité. Uso combinaciones.
2. Hombres: C(5, 2) = 5! / (2! · 3!) = 120 / (2 · 6) = **10**.
3. Mujeres: C(4, 2) = 4! / (2! · 2!) = 24 / 4 = **6**.
4. Elijo hombres **y** mujeres, así que multiplico: 10 · 6 = **60**.

En Python lo compruebas con `math.comb(5, 2) * math.comb(4, 2)`.

## Ejercicios
1. Un menú tiene 3 entradas, 5 platos y 2 postres. ¿Cuántas comidas distintas hay con uno de cada?
2. ¿Cuántos partidos hay si 8 equipos juegan todos contra todos una vez?
3. ¿Cuántas contraseñas de 3 letras distintas se hacen con las 5 vocales?
4. ¿De cuántas formas se ordenan 6 canciones en una lista?
5. ¿Cuántas placas hay con 3 letras de 26 y 3 números, si se pueden repetir?

## Solución de los ejercicios
1. 3 · 5 · 2 = **30**.
2. Un partido es una pareja sin orden: C(8, 2) = **28**.
3. El orden importa y no se repite: 5 · 4 · 3 = **60**.
4. 6! = **720**.
5. 26³ · 10³ = 17.576 · 1.000 = **17.576.000**.
