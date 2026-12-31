---
id: l-rv-pedir
grupo: revisa
min: 8
titulo: Pedir bien para revisar menos
resumen: Encargos con ejemplos, cambios pequeños y qué no pegar nunca en un chat. Cuanto mejor pides, menos tienes que corregir.
objetivos:
- Escribir un encargo que se pueda comprobar.
- Pedir cambios pequeños, fáciles de revisar.
- Saber qué datos no se comparten con una IA.
clave:
- Si no puedes comprobar el resultado, el encargo está incompleto.
- Un cambio pequeño se revisa. Uno enorme se aprueba sin mirar.
- La responsabilidad es de quien acepta el código.
---
## Un encargo que se puede comprobar
"Hazme una función para los descuentos" deja todas las decisiones a la IA. Compáralo con este:

~~~
Escribe precio_entrada(edad) en Python.
- De 0 a 11 años: 4 euros. De 12 a 64: 9. Desde 65: 6.
- Una edad negativa lanza ValueError.
Ejemplos: 11 → 4, 12 → 9, 64 → 9, 65 → 6
No añadas nada más. Si algo no está claro, pregunta.
~~~

Los **ejemplos en los bordes** hacen casi todo el trabajo. Además, ya tienes escritas tus pruebas.

## Paso a paso
1. **Pide primero el plan**, sin código. Corregir una idea cuesta una frase. Corregir 400 líneas cuesta una tarde.
2. **Un cambio cada vez.** Si puedes describirlo sin decir "y además", tiene buen tamaño.
3. **Guarda antes de empezar.** Con un commit limpio, `git diff` te enseña justo lo que tocó y puedes volver atrás.
4. **Pide que lo ejecute** y te enseñe la salida, no que te diga que funciona.
5. **Revisa tú**, con [las cinco pasadas](#/leccion/l-rv-metodo).

## Preguntas que sacan fallos
- ¿Qué casos **no** cubre este código?
- ¿Qué has supuesto que yo no te haya dicho?
- ¿Qué pasa con cero elementos? ¿Y con un millón?
- Explica esta línea como si no supiera programar.

Son un apoyo, no la revisión. Si le preguntas "¿está bien?", es fácil que te diga que sí. Una IA distinta, o una conversación nueva con solo el encargo y el código, suele ver más.

## Qué no se pega en un chat
- Claves, contraseñas y archivos `.env`.
- Datos de clientes: nombres, correos, teléfonos.
- Código de tu empresa, si no tienes permiso para usar esa herramienta.

Si necesitas un ejemplo, invéntate los datos. Y si ya se te escapó una clave, **cámbiala**: borrar el mensaje no basta.

## Cuándo no delegar
Ve con más calma en lo que toca **dinero, contraseñas, permisos o borrar datos**. Puedes pedir ayuda, pero cada línea la entiendes tú. Si mañana falla, nadie va a llamar a la IA: te van a llamar a ti.
