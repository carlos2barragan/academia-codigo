---
id: l-k8s-deployments
grupo: kubernetes
min: 14
titulo: Deployments, Services y configuración
resumen: Mantener varias copias de tu app vivas, darles una dirección fija, pasarles configuración y secretos, y decirle a Kubernetes cuándo están sanas.
practica: k8s-3, k8s-4, k8s-5, k8s-6
objetivos:
- Escribir un Deployment con varias réplicas.
- Exponerlo con un Service y verlo en tu navegador.
- Pasar configuración con ConfigMap y contraseñas con Secret.
- Añadir probes de salud y límites de CPU y memoria.
clave:
- Un Deployment vigila que siempre haya N pods iguales; si uno muere, crea otro.
- El selector del Deployment y del Service tiene que coincidir con las labels de los pods.
- Un Service da una dirección fija a un grupo de pods que cambian todo el rato.
- readinessProbe decide si le llega tráfico; livenessProbe decide si se reinicia.
---
## Deployment: copias que se vigilan solas
Un pod suelto, si muere, se queda muerto. Un **Deployment** dice "quiero siempre 3 pods como este" y Kubernetes lo cumple:

~~~
apiVersion: apps/v1
kind: Deployment
metadata:
  name: web
spec:
  replicas: 3
  selector:
    matchLabels:
      app: web
  template:
    metadata:
      labels:
        app: web
    spec:
      containers:
        - name: web
          image: tiempo:1.0
          ports:
            - containerPort: 8080
~~~

- `replicas: 3`: cuántas copias.
- `template`: el molde de cada pod (es un Pod de los de la lección anterior, sin `apiVersion` ni `kind`).
- `selector.matchLabels`: cómo reconoce el Deployment a **sus** pods. Tiene que coincidir con `template.metadata.labels`. Si no coinciden, Kubernetes rechaza el archivo.

Prueba a borrar un pod con `kubectl delete pod <nombre>` y haz `kubectl get pods`: aparece otro nuevo en segundos.

## Service: una dirección fija
Los pods nacen y mueren, y cada uno tiene una IP distinta. Un **Service** da un nombre y una IP fijos a todos los pods con cierta etiqueta, y reparte el tráfico entre ellos:

~~~
apiVersion: v1
kind: Service
metadata:
  name: web
spec:
  selector:
    app: web
  ports:
    - port: 80
      targetPort: 8080
~~~

- `selector`: manda el tráfico a los pods con `app: web`.
- `port`: el puerto del Service. `targetPort`: el puerto del contenedor.
- Dentro del clúster, otros pods llegan a tu app con `http://web` (como `db` en Docker Compose).

Para verlo desde tu PC: `kubectl port-forward service/web 8080:80` y abre `http://localhost:8080`.

| Tipo de Service | Para qué |
| --- | --- |
| `ClusterIP` (el de por defecto) | Solo accesible dentro del clúster |
| `NodePort` | Abre un puerto en cada nodo |
| `LoadBalancer` | En la nube, crea un balanceador con IP pública |

## Varios objetos en un archivo
Puedes poner el Deployment y el Service en el mismo `app.yaml`, separados por una línea con `---`. Así un solo `kubectl apply -f app.yaml` lo crea todo.

## ConfigMap y Secret: configuración fuera de la imagen
Igual que con `-e` en Docker, la configuración no va dentro de la imagen:

~~~
apiVersion: v1
kind: ConfigMap
metadata:
  name: web-config
data:
  MODO: produccion
---
apiVersion: v1
kind: Secret
metadata:
  name: web-secretos
type: Opaque
stringData:
  DB_PASSWORD: secreto
~~~

Y en el contenedor del Deployment:

~~~
          env:
            - name: MODO
              valueFrom:
                configMapKeyRef:
                  name: web-config
                  key: MODO
            - name: DB_PASSWORD
              valueFrom:
                secretKeyRef:
                  name: web-secretos
                  key: DB_PASSWORD
~~~

Ojo: un Secret **no está cifrado**, solo codificado en base64. No subas archivos de Secret con contraseñas reales a Git. En el trabajo se crean con `kubectl create secret` o con herramientas como Sealed Secrets o el gestor de secretos de la nube.

## Salud y recursos
Dos cosas que te pedirán en cualquier revisión de código de Kubernetes:

~~~
          readinessProbe:
            httpGet:
              path: /salud
              port: 8080
          livenessProbe:
            httpGet:
              path: /salud
              port: 8080
            initialDelaySeconds: 10
          resources:
            requests:
              cpu: 100m
              memory: 128Mi
            limits:
              cpu: 500m
              memory: 256Mi
~~~

- **readinessProbe**: "¿está listo para recibir visitas?". Si falla, el Service deja de mandarle tráfico.
- **livenessProbe**: "¿sigue vivo?". Si falla varias veces, Kubernetes lo reinicia.
- **requests**: lo que el pod necesita como mínimo. Kubernetes lo usa para decidir en qué nodo cabe.
- **limits**: el máximo. Si pasa del límite de memoria, se mata el contenedor (verás `OOMKilled`).
- `100m` es una décima de CPU; `128Mi` son 128 megas.

## Así sí y así no
- **Sí** pon el mismo valor en `selector.matchLabels`, en `template.metadata.labels` y en el `selector` del Service.
- **Sí** añade probes y resources a todo Deployment.
- **No** metas contraseñas en un ConfigMap: para eso está el Secret.
- **No** confundas `port` (el del Service) con `targetPort` (el del contenedor).
