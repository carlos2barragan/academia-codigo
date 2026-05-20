---
id: l-sen-liderazgo
grupo: lider
min: 13
titulo: Liderazgo técnico: revisar, estimar, comunicar y guiar
resumen: Code reviews que ayudan, estimaciones honestas, hablar con quien no es técnico, dar feedback y definir una estrategia.
practica: lider-1, lider-2, lider-3, lider-4, lider-5
clave:
- Un buen review prioriza (seguridad y corrección primero), explica el porqué y distingue lo bloqueante de lo opcional.
- Estima con rangos y supuestos, no con un número único; reduce la incertidumbre con spikes.
- A la dirección se le habla de impacto y opciones, con la conclusión primero.
- El feedback útil es específico, sobre conductas observadas, con un plan y apoyo.
- La estrategia técnica es diagnóstico, política guía y acciones coherentes, no una lista de deseos.
---
Subir de nivel no es escribir más código: es **multiplicar** el de los demás. Estas son las habilidades que más cambian al pasar a senior.

## Revisar código (code review)
El objetivo no es demostrar que sabes: es mejorar el código **y** a la persona.

**Orden de prioridad** al revisar:
1. **Seguridad y corrección**: inyección, datos sin validar, casos borde, condiciones de carrera.
2. **Diseño**: ¿está en el lugar correcto? ¿se puede probar?
3. **Pruebas**: ¿cubren lo importante?
4. **Legibilidad** y nombres.
5. **Estilo**: lo mínimo; si puede automatizarse, que lo haga una herramienta.

Cómo escribir los comentarios:
- Explica el **porqué**, no solo el qué: *"esto concatena texto del usuario en SQL, permite inyección; usa parámetros"*.
- Distingue **bloqueante** de **sugerencia** (*nit*: detalle menor). Etiquetas como `blocking:`, `suggestion:`, `nit:` evitan malentendidos.
- Pregunta en vez de ordenar cuando no estés seguro: *"¿qué pasa si `cliente` es None?"*
- **Reconoce lo bueno**. Un review solo de críticas desanima.
- Apunta al código, no a la persona. Con alguien junior, el review es **mentoría**: enlaza recursos y ofrece una llamada para los temas grandes.

## Estimar con honestidad
Un número único ("tres semanas") es una promesa que casi seguro se rompe. Una estimación honesta es un **rango** con sus condiciones:

| Escenario | Qué incluye |
| --- | --- |
| **Mejor caso** | Todo sale como se espera |
| **Probable** | Algunos imprevistos normales |
| **Peor caso** | Los riesgos conocidos se materializan |

Además:
- **Supuestos** explícitos ("el proveedor tiene sandbox", "no hay revisión legal").
- **Riesgos** y cómo reducirlos. Cuando algo es desconocido (nunca procesaste pagos), propón un **spike**: unos días acotados para investigar o prototipar y volver con una estimación mejor.
- **Descompón** en hitos pequeños entregables. Reduce la incertidumbre y permite ver el avance.
- Negocia **alcance**, no calidad: *"si necesitas la fecha mínima, entreguemos pagos con tarjeta sin reembolsos y los añadimos después"*.
- Reestima cuando aprendas algo nuevo y comunícalo temprano.

## Comunicar a la dirección
Quien decide presupuestos no necesita la arquitectura; necesita **impacto, riesgo y opciones**.

Estructura de pirámide:
1. **Conclusión y petición**, primero: *"Pido 3 meses de un equipo para reemplazar facturación."*
2. **Por qué importa**, en lenguaje de negocio y con números: incidentes al mes, horas perdidas, funcionalidades bloqueadas, ingresos en riesgo.
3. **Opciones** con sus compromisos: no hacer nada (coste de seguir igual), parche, reescritura por fases. Recomienda una.
4. **Riesgos y cómo se mitigan**; cómo y cuándo verán resultados (hitos).
5. **Qué necesitas de ellos.**

Evita jerga, siglas sin explicar y la historia técnica completa. Si se la cuentas a una persona no técnica y entiende **qué gana y qué arriesga**, funcionó.

## Feedback y mentoría
El modelo **SBI** ayuda a ser claro y justo:
- **Situación**: cuándo y dónde. *"En el PR de la semana pasada..."*
- **Comportamiento** observable: *"...enviaste la función sin pruebas"*. Hecho, no juicio ("eres descuidado").
- **Impacto**: *"...y el bug llegó a producción"*.

Después, **escucha**: puede haber un contexto que no ves (instrucciones poco claras, miedo a preguntar). Con alguien desanimado:
- Empieza por **reconocer** lo que sí hace bien y por entender su visión.
- Pactad **2 o 3 metas concretas y medibles** (escribir pruebas en cada PR, responder a cada comentario de revisión), no un listado enorme.
- Ofrece **apoyo**: sesiones de programación en pareja, ejemplos, revisiones más frecuentes al inicio.
- Fija **seguimiento** regular (1 a 1 semanal) y revisa el progreso con datos.
- El feedback negativo se da en privado, pronto y con frecuencia; el reconocimiento, también en público.

Mentoría (compartir tu experiencia), *coaching* (hacer preguntas para que encuentre su respuesta) y *patrocinio* (abrirle oportunidades) son cosas distintas.

## Estrategia técnica
Cuando todo duele a la vez (despliegues lentos, incidentes, entregas que tardan el triple), la tentación es una lista de 30 mejoras. Una estrategia útil tiene tres partes (Richard Rumelt):

1. **Diagnóstico**: qué está realmente mal y por qué. Apóyate en datos: las **métricas DORA** (frecuencia de despliegue, tiempo de entrega de cambios, tasa de fallos, tiempo de recuperación).
2. **Política guía**: el enfoque que elige y lo que descarta. *"Reducir el tamaño de los cambios y automatizar el despliegue antes de reescribir nada."*
3. **Acciones coherentes** que se refuerzan: CI, pruebas automatizadas, despliegue continuo, *feature flags*, observabilidad, en un orden con hitos a 30, 60 y 90 días.

Define **cómo medirás el éxito**, qué **no** harás (decir no también es estrategia) y cómo gestionarás los riesgos y el cambio en las personas. Una estrategia sin prioridades claras es solo una lista de deseos.
