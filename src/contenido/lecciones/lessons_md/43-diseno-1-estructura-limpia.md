---
id: l-diseno-estructura
grupo: diseno
min: 15
titulo: Estructura limpia: ordenar un proyecto sin archivos regados
resumen: Dónde va cada archivo, cómo partir el código en carpetas por capas o por funcionalidad, cómo poner nombres y cuándo dividir un archivo, con plantillas para Python, Java y web.
practica: dc-1, dc-2, dc-3
objetivos:
- Crear la estructura de carpetas de un proyecto nuevo sin dudar.
- Saber dónde va cada archivo: código, pruebas, configuración, documentación y datos.
- Elegir entre ordenar por capas o por funcionalidad.
- Reconocer las señales de un proyecto desordenado y arreglarlas.
clave:
- La raíz del proyecto solo tiene lo que explica y arranca el proyecto; el código va en src/.
- Cada archivo tiene una sola responsabilidad: si para describirlo necesitas "y", pártelo.
- Las pruebas van en tests/, imitando la estructura de src/.
- Git guarda el historial: nunca crees copias como final.py, final2.py o viejo.py.
- Ordena por funcionalidad cuando el proyecto crece: todo lo de "usuarios" junto.
---
## El problema: el proyecto "cajón de sastre"
Casi todo el mundo empieza igual: un archivo, luego otro al lado, luego una copia "por si acaso"... y a los dos meses la carpeta parece esto:

~~~
mi-proyecto/
├── main.py
├── main_final.py          ← ¿cuál es el bueno?
├── main_final_DE_VERDAD.py
├── funciones.py           ← 900 líneas de todo un poco
├── cosas.py               ← ¿qué cosas?
├── prueba.py
├── prueba2.py
├── datos.csv
├── datos_viejos.csv
├── clave_api.txt          ← ¡un secreto suelto!
└── notas.txt
~~~

Nadie sabe qué archivo se usa, dónde está cada cosa, ni qué se puede borrar. Y peor: el secreto acabará subido a GitHub.

## La solución: cada cosa en su sitio
Un proyecto limpio separa **cinco tipos de cosas**, siempre las mismas:

~~~
mi-proyecto/
├── README.md         ← qué es y cómo se arranca (lo primero que se lee)
├── .gitignore        ← lo que NO se sube (.env, datos, cachés)
├── .env.example      ← plantilla de configuración, sin secretos reales
├── requirements.txt  ← dependencias (package.json en Node, pom.xml en Java)
├── src/              ← 1. EL CÓDIGO de la aplicación
├── tests/            ← 2. LAS PRUEBAS
├── docs/             ← 3. LA DOCUMENTACIÓN larga
├── config/           ← 4. LA CONFIGURACIÓN (si hay mucha)
└── data/             ← 5. LOS DATOS (normalmente fuera de git)
~~~

| Tipo de archivo | Dónde va | Ejemplos |
| --- | --- | --- |
| Código de la app | `src/` | `usuarios.py`, `api.js`, `Pedido.java` |
| Pruebas | `tests/` | `test_usuarios.py`, `api.test.js` |
| Documentación | `docs/` (y `README.md` en la raíz) | `arquitectura.md`, `decisiones.md` |
| Configuración | raíz o `config/` | `.env.example`, `config.yaml`, `settings.toml` |
| Datos y salidas | `data/`, `out/` (en `.gitignore`) | `ventas.csv`, `informe.pdf` |
| Scripts de ayuda | `scripts/` | `copia-datos.js`, `migrar.py` |

**Regla de la raíz:** si alguien abre tu proyecto, en la raíz solo debe ver lo que explica (README), configura y arranca el proyecto. Todo lo demás, dentro de una carpeta.

## Dentro de src/: dos formas de ordenar
### 1. Por capas (por tipo técnico)
Agrupas por **lo que hace técnicamente** cada archivo. Es lo natural al empezar:

~~~
src/
├── rutas/          ← reciben las peticiones (la "puerta")
│   ├── usuarios.py
│   └── pedidos.py
├── servicios/      ← las reglas de negocio (la "lógica")
│   ├── usuarios.py
│   └── pedidos.py
└── datos/          ← leen y escriben en la base de datos
    ├── usuarios.py
    └── pedidos.py
~~~

El flujo siempre baja: `rutas → servicios → datos`. Nunca al revés.

### 2. Por funcionalidad (por tema)
Agrupas por **de qué trata** cada archivo. Escala mucho mejor cuando el proyecto crece:

~~~
src/
├── usuarios/          ← TODO lo de usuarios, junto
│   ├── rutas.py
│   ├── servicio.py
│   └── datos.py
├── pedidos/           ← TODO lo de pedidos, junto
│   ├── rutas.py
│   ├── servicio.py
│   └── datos.py
└── comun/             ← lo compartido de verdad (fechas, errores, log)
    └── errores.py
