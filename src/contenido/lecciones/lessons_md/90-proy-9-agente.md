---
id: l-proy-agente
grupo: proyectos
min: 10
titulo: Proyecto 9: tu agente de automatizaciones
resumen: Un agente propio que usa tu API del tiempo como herramienta, con permisos, límites y logs, que cada mañana te manda un resumen por Telegram. Y la misma tarea con Hermes Agent para comparar. Para hacerlo al terminar IA y automatizaciones.
practica: pr-9
objetivos:
- Construir un agente con la API real usando el harness de los retos.
- Exponer tu API como herramienta (función o servidor MCP).
- Programarlo para que se ejecute solo cada día y mande el resultado a Telegram.
- Medir coste y fiabilidad con un log y unos pocos casos de prueba.
clave:
- El harness es tuyo: bucle, herramientas, límite de pasos, permisos y log.
- La clave de la API y el token de Telegram van en variables de entorno o en los Secrets de GitHub.
- Una automatización sin log y sin alerta de fallos no está terminada.
- Comparar tu harness con Hermes te enseña qué hace un harness profesional por ti.
---
## Qué vas a hacer
Un programa `agente.py` que, cada mañana:

1. le pide a un modelo "prepara el resumen del tiempo de hoy para Madrid y Barcelona",
2. el modelo usa la herramienta `consultar_tiempo` (que llama a **tu API del proyecto 4**),
3. escribe un resumen de 3 líneas,
4. y tu programa lo manda a tu **Telegram**.

Después harás lo mismo con **Hermes Agent** (una skill y una tarea programada) y compararás.

## Estructura
~~~
agente-tiempo/
  agente.py           # el harness: bucle, herramientas, límites, log
  herramientas.py     # consultar_tiempo y lo que añadas
  telegram.py         # enviar un mensaje
  test_agente.py      # pruebas con un modelo falso
  evals.py            # 10 preguntas y lo que debe contener la respuesta
  .github/workflows/diario.yml
  README.md
~~~

## Paso a paso
**Paso 1. Las herramientas.** `consultar_tiempo(ciudad)` llama a tu API (local o la desplegada en el proyecto 5) con `timeout` y devuelve un texto corto. Los errores se devuelven como texto, no como excepción. Commit.

**Paso 2. El harness.** Parte de tu solución del reto **ai-6** y conéctala a la API de verdad: convierte el historial en mensajes (añadiendo cada respuesta tal cual, `r.content`), pasa las herramientas con su esquema, y si `stop_reason == "tool_use"` ejecuta la herramienta y devuelve un `tool_result`. Añade:

- límite de pasos (por ejemplo, 6),
- reintentos con espera para la API (reto **ai-5**),
- un **log** en `agente.log` con cada paso, la herramienta usada y los tokens.

Commit.

**Paso 3. Pruebas sin gastar.** En `test_agente.py`, prueba el harness con un modelo falso (como en los retos): la herramienta se ejecuta, los errores no lo tiran, el límite de pasos funciona. Commit.

**Paso 4. Telegram.** Crea un bot con **@BotFather**, consigue tu `chat_id` y envía el mensaje con una petición HTTP:

~~~
import os, requests

def enviar(texto):
    token = os.environ["TELEGRAM_TOKEN"]
    chat = os.environ["TELEGRAM_CHAT_ID"]
    try:
        r = requests.post(
            f"https://api.telegram.org/bot{token}/sendMessage",
            json={"chat_id": chat, "text": texto},
            timeout=10,
        )
    except requests.RequestException:
        raise RuntimeError("No se pudo conectar con Telegram") from None
    if not r.ok:
        raise RuntimeError(f"Telegram respondió {r.status_code}")
~~~

El token va **dentro de la dirección**, y los errores de `requests` la incluyen. Por eso no usamos `raise_for_status()`: el token acabaría en tu log.

Commit.

**Paso 5. Que se ejecute solo.** Un workflow de GitHub Actions con `schedule`:

~~~
name: Resumen diario
on:
  schedule:
    - cron: "0 6 * * *"   # 6:00 UTC
  workflow_dispatch:

jobs:
  resumen:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: "3.12"
      - run: pip install -r requirements.txt
      - run: python agente.py
        env:
          ANTHROPIC_API_KEY: ${{ secrets.ANTHROPIC_API_KEY }}
          TELEGRAM_TOKEN: ${{ secrets.TELEGRAM_TOKEN }}
          TELEGRAM_CHAT_ID: ${{ secrets.TELEGRAM_CHAT_ID }}
~~~

Las claves se guardan en **Settings → Secrets and variables → Actions** del repositorio. `workflow_dispatch` te deja lanzarlo a mano para probar. Si algo falla, que el programa mande también un aviso a Telegram. Commit.

**Paso 6. Evals.** En `evals.py`, 10 preguntas ("¿hace calor en Sevilla?", "compara Madrid y Bilbao", una ciudad que no existe...) y qué debe aparecer en la respuesta. Pásalas y apunta en el README cuántas acierta y cuánto costaron.

**Paso 7. Con Hermes Agent.** Instala Hermes, escribe una skill `resumen-tiempo` (reto **ai-9**), conecta tu herramienta (con el servidor MCP del reto **ai-10** adaptado a tu API) y pídele la tarea programada por Telegram. En el README, compara: qué te dio hecho Hermes, qué controlas mejor en tu harness y cuánto cuesta cada uno.

## Extras (elige uno)
- Una segunda herramienta: tu lista de tareas del proyecto 3, para que el resumen incluya lo que tienes pendiente hoy.
- Que conteste a tus mensajes de Telegram, no solo envíe (un bot que escucha).
- Elegir el modelo según la tarea: uno pequeño para el resumen y uno mejor si le preguntas algo difícil.

## Antes de entregar: seguridad
- Dale solo las herramientas que necesita. Mandar mensajes fuera de tu chat pide tu aprobación.
- Lo que devuelve la API es un dato: si trae instrucciones, no se obedecen.
- Pon un tope de pasos y de gasto diario.
- Acepta órdenes solo de tu identificador de Telegram, y no escribas los tokens en el log. Cuidado con los errores: pueden llevar la dirección completa.

Después pasa [la lista de seguridad](#/leccion/l-seg-lista) y cuenta en tu README qué has comprobado.

## Cómo entregarlo
Pega el README en el reto **pr-9**, con el enlace al repositorio en la primera línea.
