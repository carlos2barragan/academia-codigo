---
id: l-seo-indice
grupo: web
min: 5
titulo: SEO técnico cuando tu página no aparece
resumen: Distingue rastreo, indexación y posición con la inspección de URL de Google Search Console.
practica:
objetivos:
- Diagnosticar una página ausente antes de editar su contenido.
clave:
- Una URL descubierta puede no estar indexada.
- Un sitemap ayuda a descubrir páginas sin garantizar su inclusión.
- Una página puede responder correctamente y aun así pedir que no se indexe.
---
Publicaste un menú en /carta y todavía no lo encuentras. Antes de cambiar las palabras del título, averigua en qué paso se detuvo.

## Sigue la URL
1. **Descubrimiento.** Comprueba que un enlace normal desde la portada lleva a la carta. Un sitemap también puede indicar dónde está.
2. **Rastreo.** Abre la dirección pública. Revisa si requiere iniciar sesión, devuelve 404 o bloquea al rastreador en robots.txt.
3. **Indexación.** Si administras la propiedad, inspecciona la URL en Search Console. Compara la versión indexada con la prueba en directo. Revisa si hay una directiva noindex o si Google eligió otra URL canónica.
4. **Posición.** Si la página ya está indexada, mira para qué consultas aparece y si responde a ellas.

## Caso de diagnóstico
La carta abre correctamente y devuelve 200. En la cabecera del HTML aparece esto.
~~~
<meta name="robots" content="noindex">
~~~
**¿Qué ocurre?** La directiva pide excluir la página del índice. Si la carta debe ser pública, corrige la directiva, vuelve a probar la URL y solicita indexación. El cambio puede tardar y no garantiza una posición. Para una página privada usa controles de acceso.
