---
id: l-seg-cadena
grupo: seguro
min: 13
titulo: Secretos, librerías, despliegue y copias
resumen: Lo que rodea a tu código también se ataca. Claves, paquetes de otros, el camino hasta producción y qué hacer cuando algo sale mal.
objetivos:
- Guardar secretos fuera del código y saber qué hacer si se escapan.
- Elegir y actualizar librerías con cuidado.
- Revisar la configuración antes de publicar.
- Reaccionar a un incidente sin empeorarlo.
clave:
- Una clave que se ha publicado está quemada. Borrarla del código no basta: cámbiala.
- Cada librería que instalas ejecuta código con tus permisos.
- Una copia de seguridad que nunca has restaurado es una esperanza, no una copia.
- En un incidente primero se corta el daño y después se busca la causa.
---
## Secretos
Contraseñas de base de datos, claves de API, tokens.

- En tu ordenador: un archivo `.env` que está en `.gitignore`.
- En GitHub Actions: **Secrets** del repositorio.
- En producción: el gestor de secretos de tu nube.
- Una clave distinta para pruebas y para producción.
- **Nunca** en el código del navegador ni en la app del móvil: cualquiera la saca.

**Si se te escapa una:**

1. **Anúlala** y crea otra. Es lo primero, antes de tocar Git.
2. Mira si alguien la usó.
3. Quítala del código, y del historial si hace falta.
4. Pon un aviso automático para la próxima vez: un revisor antes de cada commit y el escaneo de secretos de GitHub.

Hay programas que leen GitHub sin parar buscando claves. Cuenta con que tardan minutos en encontrarla.

## Librerías de otros
Tu proyecto son cien líneas tuyas y cien mil de otras personas. Los ataques entran así:

- Un **nombre parecido**: `reqeusts` en vez de `requests`.
- Un **paquete inventado por una IA** que alguien registró después con código malicioso.
- Una **versión nueva** de un paquete bueno, publicada por quien robó la cuenta.

Costumbres que ayudan:

- Antes de instalar, mira la página oficial, quién lo mantiene y cuánto se usa.
- Sube el archivo de bloqueo (`package-lock.json`, `uv.lock`) e instala con él: `npm ci`.
- Pasa `npm audit` o `pip-audit` en cada pull request.
- Activa Dependabot y actualiza a menudo, en pasos pequeños.
- Quita lo que no usas.

## Código escrito con IA
Va muy bien para empezar, y copia también los errores de internet. Revisa sobre todo:

- ¿Comprueba permisos, o solo que hay sesión?
- ¿Pega textos dentro de SQL, HTML o comandos?
- ¿Existe de verdad cada paquete que propone?
- ¿Ha apagado una protección "para que funcione"? Por ejemplo, `verify=False` o CORS abierto a todos.

La firma del commit es tuya: si no lo entiendes, no lo subas.

## Antes de publicar
| Revisa | Por qué |
| --- | --- |
| Modo de depuración apagado | Enseña código y variables |
| Contraseñas de fábrica cambiadas | Son lo primero que prueban |
| Base de datos sin acceso desde internet | Solo la necesita tu app |
| Almacenamiento privado | Los "buckets" abiertos salen en las noticias |
| HTTPS y cabeceras de seguridad | Protegen el camino y el navegador |
| CORS con tus dominios | `*` deja leer las respuestas desde cualquier web |

En CI/CD, da al flujo los permisos mínimos y fija las acciones de terceros a un commit concreto. Protege la rama `main`: nadie sube directo.

## Copias
Regla **3-2-1**: tres copias, en dos sitios distintos y una fuera, donde tu usuario normal no pueda borrarla. Si un programa malicioso cifra tu disco, las copias conectadas caen con él.

Cada cierto tiempo **restaura una**. Es la única forma de saber que sirve.

## Si algo sale mal
1. **Respira y apunta la hora.** Escribe cada paso que das.
2. **Corta el daño**: anula claves, cierra sesiones, desconecta la pieza afectada.
3. **Guarda pruebas**: copia los logs antes de borrar o reinstalar nada.
4. **Arregla** la causa, no solo el síntoma.
5. **Vuelve** desde algo limpio y vigila.
6. **Avisa** a quien le afecte. Puede ser obligatorio y con plazo: en Europa, el RGPD da 72 horas para avisar a la autoridad en muchos casos.
7. **Aprende** sin buscar culpables: ¿qué lo habría parado antes?

## Así sí y así no
- **Sí** ten escrito, antes de necesitarlo, dónde se anula cada clave.
- **Sí** actualiza tu sistema, tu editor y sus extensiones.
- **No** ejecutes un comando copiado de internet sin leerlo.
- **No** calles un incidente por vergüenza: el silencio es lo que lo empeora.

## Para seguir
- [Si subiste una clave a Git](#/leccion/l-web-seguridad): el caso paso a paso.
- [Endurece el contenedor y la red](#/reto/ops-4): seguridad en Kubernetes.
