---
id: l-k8s-operar
grupo: kubernetes
min: 11
titulo: Escalar, actualizar sin cortes y abrir tu app con Ingress
resumen: Cambiar el número de copias, subir una versión nueva, volver atrás si sale mal, entrar por un dominio y organizarlo todo con namespaces.
practica: k8s-7, k8s-8
objetivos:
- Escalar un Deployment desde la terminal y desde el archivo.
- Hacer una actualización progresiva y deshacerla.
- Escribir un Ingress que lleva un dominio a tu Service.
- Saber qué son los namespaces y Helm.
clave:
- kubectl scale cambia las réplicas; lo correcto es cambiarlas también en el archivo y hacer apply.
- Al cambiar la imagen, Kubernetes sustituye los pods poco a poco: la app nunca se corta.
- kubectl rollout undo vuelve a la versión anterior.
- Un Ingress dirige las peticiones de un dominio o una ruta a un Service.
---
## Escalar
~~~
kubectl scale deployment web --replicas=5
kubectl get pods
~~~

Funciona al momento, pero tu archivo sigue diciendo `replicas: 3`: la próxima vez que hagas `apply` volverá a 3. Lo correcto es **cambiar el archivo** y hacer `kubectl apply -f`. El archivo en Git es la verdad.

Para escalar solo según la carga existe el **HorizontalPodAutoscaler** (HPA): "entre 2 y 10 pods, según la CPU".

## Actualizar sin cortar el servicio
Cuando cambias la imagen (en el archivo o con un comando), Kubernetes hace un **rolling update**: arranca un pod nuevo, espera a que su readinessProbe diga que está listo, y solo entonces apaga uno viejo. Así hasta cambiarlos todos.

~~~
kubectl set image deployment/web web=tiempo:1.1
kubectl rollout status deployment/web     # espera y te dice cómo va
kubectl rollout history deployment/web    # versiones anteriores
kubectl rollout undo deployment/web       # vuelve a la anterior
~~~

En `set image`, `web=tiempo:1.1` significa "el **contenedor** llamado web, ahora con la imagen tiempo:1.1". Por eso es importante darle nombre a los contenedores.

Si la versión nueva no arranca, el rolling update se queda parado y los pods viejos siguen atendiendo. Nadie se entera. Haces `rollout undo` y listo.

## Ingress: entrar por un dominio
Un Service de tipo ClusterIP no se ve desde fuera. Un **Ingress** recibe las peticiones HTTP y las manda al Service según el dominio o la ruta:

~~~
apiVersion: networking.k8s.io/v1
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
~~~

Para que funcione, el clúster necesita un **Ingress controller** instalado (el más usado es ingress-nginx). En la nube suele venir uno, o crea un balanceador por ti.

## Namespaces: carpetas dentro del clúster
Un **namespace** separa grupos de objetos: por ejemplo `dev` y `prod`, o un equipo por namespace.

~~~
kubectl create namespace dev
kubectl apply -f app.yaml -n dev
kubectl get pods -n dev
kubectl get pods -A          # todos los namespaces
~~~

## Helm, en una frase
**Helm** es el "gestor de paquetes" de Kubernetes: instala aplicaciones completas (una base de datos, un Ingress controller, Prometheus) con un comando, como `helm install`. Lo usarás para instalar cosas de otros; para tus primeras apps, YAML normal.

## Chuleta de depuración
1. `kubectl get pods`: ¿en qué estado están?
2. `kubectl describe pod <nombre>`: lee los **Events** del final.
3. `kubectl logs <nombre>` (y `--previous` si se reinició): ¿qué dijo la app antes de morir?
4. `kubectl get events --sort-by=.metadata.creationTimestamp`: qué ha pasado en el clúster.
5. `kubectl port-forward` para probar el pod o el Service directamente, sin el Ingress.

## Así sí y así no
- **Sí** guarda todos los manifiestos en una carpeta `k8s/` de tu repositorio.
- **Sí** usa etiquetas de imagen con versión (1.0, 1.1) para poder volver atrás.
- **No** escales con `kubectl scale` y lo dejes así: el archivo y el clúster dejarían de coincidir.
- **No** pruebes en el namespace de producción.
