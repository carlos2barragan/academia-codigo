---
id: l-sen-seguridad-ops
grupo: opsec
min: 14
titulo: Seguridad y operación: inyección SQL, Kubernetes, SLOs y postmortems
resumen: Consultas parametrizadas, autoescalado, endurecimiento de contenedores, alertas por presupuesto de error y aprendizaje tras un incidente.
practica: ops-1, ops-2, ops-3, ops-4, ops-5
clave:
- Nunca construyas SQL concatenando texto del usuario: usa parámetros.
- HPA escala según la carga; un PodDisruptionBudget protege la disponibilidad durante mantenimientos.
- Alerta por síntomas que sienten los usuarios (errores, latencia), no por causas internas.
- Contenedor sin root, sistema de archivos de solo lectura y red cerrada por defecto.
- Un postmortem sin culpables busca fallos de sistema, no de personas.
---
## Inyección SQL
El fallo más clásico y destructivo. Ocurre cuando mezclas texto del usuario dentro de una consulta:

~~~
# VULNERABLE
db.execute("SELECT * FROM usuarios WHERE nombre = '" + nombre + "'")
~~~

Si el usuario escribe `' OR '1'='1`, la consulta devuelve **todos** los usuarios. Con `'; DROP TABLE usuarios; --` podría borrar datos.

La defensa es la **consulta parametrizada**: la consulta y los datos viajan por separado y los datos nunca se interpretan como SQL.

~~~
db.execute("SELECT * FROM usuarios WHERE nombre = ?", (nombre,))
~~~

Para una lista de longitud variable (`id IN (...)`), genera solo los **marcadores** `?` (no los valores) y pasa los valores aparte:

~~~
marcadores = ",".join("?" * len(ids))
db.execute(f"SELECT * FROM usuarios WHERE id IN ({marcadores})", ids)
~~~

Si la lista está vacía, `IN ()` es un error: devuelve una lista vacía antes de consultar. Los ORM te protegen por defecto, pero **no** si usas SQL crudo con texto concatenado. Y aplica mínimo privilegio: la cuenta de la app no debería poder hacer `DROP`. Referencia: **OWASP Top 10**.

## Kubernetes en serio
### Autoescalado y disponibilidad
- **HorizontalPodAutoscaler (HPA)**: ajusta el número de réplicas según una métrica (por ejemplo CPU al 70%), entre un mínimo y un máximo. Requiere que los pods tengan `requests` de CPU definidos.
- **PodDisruptionBudget (PDB)**: durante mantenimientos voluntarios (drenar un nodo, actualizar) garantiza que queden al menos N pods disponibles (`minAvailable: 2`).

~~~
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
spec:
  scaleTargetRef: { apiVersion: apps/v1, kind: Deployment, name: api }
  minReplicas: 3
  maxReplicas: 10
  metrics:
    - type: Resource
      resource:
        name: cpu
        target: { type: Utilization, averageUtilization: 70 }
~~~

### Endurecer (hardening)
Principio de **mínimo privilegio**: si alguien compromete el contenedor, que no pueda hacer nada más.

~~~
securityContext:
  runAsNonRoot: true
  readOnlyRootFilesystem: true
  allowPrivilegeEscalation: false
  capabilities: { drop: ["ALL"] }
~~~

Y en la red, una **NetworkPolicy** con política de "denegar todo" por defecto, más reglas que abran solo lo necesario (por ejemplo, solo el balanceador puede hablar con `api`, y solo `api` con la base de datos). También: escanear imágenes, no usar `latest`, y gestionar secretos fuera del código.

## Observabilidad: SLI, SLO y alertas
- **SLI**: lo que mides (proporción de peticiones sin error).
- **SLO**: tu objetivo (99,5% en 30 días).
- **Presupuesto de error**: lo que puedes fallar sin incumplir el objetivo (0,5%).

Alerta por **síntomas** que sufren los usuarios (errores 5xx, latencia), no por causas ("CPU al 80%" puede no afectar a nadie). Una alerta en Prometheus:

~~~
groups:
  - name: api
    rules:
      - alert: HighErrorRate
        expr: |
          sum(rate(http_requests_total{status=~"5.."}[5m]))
            / sum(rate(http_requests_total[5m])) > 0.02
        for: 5m
        labels: { severity: page }
        annotations:
          summary: "Más del 2% de errores en 5 minutos"
          runbook: "https://wiki.interna/runbooks/high-error-rate"
~~~

- `for: 5m` evita alertas por picos de segundos.
- Una buena alerta es **accionable**: tiene severidad, resumen y enlace a un **runbook** que dice qué hacer.
- Los avisos de *burn rate* (con qué velocidad consumes el presupuesto) en varias ventanas detectan problemas rápidos y lentos.

## Postmortem sin culpables
Tras un incidente, el objetivo es **aprender**, no castigar. Si alguien pudo romper producción con un comando, el fallo es del sistema que lo permitió.

Estructura:
1. **Resumen** e **impacto** con números (duración, usuarios, dinero).
2. **Cronología** con horas (qué pasó y cuándo).
3. **Causa raíz** y **factores contribuyentes** (varios, no uno solo): sin revisión de migraciones, sin alertas, despliegue un viernes.
4. **Qué salió bien** y qué salió mal en la detección y la respuesta.
5. **Acciones**: cada una con responsable y fecha, separadas en **detectar** (alertas), **mitigar** (rollback, tiempos límite de bloqueo) y **prevenir** (revisión de migraciones, ventanas de despliegue).

Lenguaje: "el proceso no incluía X", no "Pedro se equivocó". Los equipos que se sienten seguros reportan antes y aprenden más.
