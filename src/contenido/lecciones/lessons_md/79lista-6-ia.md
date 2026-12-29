---
id: l-app-ia
grupo: lista
min: 50
titulo: IA dentro de una API
resumen: Salidas estructuradas, function calling y streaming en C#, con un modelo de prueba que no cuesta nada.
practica:
objetivos:
- Convertir texto en un objeto y comprobarlo.
- Dar al modelo funciones pequeñas y seguras.
- Enviar la respuesta por partes.
clave:
- La estructura garantiza la forma, no la verdad.
- El modelo pide una función; tu código decide si la ejecuta.
- La identidad y los permisos salen de la sesión, nunca del modelo.
---
Trata la respuesta de un modelo como cualquier dato que llega de fuera.

## El recorrido completo
~~~text
Persona → tu API → modelo: "necesito buscar_viajes"
                     ↓
          tu código consulta la base
                     ↓
          modelo redacta con esos datos
                     ↓
Persona ← trozos de texto por SSE
~~~

## Lista antes de publicar
- La clave está en el servidor, fuera del código.
- Hay límite de texto, de tokens y de peticiones por usuario.
- Hay un tiempo máximo y se cancela si la persona se va.
- Las funciones que cambian datos piden confirmación.
- Guardas un grupo de preguntas de prueba para comparar versiones.
- No envías datos personales que el modelo no necesita.

## Pregunta de entrevista
**¿Cómo te proteges de la prompt injection?**

Asumo que puede ocurrir. Doy funciones pequeñas, con permisos del usuario y no del sistema. Compruebo cada parámetro, pido confirmación en lo delicado y nunca dejo que el modelo decida quién es la persona. Unas buenas instrucciones ayudan, pero no son una barrera.

## Para repasar
- [LLM, prompts, RAG y evaluación](#/leccion/l-ruta-094)
- [Usar la API con JSON fiable](#/leccion/l-ia-api)
- [RAG, seguridad y evaluación](#/leccion/l-sen-ia)
- [Dar herramientas a un modelo](#/leccion/l-ag-llm-herramientas)