~~~

| | Por capas | Por funcionalidad |
| --- | --- | --- |
| Cuándo | Proyectos pequeños, menos de ~15 archivos | Proyectos que crecen, varios temas |
| Ventaja | Fácil de entender al principio | Para cambiar "pedidos" tocas una sola carpeta |
| Problema | Un cambio toca tres carpetas | Hay que decidir qué es "común" |

**Consejo:** empieza por capas; cuando una carpeta tenga más de 8-10 archivos, pasa a funcionalidad.

## Plantillas listas para copiar
### Python
~~~
proyecto/
├── README.md
├── requirements.txt
├── .gitignore
├── src/
│   └── tienda/
│       ├── __init__.py
│       ├── main.py          ← punto de entrada: solo arranca
│       ├── modelos.py       ← clases de datos (Producto, Pedido)
│       ├── servicios.py     ← las reglas
│       └── almacen.py       ← leer y guardar
└── tests/
    ├── test_modelos.py
    └── test_servicios.py
~~~

### Java (Maven)
~~~
proyecto/
├── pom.xml
└── src/
    ├── main/java/com/tienda/
    │   ├── App.java
    │   ├── modelo/Producto.java
    │   ├── servicio/PedidoService.java
    │   └── repositorio/PedidoRepository.java
    └── test/java/com/tienda/
        └── servicio/PedidoServiceTest.java
~~~

### Web (Node)
~~~
proyecto/
├── package.json
├── src/
│   ├── servidor/     ← el backend
│   └── ...
├── public/           ← lo que ve el navegador (html, css, js)
└── tests/
~~~

Forja sigue esta idea: `src/servidor/`, `src/contenido/`, `src/ejecutores/`, `public/`, `pruebas/`, `scripts/` y `app/`.

## Nombres que se explican solos
- **Archivos y carpetas**: en minúsculas, describen lo que contienen: `facturas.py`, no `cosas.py` ni `utils2.py`.
- **Python** usa `snake_case` (`calcular_total.py`); **Java** usa `PascalCase` para clases (`CalcularTotal.java`); **web** suele usar `kebab-case` (`menu-principal.js`).
- **Nunca versiones en el nombre**: `final.py`, `final2.py`, `viejo.py`, `copia.py`, `backup.py`. Para eso está **git**: haces un commit y la versión anterior queda guardada para siempre.
- Las pruebas se llaman como lo que prueban: `facturas.py` → `test_facturas.py`.

## Cuándo partir un archivo
Un archivo está pidiendo que lo partas cuando:

- pasa de **300-400 líneas**;
- para describir lo que hace necesitas la palabra **"y"** ("lee el CSV **y** calcula **y** envía correos");
- tiene funciones que **no se usan entre sí**;
- dos personas lo tocan a la vez para cosas distintas.

Pártelo por **responsabilidad**: una pieza lee, otra calcula, otra presenta.

~~~
ANTES: informe.py (todo junto)          DESPUÉS: tres piezas con un trabajo cada una
┌──────────────────────────┐            ┌──────────┐   ┌───────────┐   ┌────────────┐
│ abre el archivo          │            │ lector.py│──▶│calculos.py│──▶│ formato.py │
│ parte cada línea         │    ──▶     │ (leer)   │   │ (calcular)│   │ (mostrar)  │
│ suma, filtra, promedia   │            └──────────┘   └───────────┘   └────────────┘
│ imprime con colores      │
└──────────────────────────┘
~~~

## Tips para no volver al desorden
- **Crea la estructura el primer día**, aunque solo tengas un archivo. Cuesta un minuto.
- **`.gitignore` desde el primer commit**: `.env`, `__pycache__/`, `node_modules/`, `data/`, `*.log`.
- **Un `README.md` corto**: qué es, cómo instalarlo, cómo arrancarlo, cómo probarlo.
- **Borra sin miedo** lo que no se usa: si estaba en git, se puede recuperar.
- **Cada viernes, 5 minutos de orden**: ¿hay algo suelto en la raíz? ¿algún archivo enorme?

## Así sí y así no
- **Sí** `src/`, `tests/`, `docs/` y un README en la raíz.
- **Sí** nombres que dicen lo que hay dentro.
- **Sí** un archivo, una responsabilidad.
- **No** copias con `final`, `v2`, `viejo` o `backup` en el nombre: usa git.
- **No** secretos en archivos sueltos: van en `.env`, que está en `.gitignore`.
- **No** carpetas `utils/` o `helpers/` gigantes: si algo es de "pedidos", va con pedidos.
