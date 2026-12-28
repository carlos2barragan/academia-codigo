---
id: l-app-cache
grupo: lista
min: 40
titulo: Caché: HTTP y Redis
resumen: Guarda copias en el navegador y en Redis, decide cuánto duran y bórralas cuando el dato cambia.
practica:
objetivos:
- Usar Cache-Control y ETag.
- Guardar una copia en Redis con caducidad.
- Decidir qué no debe ir a la caché.
clave:
- no-cache guarda pero pregunta; no-store no guarda.
- Toda copia necesita una caducidad y alguien que la borre.
- Lo personal nunca va a una caché compartida.
---
Una caché cambia frescura por velocidad. Antes de usarla, pregúntate cuánto tiempo puede estar viejo ese dato.

## Dónde puede haber una copia
~~~text
Navegador  →  CDN o proxy  →  Tu API  →  Redis  →  PostgreSQL
 privada       compartida               compartida    la verdad
~~~

## Qué guardar
| Dato de BusTicket | ¿Caché? | Motivo |
|---|---|---|
| Lista de rutas | Sí, 10 minutos | Cambia poco y se lee mucho |
| Tiquetes de una persona | No en cachés compartidas | Es información personal |
| Puestos libres al comprar | No | Decide la base de datos |

## Pregunta de entrevista
**¿Cómo evitas que la caché enseñe datos viejos?**

Pongo una caducidad y, además, borro la copia después de guardar el cambio. Aun así puede quedar un instante de datos viejos, por eso no uso la caché para decidir una compra. Si muchas peticiones fallan a la vez, dejo que solo una recalcule.

## Para repasar
- [Caché en memoria](#/leccion/l-ruta-064)
- [Aguantar más y no caerse](#/leccion/l-arq-escalar)
