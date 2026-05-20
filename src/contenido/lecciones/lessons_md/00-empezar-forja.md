---
id: l-empezar-forja
grupo: empezar
min: 8
titulo: Cómo usar Forja y cómo estudiar para que se te quede
resumen: El mapa, las notas, las pistas, las soluciones y un método de estudio de cinco pasos.
clave:
- Lee la lección, intenta el reto sin pistas, califica, compara con la solución y repite hasta 9 o 10.
- Con 7 o más superas el reto y se abre el siguiente.
- La solución se desbloquea al enviar un intento real: úsala para comparar, no para copiar.
- Constancia diaria corta gana a maratones de fin de semana.
---
Forja no es un curso en vídeo: es un gimnasio de código con teoría a mano. Aprendes **haciendo**, y la teoría está aquí mismo para consultarla cuando la necesites.

## Las tres secciones
| Sección | Para qué sirve |
| --- | --- |
| **Mapa** | Los retos, ordenados por ruta y dificultad. Aquí practicas. |
| **Aprender** | Lecciones cortas que explican lo que necesitas antes de cada grupo de retos. |
| **Guía de experto** | El panorama completo: plan de 12 meses, rangos, proyectos, empleo y dónde seguir. |

## Si nunca has programado
Sigue **Tu plan de 4 semanas** (la siguiente lección): te dice qué leer y qué retos hacer cada día. Empieza por el grupo **Fundamentos: escribir tu primer código**, en Aprender, y por el camino **Python paso a paso** del mapa: veinte retos diminutos, cada uno con una sola idea nueva, que te llevan de tu primer `return` a los retos normales de Python.

## Cómo funciona un reto
- Cada reto tiene un enunciado, un editor y un botón **Calificar** (atajo: `Ctrl+Enter`).
- La nota va del 1 al 10. Con **7 o más** superas el reto y se abre el siguiente de la ruta.
- Muchos retos **ejecutan tu código con pruebas reales**. Si una prueba falla, verás cuál. Para superar un reto con pruebas deben pasar todas.
- Los retos de diseño, liderazgo o infraestructura se evalúan por rúbrica (o por Claude si configuras una clave).
- Las **pistas** aparecen de una en una. Úsalas solo después de intentarlo de verdad.
- Al enviar tu primer intento real se desbloquea la **solución de referencia**. Sirve para comparar tu enfoque con otro, no para copiar.

## Rangos y la Parte 2
Cada mejor nota suma puntos de experiencia (XP) y sube tu rango. La **Parte 2: Senior** se abre cuando superas todos los retos de la Parte 1. La **Parte 3: Inglés** es aparte: no bloquea nada ni suma al rango.

## Calificación con Claude (opcional)
Sin configurar nada, Forja califica con una rúbrica local. Si quieres comentarios detallados de Claude:

~~~
1. Copia el archivo .env.example y llama a la copia .env
2. Pega tu clave:  ANTHROPIC_API_KEY=tu_clave
3. Reinicia el servidor (cierra la ventana y abre iniciar.bat)
~~~

Nunca subas tu archivo `.env` a Git ni lo compartas: la clave es como una contraseña.

## Un método de estudio que funciona
1. **Lee** la lección una vez, sin memorizar. Solo busca el mapa general.
2. **Intenta** el reto sin pistas. Pelear con el problema es lo que fija el aprendizaje.
3. **Califica**, lee la retroalimentación y corrige. Repite.
4. **Compara** con la solución de referencia. Pregúntate: ¿qué hace distinto y por qué?
5. **Reescribe** desde cero al día siguiente cualquier reto con menos de 9. Si lo puedes hacer sin mirar, ya es tuyo.

## Hábitos que marcan la diferencia
- **Poco y diario**: 45 minutos todos los días rinden más que 6 horas el sábado.
- **Explica en voz alta** lo que hiciste. Si no puedes explicarlo, aún no lo entiendes.
- **Lee el error completo**: casi siempre dice la línea y la causa. Aprender a leer errores es media programación.
- **Haz tus propios mini proyectos**: un script que automatice algo tuyo vale más que diez retos.
- **No te compares**. Cada persona tarda lo que tarda; lo único que importa es que el mes que viene sepas más que hoy.

## Si algo no carga
Comprueba que el servidor esté corriendo (`npm start` o `iniciar.bat`) y abre `http://localhost:3000`. Tu progreso se guarda en `data/progress.json`: es un archivo de texto, puedes hacerle copia de seguridad.
