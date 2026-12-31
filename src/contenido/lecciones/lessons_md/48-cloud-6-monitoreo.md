---
id: l-cloud-monitoreo
grupo: cloud
min: 10
titulo: Monitorear: enterarte antes que tus usuarios
resumen: Registros, métricas y alertas. Cómo pasar de "la web va mal" a saber qué ruta, desde qué hora y con qué versión.
practica: cl-11
objetivos:
- Distinguir registros, métricas y trazas.
- Vigilar cuatro medidas que sirven para casi cualquier servicio.
- Seguir un orden cuando algo se rompe.
clave:
- Mira proporciones, no cantidades. 4 fallos de 10 es peor que 40 de 10.000.
- Primero para el daño y después busca la causa.
- Cada alerta debe pedir una acción. Si no, sobra.
---
## Tres formas de mirar
- **Métricas:** números cada cierto tiempo. Dicen **que algo va mal**.
- **Registros** (*logs*): una línea por cada cosa que pasa. Dicen **qué pasó**.
- **Trazas:** el camino de una petición por varios servicios. Dicen **dónde se atascó**.

Se usan en ese orden: la métrica avisa, el registro explica y la traza señala.

## Cuatro medidas para empezar
| Medida | Pregunta |
| --- | --- |
| Tráfico | ¿Cuántas peticiones llegan? |
| Errores | ¿Qué parte falla? |
| Tiempo de respuesta | ¿Cuánto espera la gente? |
| Saturación | ¿Cuánto margen queda de memoria, disco o conexiones? |

Con el tiempo, **no te quedes en la media**. Si 95 personas esperan 100 ms y 5 esperan 10 segundos, la media sale 595 ms: un número que no le pasa a nadie. Mira el **p95**, el tiempo que no supera el 95 % de las peticiones, y también el **p99**, que aquí sí enseña a esas 5 personas.

## Un registro que se puede leer
~~~
Mal:   algo falló
Bien:  18:20 v7 /buscar 503 2400
~~~

Hora, versión, ruta, estado y duración. Así puedes agrupar y contar. **Nunca** escribas contraseñas, tokens ni números de tarjeta: los registros los lee mucha gente.

## Qué estados cuentan como fallo
- **4xx:** suele ser quien pide. Una contraseña mal escrita da 401.
- **5xx:** eres tú. Esto es lo que se vigila.

Un salto raro de 4xx también merece una mirada: quizá publicaste un enlace roto.

## Cuando suena la alarma
1. **¿A quién afecta?** ¿A todo el mundo o a una sola ruta?
2. **¿Desde cuándo?** Busca el primer fallo.
3. **¿Qué cambió a esa hora?** Muchas veces, una versión nueva.
4. **Para el daño.** Vuelve a la versión anterior. No hace falta entender la causa todavía.
5. **Busca la causa** con calma.
6. **Escríbelo**: qué pasó, por qué, y qué cambias para que no se repita.

Mucha gente se salta el paso 4 y se pone a depurar con los clientes esperando.

## Alertas que sirven
- Avisa por lo que **nota la gente**: "falla más del 2 % de los pagos durante 5 minutos".
- No avises por cada pico de CPU. Si nadie tiene que hacer nada, no es una alerta.
- Pon una de **gasto**: en la nube, una factura también es un fallo.

Cada nube trae lo suyo: **CloudWatch** en AWS, **Azure Monitor** y **Cloud Monitoring** en Google. Fuera de ellas, una pareja muy usada es **Prometheus** con **Grafana**.
