---
id: l-seg-permisos
grupo: seguro
min: 13
titulo: Permisos y datos: que cada quien vea solo lo suyo
resumen: Cómo comprobar permisos en cada petición, guardar menos datos personales y registrar lo que pasa sin escribir secretos.
practica: sg-8, sg-9
objetivos:
- Comprobar quién es, qué puede hacer y sobre qué.
- Diseñar permisos que niegan por defecto.
- Reducir los datos que guardas.
- Escribir logs útiles sin datos sensibles.
clave:
- Saber quién eres no dice qué puedes hacer. Son dos comprobaciones distintas.
- Lo que no está permitido a propósito está prohibido.
- El dato que no guardas no te lo pueden robar.
- Registra quién hizo qué y cuándo, nunca contraseñas ni códigos.
---
## Tres preguntas en cada petición
1. **¿Quién eres?** Autenticación. Si no lo sé: **401**.
2. **¿Puedes hacer esto?** Tu rol. Si no: **403**.
3. **¿Puedes hacerlo con ESTO?** ¿Es tuyo ese pedido? Aquí falla casi todo el mundo.

~~~
# Mal: cualquiera con cuenta cambia el número y ve la factura de otro
SELECT * FROM facturas WHERE id = ?

# Bien: el dueño va en la consulta
SELECT * FROM facturas WHERE id = ? AND cliente_id = ?
~~~

Si no es suyo, contesta **404**: así tampoco confirmas que existe.

Ocultar el botón no es un permiso. Quien ataca no usa tu botón: llama a tu API.

## Negar por defecto
~~~
def puede(usuario, accion):
    if usuario["rol"] == "editor" and accion in {"leer", "escribir"}:
        return True
    return False          # todo lo demás
~~~

Si mañana aparece la acción "exportar", nadie la tendrá hasta que alguien lo decida. Al revés, la tendría todo el mundo sin que lo notes.

Pon las reglas en **un solo sitio**. Repartidas en veinte funciones, una se olvida.

## Varias empresas en la misma aplicación
Si tu app la usan varias empresas, esa frontera va **antes** que cualquier rol. Quien administra la empresa A no pinta nada en la B.

Escribe una prueba para ello: crea dos empresas y comprueba que una **no** puede leer, cambiar ni borrar lo de la otra. Es la prueba que más disgustos ahorra.

## Mínimo privilegio también para los programas
- Tu app usa un usuario de base de datos que no puede borrar tablas.
- Un informe usa un usuario de **solo lectura**.
- La clave de un servicio sirve solo para lo que ese servicio hace, y caduca.
- El contenedor no se ejecuta como administrador.

Si alguien entra por una pieza, solo consigue los permisos de esa pieza.

## Guardar menos
Antes de crear una columna, pregunta **para qué**:

- ¿Necesitas la fecha de nacimiento, o solo saber si es mayor de edad?
- ¿Cuánto tiempo hace falta? Pon fecha de borrado.
- ¿Sale en una copia de seguridad, en una hoja de cálculo o en el entorno de pruebas?

No uses datos reales de clientes para probar: inventa unos. Si guardas datos de personas, la ley de tu país te pide cosas concretas, como el RGPD en Europa o la Ley 1581 en Colombia. Consúltalo antes de lanzar.

## Cifrar
- **En camino**: HTTPS siempre, también entre tus servicios si cruzan redes.
- **Guardado**: activa el cifrado del disco y de la base de datos. En la nube suele ser una casilla.
- Cifrado no es huella: lo cifrado **se puede** recuperar con la clave. Por eso la clave se guarda en otro sitio.

## Logs que ayudan y no delatan
| Escribe | No escribas |
| --- | --- |
| Quién, qué, cuándo y desde dónde | Contraseñas y códigos |
| Entradas fallidas y cambios de permisos | Tokens, cookies y claves de API |
| Un número de petición para seguirla | Tarjetas y documentos de identidad |

Tapa los campos sensibles **antes** de escribir. Una lista de nombres prohibidos siempre se queda corta: mejor elige qué campos escribes. Los logs los lee mucha gente y se copian a otros servicios.

A la persona dale un mensaje corto con un número: "Algo ha fallado. Referencia 8F2A". El detalle se queda en el log.

## Así sí y así no
- **Sí** prueba cada ruta con otra cuenta y sin cuenta.
- **Sí** avisa cuando pase algo raro: cien entradas fallidas en un minuto.
- **No** te fíes de un `rol` que llega del navegador.
- **No** confíes en que un identificador largo sea un permiso.

## Para seguir
- ["Vi lo que cena mi vecino": permisos](#/reto/antojo-7): el fallo más común, en una app de pedidos.
- [Permisos y redes en la nube](#/leccion/l-cloud-iam-redes): lo mismo con servidores.
