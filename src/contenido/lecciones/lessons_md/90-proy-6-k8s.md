---
id: l-proy-k8s
grupo: proyectos
min: 8
titulo: Proyecto 6: tu API en Kubernetes
resumen: Ejecutar la API del tiempo en un clúster de Kubernetes en tu PC, con varias réplicas, configuración, probes y una actualización sin cortes. Para hacerlo al terminar Kubernetes.
practica: pr-6
objetivos:
- Cargar tu propia imagen en un clúster de kind.
- Escribir Deployment, Service y ConfigMap para tu app.
- Usar /salud en las probes.
- Hacer una actualización y deshacerla.
clave:
- kind load docker-image mete tu imagen local en el clúster.
- Los manifiestos van en la carpeta k8s/ del repositorio.
- Las probes apuntan a /salud: la ruta que hiciste en el proyecto 4.
- Sube la versión de la imagen (1.0 a 1.1) para ver el rolling update.
---
## Qué vas a hacer
Que la API del tiempo corra en Kubernetes con **3 réplicas**, y verla en tu navegador. Todo en tu PC y gratis, con **kind**.

## Estructura (en el mismo repositorio)
~~~
tiempo-api/
  app.py
  Dockerfile
  k8s/
    configmap.yaml
    deployment.yaml
    service.yaml
  README.md
~~~

## Paso a paso
1. Crea el clúster y mete tu imagen:

~~~
kind create cluster --name tiempo
docker build -t tiempo:1.0 .
kind load docker-image tiempo:1.0 --name tiempo
~~~

2. `k8s/deployment.yaml`: 3 réplicas, imagen `tiempo:1.0`, puerto 8080, **readinessProbe** y **livenessProbe** en `/salud`, **requests** y **limits**. Commit.
3. `k8s/service.yaml`: un Service `tiempo` del puerto 80 al 8080. Commit.
4. `k8s/configmap.yaml`: por ejemplo `CIUDAD_POR_DEFECTO: Madrid`, y léela en la app con `os.environ.get`. Commit.
5. Arráncalo y pruébalo:

~~~
kubectl apply -f k8s/
kubectl get pods
kubectl port-forward service/tiempo 8080:80
~~~

6. Cambia algo pequeño en la app, construye `tiempo:1.1`, cárgala con kind, cambia la imagen en el Deployment, `kubectl apply -f k8s/` y mira el rolling update con `kubectl rollout status`. Prueba `kubectl rollout undo`.
7. README: cómo arrancarlo en kind, una captura de `kubectl get pods` y qué pasó al borrar un pod a mano.

Al terminar: `kind delete cluster --name tiempo`.

## Extras (elige uno)
- Un **Ingress** con el host `tiempo.local` (necesitas instalar ingress-nginx en kind).
- Un **HorizontalPodAutoscaler** de 2 a 5 réplicas.
- Un namespace `tiempo` para todo el proyecto.

## Antes de entregar: seguridad
- El contenedor se ejecuta sin root: `runAsNonRoot: true`, `runAsUser: 1000` (el mismo número que en tu Dockerfile) y `allowPrivilegeEscalation: false`. Si el pod se queda en `CreateContainerConfigError`, falta ese número: Kubernetes no sabe comprobar un usuario por su nombre.
- Pon límites de memoria y CPU para que una réplica no se coma el clúster.
- Un Secret va en base64, y eso **no** es cifrado: no lo subas a Git.
- Usa una versión concreta de la imagen, no `latest`.

Después pasa [la lista de seguridad](#/leccion/l-seg-lista) y cuenta en tu README qué has comprobado.

## Cómo entregarlo
Pega el README en el reto **pr-6**, con el enlace al repositorio en la primera línea.
