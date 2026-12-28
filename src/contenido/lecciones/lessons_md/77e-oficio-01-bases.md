---
id: l-software-bases
grupo: oficio
min: 5
titulo: Software desde cero y tipos de aplicaciones
resumen: Diferencia sistema operativo, aplicación, navegador, servidor y base de datos.
practica:
objetivos:
- Explicar las piezas de una aplicación cotidiana.
clave:
- El sistema operativo administra los recursos físicos.
- Una aplicación puede repartir su trabajo entre varios equipos.
- El servidor debe comprobar que el horario siga disponible al confirmar la reserva.
---
Tocas «Reservar» en una peluquería y recibes una confirmación. ¿Qué programas hicieron posible esa acción?

## Sigue la reserva
1. Android, iOS o Windows administra la pantalla, la memoria y la conexión. Es el sistema operativo.
2. Una app instalada o una web abierta en Firefox muestra los horarios. Esa parte visible es el cliente.
3. El servidor recibe la solicitud mediante una API y comprueba la disponibilidad.
4. Una base de datos como PostgreSQL guarda la reserva. La aplicación muestra la respuesta del servidor.

## Elige el formato
- **Web.** Un enlace permite reservar sin instalar otra aplicación.
- **Móvil.** Una app puede ser útil para clientes frecuentes que necesitan notificaciones y funciones del dispositivo.
- **Escritorio.** Un programa instalado puede servir a recepción para trabajar con una impresora local y operar sin conexión si se diseñó para ello.

## Practica
Dos personas ven libre el mismo horario. ¿Basta con esconder el botón después del primer clic?

**Respuesta.** Cada persona tiene su propia pantalla. La aplicación debe impedir reservas duplicadas en el sistema compartido, por ejemplo con una restricción única para ese profesional y horario.
