---
id: l-software-desarrollo
grupo: oficio
min: 5
titulo: Herramientas de desarrollo y para qué sirve cada una
resumen: Sigue una tarea con Figma, VS Code, Git, GitHub, DevTools, Postman, DBeaver y Docker.
practica:
objetivos:
- Seleccionar la herramienta que permite comprobar una hipótesis.
clave:
- Git registra versiones y GitHub permite colaborar sobre repositorios.
- Una herramienta de API permite probar el servidor sin depender de la pantalla.
- La pestaña Red muestra si el navegador llegó a enviar la petición.
---
La cafetería necesita un botón de pedidos. No necesitas instalar todas estas aplicaciones para empezar. Para un primer prototipo basta un editor y un navegador.

## Del dibujo a la primera prueba
- **Figma** sirve para dibujar las pantallas y probar el recorrido antes de programar.
- **Visual Studio Code** permite editar HTML, CSS y JavaScript. El navegador interpreta esos archivos.
- **DevTools** permite inspeccionar estilos, leer errores en Consola y ver solicitudes en Red.
- **Git** registra los cambios en el equipo. **GitHub** aloja repositorios y permite revisar propuestas con otras personas.

## Cuando incorporas un servidor
- **Postman** permite enviar una petición HTTP y examinar la respuesta sin usar el botón.
- **DBeaver** permite consultar una base de datos de prueba. PostgreSQL es el motor que guarda los datos.
- **Docker** permite preparar entornos reproducibles con contenedores, por ejemplo una base de datos local para el equipo.

## Resuelve el fallo
Pulsas «Pedir» y no pasa nada. ¿Empiezas por la base de datos?

**Respuesta.** Primero revisa Consola y Red. Si no sale ninguna petición, comprueba el evento del botón. Si sale una y responde 400, compara el cuerpo enviado con el contrato de la API.
