---
id: l-rd-clases
grupo: requisitos
min: 17
titulo: UML 1: el diagrama de clases
resumen: Cómo dibujar las piezas de tu programa y sus uniones, y cómo pasar del dibujo al código sin perder nada.
practica: rd-3
objetivos:
- Leer una caja de clase, con sus signos + y −.
- Distinguir asociación, agregación, composición y herencia.
- Leer la multiplicidad en el lado correcto.
- Escribir en Python lo que dice un diagrama.
clave:
- Una caja tiene nombre, atributos y métodos. El + es público y el − es privado.
- Rombo lleno: la parte no vive sin el todo. Triángulo vacío: "es un".
- El número junto a una clase dice cuántos objetos de esa clase hay.
- Si dudas entre "es un" y "tiene un", dilo en voz alta.
---
## Un idioma de dibujos
**UML** es un conjunto de dibujos con reglas comunes. Un ingeniero de Cali y otro de Tokio leen lo mismo. Hay muchos tipos. En la carrera verás sobre todo tres: **clases**, **secuencia** y **actividades**.

El de **clases** enseña las piezas y cómo se unen. Es una foto: no dice qué ocurre primero.

Si todavía no usas clases en Python, pasa antes por [Programación orientada a objetos](#/leccion/l-diseno-poo).

## Una clase, una caja
~~~
┌──────────────────────────┐
│ Viaje                    │   nombre
├──────────────────────────┤
│ + destino: str           │   atributos: lo que sabe
│ - puestos: int           │
├──────────────────────────┤
│ + vender(puesto): bool   │   métodos: lo que hace
└──────────────────────────┘
~~~

- El **+** es **público**: cualquiera lo puede usar.
- El **-** es **privado**: solo lo usa la propia clase.
- Detrás de los dos puntos va el **tipo**. En un método, lo que devuelve.

En Python, lo privado se escribe con un guion bajo delante: self._puestos. Python no lo prohíbe, es un aviso: "no lo toques desde fuera".

¿Por qué esconderlo? Si cualquiera puede cambiar los puestos, cualquiera puede vender dos veces el mismo. Si solo cambia dentro de vender, la regla vive en **un** sitio.

## Las uniones
| Dibujo | Nombre | Se lee | Ejemplo |
| --- | --- | --- | --- |
| A ─── B | asociación | se conocen | un conductor y un bus |
| A ◇─── B | agregación | A reúne varios B, que viven por su cuenta | un equipo y sus jugadores |
| A ◆─── B | composición | B es parte de A y no vive sin ella | un edificio y sus pisos |
| B ───▷ A | herencia | B **es un** A | un perro es un animal |
| A ┄┄> B | dependencia | A usa B un momento | una factura usa una calculadora |

El rombo va en el lado **del todo**, no en el de la parte. El triángulo apunta a la clase **madre**, la más general.

## ¿Rombo lleno o vacío?
Pregunta: **si borro el todo, ¿tiene sentido la parte?**

- Borras el edificio. ¿Y el piso 3? No tiene sentido solo: **composición**, rombo lleno.
- Borras el equipo. ¿Y la jugadora? Sigue existiendo: **agregación**, rombo vacío.

En código se nota en **quién crea** la parte. En la composición, suele crearla el todo, por dentro. En la agregación, llega hecha desde fuera.

La agregación da muchas discusiones y hay equipos que no la usan. Si dudas, dibuja una línea simple.

## Multiplicidad: cuántos
Los números en las puntas dicen cuántos objetos hay:

| Se escribe | Quiere decir |
| --- | --- |
| 1 | exactamente uno |
| 0..1 | ninguno o uno |
| * | los que sean, también ninguno |
| 1..* | uno o más |

El número se lee **en la otra punta**. Para saber cuántos tiquetes tiene un viaje, miras el número que está **junto a Tiquete**:

~~~
┌─────────┐ 1            * ┌─────────┐
│ Viaje   │◆───────────────│ Tiquete │
└─────────┘                └─────────┘

un viaje tiene * tiquetes      un tiquete es de 1 viaje
~~~

Es la misma idea que la [cardinalidad](#/leccion/l-br-modelo) de las bases de datos.

## Herencia: hijas que cambian una parte
~~~
          ┌───────────────────────┐
          │ Envio                 │
          │ + costo(kilos): int   │
          └───────────△───────────┘
           ┌──────────┴──────────┐
┌──────────┴──────────┐ ┌────────┴────────────┐
│ EnvioUrgente        │ │ EnvioGratis         │
│ + costo(kilos): int │ │ + costo(kilos): int │
└─────────────────────┘ └─────────────────────┘
~~~

Las hijas tienen todo lo de la madre y **cambian lo que haga falta**. En su caja solo se escribe lo nuevo o lo que cambia. En Python:

~~~
class Envio:
    def costo(self, kilos):
        return 5000 * kilos

class EnvioUrgente(Envio):          # EnvioUrgente ES UN Envio
    def costo(self, kilos):         # mismo nombre, otra cuenta
        return 9000 * kilos

def cobrar(envio, kilos):
    return envio.costo(kilos)       # no pregunta de qué tipo es
~~~

Lo bonito está en cobrar. No tiene ningún if. Le das cualquier envío y **cada uno sabe su cuenta**. A eso se le llama **polimorfismo**: la misma llamada, distintas respuestas. Mañana inventas EnvioGratis y cobrar no cambia.

## No abuses de la herencia
Dilo en voz alta. "Un tiquete **es un** viaje": suena mal. "Un viaje **tiene** tiquetes": bien. Entonces no hay herencia, hay una lista dentro.

## Del dibujo al código
| En el dibujo | En Python |
| --- | --- |
| caja | class |
| + atributo | self.nombre |
| - atributo | self._nombre |
| línea con * | una lista, creada en __init__ |
| triángulo | class Hija(Madre) |
| dependencia | llega como parámetro de un método |

## Ejemplo resuelto a mano
**"Un pedido tiene varias líneas. Cada línea lleva un producto y una cantidad. Los productos están en el catálogo aunque nadie los pida. Hay pedidos normales y pedidos para llevar, que suman una bolsa."**

1. **Clases:** Pedido, Linea, Producto y PedidoParaLlevar.
2. **Pedido y Linea:** si borro el pedido, la línea "2 de esto" no significa nada. **Composición**. Un pedido, una o más líneas: 1 y 1..*.
3. **Linea y Producto:** el producto vive en el catálogo. **Asociación** simple. Cada línea, 1 producto; un producto, en * líneas.
4. **PedidoParaLlevar es un Pedido:** suena bien. **Herencia**. Cambia total().

~~~
┌───────────────┐ 1     1..* ┌─────────────────┐ *      1 ┌──────────────┐
│ Pedido        │◆───────────│ Linea           │──────────│ Producto     │
│ + total(): int│            │ + cantidad: int │          │ + precio: int│
└───────△───────┘            └─────────────────┘          └──────────────┘
        │
┌───────┴──────────┐
│ PedidoParaLlevar │
│ + total(): int   │
└──────────────────┘
~~~

5. **Con números:** 2 cafés de 3000 y 1 pan de 2000 son 8000. Para llevar, con una bolsa de 500, **8500**.

## Ejercicios
1. ¿Qué unión hay entre un libro y sus páginas?
2. ¿Y entre una playlist y sus canciones?
3. En "Cliente 1 ─── * Factura", ¿cuántos clientes tiene una factura?
4. ¿Es buena idea que Motor herede de Carro?
5. Un método privado se llama - calcular(): int. ¿Cómo lo escribes en Python?
6. ¿Por qué conviene que la lista de tiquetes sea privada?

## Solución de los ejercicios
1. **Composición**: una página no vive sin su libro.
2. **Agregación** o asociación simple: borras la lista y las canciones siguen.
3. **Uno**: miras el número junto a Cliente.
4. **No**. Un motor no es un carro. Un carro **tiene** un motor.
5. def _calcular(self):
6. Porque si alguien añade un tiquete a mano, se salta la comprobación del puesto.
