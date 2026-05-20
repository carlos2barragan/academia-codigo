// Kubernetes paso a paso: después de La nube y antes de Infraestructura.
// Se corrigen por rúbrica (no hace falta tener un clúster para practicar la sintaxis).

const track = {
  id: 'k8s', name: 'Kubernetes paso a paso', lang: 'yaml', color: '#6E9BFF',
  blurb: 'Pods, Deployments, Services, configuración, salud, actualizaciones e Ingress.',
  levels: { 1: 'Primeros pasos', 2: 'Tu app en el clúster', 3: 'Operar' },
};

const challenges = [
  {
    id: 'k8s-1', track: 'k8s', level: 1, lesson: 'l-k8s-que-es', title: 'Tu primer Pod',
    brief: `Escribe el manifiesto de un **Pod** llamado **hola**, con la etiqueta **app: hola**, que ejecute un contenedor llamado **web** con la imagen **nginx:1.27** y el puerto **80**.

Recuerda las cuatro partes: apiVersion, kind, metadata y spec. Sangría de 2 espacios.`,
    starter: `apiVersion: v1
kind: Pod
metadata:
  # name y labels
spec:
  containers:
    # - name, image y ports
`,
    solution: `apiVersion: v1
kind: Pod
metadata:
  name: hola
  labels:
    app: hola
spec:
  containers:
    - name: web
      image: nginx:1.27
      ports:
        - containerPort: 80
`,
    checks: [
      [/^ {2}name:\s*hola\s*$/m, 'Se llama hola', '  name: hola  (dentro de metadata, 2 espacios)', 2],
      [/labels:\s*\n\s+app:\s*hola/, 'Etiqueta app: hola', '  labels:\n    app: hola'],
      [/-\s*name:\s*web/, 'Contenedor web', '    - name: web  (cada contenedor es un elemento de lista)', 2],
      [/image:\s*nginx:1\.27/, 'Imagen nginx:1.27', 'image: nginx:1.27 (con versión, nunca latest)', 2],
      [/containerPort:\s*80\b/, 'Puerto 80', 'ports:\n  - containerPort: 80', 2],
    ],
    hints: ['metadata lleva name y labels; spec lleva containers.', 'containers es una lista: cada contenedor empieza con "- ".', 'ports también es una lista: - containerPort: 80'],
    learn: ['Pod', 'Estructura de un manifiesto'],
    search: ['kubernetes.io/docs/concepts/workloads/pods'],
  },
  {
    id: 'k8s-2', track: 'k8s', level: 1, lesson: 'l-k8s-que-es', title: 'Los comandos de kubectl',
    lang: 'bash',
    brief: `Escribe, uno por línea, los comandos de **kubectl** para:
1. crear el Pod del archivo **pod.yaml**,
2. ver los pods y su estado,
3. ver lo que ha impreso el pod **hola**,
4. ver todos los detalles y eventos del pod **hola**,
5. ver el pod en tu navegador en **http://localhost:8080** (su puerto es el 80),
6. borrar lo que crea **pod.yaml**.`,
    starter: `# 1. crear
# 2. ver pods
# 3. logs
# 4. detalles y eventos
# 5. abrir en el navegador
# 6. borrar
`,
    solution: `kubectl apply -f pod.yaml
kubectl get pods
kubectl logs hola
kubectl describe pod hola
kubectl port-forward pod/hola 8080:80
kubectl delete -f pod.yaml
`,
    checks: [
      [/kubectl\s+apply\s+-f\s+pod\.yaml/, 'Creas con apply -f', 'kubectl apply -f pod.yaml', 2],
      [/kubectl\s+get\s+(pods?|po)\b/, 'Listas los pods', 'kubectl get pods'],
      [/kubectl\s+logs\s+(pod\/)?hola/, 'Lees los logs', 'kubectl logs hola'],
      [/kubectl\s+describe\s+(pods?\s+hola|pod\/hola)/, 'Describes el pod', 'kubectl describe pod hola', 2],
      [/kubectl\s+port-forward\s+(pod\/)?hola\s+8080:80/, 'Port-forward 8080:80', 'kubectl port-forward pod/hola 8080:80 (primero tu PC)', 2],
      [/kubectl\s+delete\s+-f\s+pod\.yaml/, 'Borras con delete -f', 'kubectl delete -f pod.yaml'],
    ],
    hints: ['Casi todo es kubectl <verbo> <tipo> <nombre>.', 'describe enseña los eventos al final: ahí suele estar el porqué de un error.', 'port-forward funciona como -p en Docker: primero el puerto de tu PC.'],
    learn: ['kubectl apply, get, logs, describe, port-forward, delete'],
    search: ['"kubectl cheat sheet"'],
  },
  {
    id: 'k8s-3', track: 'k8s', level: 2, lesson: 'l-k8s-deployments', title: 'Un Deployment con 3 réplicas',
    brief: `Escribe un **Deployment** llamado **web** que mantenga **3 réplicas** de un contenedor **web** con la imagen **tiempo:1.0** en el puerto **8080**.

El selector y las etiquetas de la plantilla deben usar **app: web**.`,
    starter: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: web
spec:
  # replicas
  # selector -> matchLabels
  template:
    # metadata -> labels
    # spec -> containers
`,
    solution: `apiVersion: apps/v1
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
`,
    checks: [
      [/^ {2}replicas:\s*3\s*$/m, '3 réplicas', '  replicas: 3  (dentro de spec)', 2],
      [/selector:\s*\n\s+matchLabels:\s*\n\s+app:\s*web/, 'Selector app: web', 'selector:\n  matchLabels:\n    app: web', 2],
      [/template:\s*\n\s+metadata:\s*\n\s+labels:\s*\n\s+app:\s*web/, 'La plantilla tiene app: web', 'template:\n  metadata:\n    labels:\n      app: web', 2],
      [/image:\s*tiempo:1\.0/, 'Imagen tiempo:1.0', 'image: tiempo:1.0'],
      [/containerPort:\s*8080/, 'Puerto 8080', '- containerPort: 8080'],
    ],
    hints: ['template es un Pod sin apiVersion ni kind: metadata y spec.', 'El selector y las labels de la plantilla tienen que decir lo mismo.', 'Cuenta los espacios: containers va a 6, y el "- name" a 8.'],
    learn: ['Deployment', 'Selectores y etiquetas'],
    search: ['kubernetes.io/docs/concepts/workloads/controllers/deployment'],
  },
  {
    id: 'k8s-4', track: 'k8s', level: 2, lesson: 'l-k8s-deployments', title: 'Un Service para tu Deployment',
    brief: `Escribe un **Service** llamado **web** que mande el tráfico a los pods con **app: web**. El Service escucha en el puerto **80** y el contenedor en el **8080**.

Después, como comentario, el comando para verlo en tu navegador en **http://localhost:8080**.`,
    starter: `apiVersion: v1
kind: Service
metadata:
  name: web
spec:
  # selector
  # ports: port y targetPort

# kubectl ...
`,
    solution: `apiVersion: v1
kind: Service
metadata:
  name: web
spec:
  selector:
    app: web
  ports:
    - port: 80
      targetPort: 8080

# kubectl port-forward service/web 8080:80
`,
    checks: [
      [/^ {2}selector:\s*\n {4}app:\s*web/m, 'Selector app: web', '  selector:\n    app: web  (en un Service no lleva matchLabels)', 3],
      [/-\s*port:\s*80\b/, 'Puerto del Service 80', '- port: 80', 2],
      [/targetPort:\s*8080/, 'targetPort 8080', 'targetPort: 8080 es el puerto del contenedor.', 2],
      [/kubectl\s+port-forward\s+(service|svc)\/web\s+8080:80/, 'Port-forward al Service', 'kubectl port-forward service/web 8080:80', 2, { enComentario: true }],
    ],
    hints: ['El Service encuentra los pods por etiqueta, no por nombre.', 'port: el del Service. targetPort: el del contenedor.'],
    learn: ['Service', 'port y targetPort'],
    search: ['kubernetes.io/docs/concepts/services-networking/service'],
  },
  {
    id: 'k8s-5', track: 'k8s', level: 2, lesson: 'l-k8s-deployments', title: 'ConfigMap y Secret',
    brief: `Escribe en un archivo, separados por **---**:
1. un **ConfigMap** llamado **web-config** con **MODO: produccion**;
2. un **Secret** llamado **web-secretos** con **DB_PASSWORD: secreto** (usa **stringData**);
3. el trozo **env** de un contenedor que lea **MODO** del ConfigMap (configMapKeyRef) y **DB_PASSWORD** del Secret (secretKeyRef).`,
    starter: `apiVersion: v1
kind: ConfigMap
metadata:
  name: web-config
data:
  # MODO
---
apiVersion: v1
kind: Secret
metadata:
  name: web-secretos
type: Opaque
stringData:
  # DB_PASSWORD
---
# env del contenedor:
env:
  # - name: MODO ...
`,
    solution: `apiVersion: v1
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
---
# env del contenedor:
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
`,
    checks: [
      [/^data:\s*\n\s+MODO:\s*produccion/m, 'ConfigMap con MODO', 'data:\n  MODO: produccion', 2],
      [/^stringData:\s*\n\s+DB_PASSWORD:\s*\S+/m, 'Secret con DB_PASSWORD', 'stringData:\n  DB_PASSWORD: secreto', 2],
      [/configMapKeyRef:\s*\n\s+name:\s*web-config\s*\n\s+key:\s*MODO/, 'Lees MODO del ConfigMap', 'valueFrom:\n  configMapKeyRef:\n    name: web-config\n    key: MODO', 2],
      [/secretKeyRef:\s*\n\s+name:\s*web-secretos\s*\n\s+key:\s*DB_PASSWORD/, 'Lees la contraseña del Secret', 'valueFrom:\n  secretKeyRef:\n    name: web-secretos\n    key: DB_PASSWORD', 2],
    ],
    hints: ['Cada variable de env es un elemento de lista con name y valueFrom.', 'configMapKeyRef y secretKeyRef llevan name (del objeto) y key (de la clave dentro).'],
    learn: ['ConfigMap', 'Secret', 'Variables de entorno en Kubernetes'],
    search: ['kubernetes.io/docs/concepts/configuration/secret'],
  },
  {
    id: 'k8s-6', track: 'k8s', level: 3, lesson: 'l-k8s-deployments', title: 'Probes y recursos',
    brief: `Al contenedor **web** (puerto **8080**) de tu Deployment añádele:
- una **readinessProbe** y una **livenessProbe** HTTP en **/salud**,
- **requests**: cpu **100m** y memoria **128Mi**,
- **limits**: cpu **500m** y memoria **256Mi**.

Escribe solo el trozo del contenedor.`,
    starter: `containers:
  - name: web
    image: tiempo:1.0
    ports:
      - containerPort: 8080
    # readinessProbe
    # livenessProbe
    # resources
`,
    solution: `containers:
  - name: web
    image: tiempo:1.0
    ports:
      - containerPort: 8080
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
`,
    checks: [
      [/readinessProbe:\s*\n\s+httpGet:\s*\n\s+path:\s*\/salud/, 'readinessProbe en /salud', 'readinessProbe:\n  httpGet:\n    path: /salud\n    port: 8080', 2],
      [/livenessProbe:\s*\n\s+httpGet:\s*\n\s+path:\s*\/salud/, 'livenessProbe en /salud', 'livenessProbe:\n  httpGet:\n    path: /salud\n    port: 8080', 2],
      [/requests:\s*\n\s+cpu:\s*100m\s*\n\s+memory:\s*128Mi/, 'requests', 'requests:\n  cpu: 100m\n  memory: 128Mi', 2],
      [/limits:\s*\n\s+cpu:\s*500m\s*\n\s+memory:\s*256Mi/, 'limits', 'limits:\n  cpu: 500m\n  memory: 256Mi', 2],
      [/resources:\s*\n\s+(requests|limits):/, 'Dentro de resources', 'requests y limits van dentro de resources:'],
    ],
    hints: ['Las dos probes se escriben igual; solo cambia lo que hace Kubernetes cuando fallan.', 'requests y limits van dentro de resources, al mismo nivel que image.'],
    learn: ['readinessProbe y livenessProbe', 'requests y limits'],
    search: ['"kubernetes liveness readiness probes"'],
  },
  {
    id: 'k8s-7', track: 'k8s', level: 3, lesson: 'l-k8s-operar', title: 'Escalar, actualizar y volver atrás',
    lang: 'bash',
    brief: `Tu Deployment **web** tiene un contenedor llamado **web**. Escribe, uno por línea, los comandos para:
1. subirlo a **5 réplicas**,
2. cambiar la imagen del contenedor web a **tiempo:1.1**,
3. esperar y ver cómo va la actualización,
4. volver a la versión anterior porque la nueva falla,
5. ver los pods de todos los namespaces.`,
    starter: `# 1. escalar
# 2. nueva imagen
# 3. ver la actualización
# 4. volver atrás
# 5. pods de todos los namespaces
`,
    solution: `kubectl scale deployment web --replicas=5
kubectl set image deployment/web web=tiempo:1.1
kubectl rollout status deployment/web
kubectl rollout undo deployment/web
kubectl get pods -A
`,
    checks: [
      [/kubectl\s+scale\s+(deployment\s+web|deployment\/web|deploy\s+web|deploy\/web)\s+--replicas[=\s]5/, 'Escalas a 5', 'kubectl scale deployment web --replicas=5', 2],
      [/kubectl\s+set\s+image\s+(deployment|deploy)\/web\s+web=tiempo:1\.1/, 'Cambias la imagen', 'kubectl set image deployment/web web=tiempo:1.1 (contenedor=imagen)', 2],
      [/kubectl\s+rollout\s+status\s+(deployment|deploy)[\/\s]web/, 'Sigues la actualización', 'kubectl rollout status deployment/web'],
      [/kubectl\s+rollout\s+undo\s+(deployment|deploy)[\/\s]web/, 'Vuelves atrás', 'kubectl rollout undo deployment/web', 2],
      [/kubectl\s+get\s+pods?\s+(-A|--all-namespaces)/, 'Todos los namespaces', 'kubectl get pods -A'],
    ],
    hints: ['rollout es la familia de comandos de las actualizaciones: status, history, undo.', 'En set image, lo de antes del = es el nombre del contenedor.', 'Recuerda cambiar también el archivo: el clúster y Git deben coincidir.'],
    learn: ['scale', 'Rolling updates', 'rollout undo'],
    search: ['kubernetes.io/docs/tutorials/kubernetes-basics/update'],
  },
  {
    id: 'k8s-8', track: 'k8s', level: 3, lesson: 'l-k8s-operar', title: 'Un Ingress para tu app',
    brief: `Escribe un **Ingress** llamado **web** que mande todas las peticiones a **tiempo.local** (ruta **/**, pathType **Prefix**) al Service **web** en el puerto **80**.`,
    starter: `apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: web
spec:
  rules:
    # - host ...
`,
    solution: `apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: web
spec:
  rules:
    - host: tiempo.local
      http:
        paths:
          - path: /
            pathType: Prefix
            backend:
              service:
                name: web
                port:
                  number: 80
`,
    checks: [
      [/-\s*host:\s*tiempo\.local/, 'Host tiempo.local', '- host: tiempo.local', 2],
      [/-\s*path:\s*\/\s*\n\s+pathType:\s*Prefix/, 'Ruta / con Prefix', '- path: /\n  pathType: Prefix', 2],
      [/backend:\s*\n\s+service:\s*\n\s+name:\s*web/, 'Backend al Service web', 'backend:\n  service:\n    name: web', 2],
      [/port:\s*\n\s+number:\s*80/, 'Puerto 80', 'port:\n  number: 80'],
    ],
    hints: ['rules es una lista; cada regla tiene host y http.paths.', 'El backend apunta a un Service, nunca a un pod.'],
    learn: ['Ingress', 'Ingress controller'],
    search: ['kubernetes.io/docs/concepts/services-networking/ingress'],
  },
];

module.exports = { track, challenges };
