---
id: l-ia-patrones
grupo: iaauto
min: 13
titulo: Patrones de agentes: cadena, enrutador, equipo y revisor
resumen: Las seis formas de organizar llamadas a un modelo, cuándo merece la pena usar varios agentes y dónde poner a una persona.
practica: ai-16
objetivos:
- Reconocer seis patrones y saber cuándo usar cada uno.
- Construir un enrutador que no se rompe si el modelo contesta raro.
- Decidir si hacen falta varios agentes.
clave:
- Si conoces los pasos, escríbelos en código. El agente es para cuando no los conoces.
- Un enrutador siempre necesita una salida por defecto.
- Varios agentes cuestan más y se coordinan peor. Úsalos si las partes son independientes.
- Una persona aprueba lo que no se puede deshacer.
---
## Del más fijo al más libre
| Patrón | Cómo funciona | Ejemplo |
| --- | --- | --- |
| **Cadena** | La salida de un paso entra en el siguiente | Extraer datos → validarlos → redactar el correo |
| **Enrutador** | Clasifica y manda a quien sabe | Queja, factura o duda técnica |
| **En paralelo** | Varias partes a la vez y se juntan | Revisar seguridad, estilo y pruebas |
| **Coordinador y ayudantes** | Un modelo reparte el trabajo sobre la marcha | Investigar un tema en varias fuentes |
| **Autor y revisor** | Uno escribe, otro critica y se repite | Traducir y pulir un texto |
| **Agente** | El modelo elige cada paso con herramientas | Arreglar un error en un proyecto |

Los tres primeros los controla **tu código**: son baratos, previsibles y fáciles de probar. Empieza por ahí.

## El enrutador, bien hecho
~~~
mensaje ─▶ ¿qué es? ─┬─ "factura" ─▶ flujo de facturas
                     ├─ "envio"   ─▶ flujo de envíos
                     └─ cualquier otra cosa ─▶ una persona
~~~

El modelo devuelve texto, y el texto puede venir sucio: `" Factura\n"`, o `"creo que es una factura"`. Tu código:

1. Limpia espacios y mayúsculas.
2. Comprueba que la etiqueta está en **tu lista**.
3. Si no está, o si la llamada falla, usa la **salida por defecto**.

Para clasificar suele bastar un modelo pequeño y barato. Guarda el grande para los casos difíciles.

## Autor y revisor
Funciona si el revisor tiene un criterio claro: "¿pasa las pruebas?", "¿cita una fuente por afirmación?". Con "¿está bien?" casi siempre dirá que sí.

Pon un máximo de vueltas, dos o tres. Y si puedes comprobarlo con código (que compile, que el JSON sea válido), usa código.

## ¿Uno o varios agentes?
Varios agentes ayudan cuando:

- las partes son **independientes**, como leer diez documentos distintos,
- cada una generaría mucho **ruido** en el contexto principal,
- cada una necesita **permisos distintos**.

Estorban cuando todos tocan lo mismo. Dos agentes que editan el mismo archivo se pisan, porque ninguno sabe qué decidió el otro.

Al encargar una tarea a un subagente, dale lo que darías a alguien que acaba de llegar: el objetivo, lo que ya se sabe, qué no debe tocar y qué forma tiene la respuesta.

## Dónde va la persona
| Acción | Quién decide |
| --- | --- |
| Leer, buscar, preparar un borrador | El agente |
| Enviar, publicar, pagar | Una persona aprueba |
| Borrar datos o cambiar permisos | Una persona aprueba, y queda registrado |

La aprobación tiene que enseñar **qué se va a hacer exactamente**: a quién se escribe, qué dice y cuánto cuesta. Un "¿Continuar?" sin detalles se acepta sin leer.

## Parar a tiempo
Todo bucle necesita cuatro límites: pasos, tiempo, dinero y **repetición**. Si pide tres veces la misma herramienta con los mismos datos, está atascado: que lo pare tu código.

## Así sí y así no
- **Sí** empieza con una sola llamada y mide.
- **Sí** guarda la traza de cada paso para entender los fallos.
- **No** pongas cinco agentes "con personalidad" hablando entre ellos si una cadena lo resuelve.
- **No** dejes que el modelo sea quien compruebe los permisos.
