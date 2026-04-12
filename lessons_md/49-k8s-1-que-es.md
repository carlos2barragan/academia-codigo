---
id: l-k8s-que-es
grupo: kubernetes
min: 13
titulo: Qué es Kubernetes y tu primer clúster en tu PC
resumen: Por qué existe Kubernetes, qué son un clúster, un nodo y un pod, cómo montar uno en tu ordenador y los comandos de kubectl del día a día.
practica: k8s-1, k8s-2
objetivos:
- Explicar qué problema resuelve Kubernetes que Docker solo no resuelve.
- Montar un clúster en tu PC con kind.
- Escribir tu primer manifiesto: un Pod.
- Usar kubectl para crear, ver, leer logs y borrar.
clave:
- Docker arranca contenedores; Kubernetes los vigila, los reparte entre máquinas y los resucita si mueren.
- Un Pod es la unidad mínima: uno o varios contenedores que viven juntos.
- Tú describes lo que quieres en un archivo YAML (manifiesto) y Kubernetes se encarga de que se cumpla.
- kubectl apply -f crea o actualiza; get lista; describe explica; logs muestra la salida.
---
## El problema que resuelve
Con Docker arrancas un contenedor en tu PC. Pero en una empresa hay **cientos** de contenedores repartidos en **muchas máquinas**. ¿Quién los vuelve a arrancar si uno se cae a las 3 de la mañana? ¿Quién decide en qué máquina va cada uno? ¿Cómo actualizas la app sin cortar el servicio?

**Kubernetes** (abreviado **K8s**: una K, 8 letras y una s) hace todo eso. Tú le dices **cómo quieres que esté todo** ("quiero 3 copias de mi app, con esta imagen") y él trabaja sin parar para que sea verdad. Si una copia muere, arranca otra. Si una máquina se apaga, mueve sus contenedores a otra.

A esto se le llama ser **declarativo**: describes el resultado, no los pasos.

## Las palabras básicas
| Palabra | Qué es | Parecido a |
| --- | --- | --- |
| **Clúster** | El conjunto de máquinas que maneja Kubernetes | Un equipo de fútbol completo |
| **Nodo** | Una máquina del clúster | Un jugador |
| **Pod** | Uno o varios contenedores que se arrancan juntos | La camiseta que lleva puesta un jugador |
| **Manifiesto** | Un archivo YAML que describe lo que quieres | La pizarra con la táctica |
| **kubectl** | El comando para hablar con el clúster | El entrenador que da las órdenes |

## Tu clúster en tu PC con kind
**kind** (Kubernetes IN Docker) crea un clúster de mentira dentro de Docker. Es gratis y perfecto para aprender. Necesitas Docker Desktop funcionando.

~~~
winget install Kubernetes.kind
winget install Kubernetes.kubectl
kind create cluster --name forja
kubectl get nodes
~~~

Si `kubectl get nodes` muestra un nodo en estado **Ready**, ya tienes Kubernetes. Para borrarlo al terminar: `kind delete cluster --name forja`.

Otras opciones: activar Kubernetes en los ajustes de Docker Desktop, o **minikube**. En la nube se usan EKS (AWS), AKS (Azure) y GKE (Google), que viste en La nube.

## Tu primer manifiesto: un Pod
~~~
apiVersion: v1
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
~~~

Todo manifiesto tiene cuatro partes:

- `apiVersion`: la versión de la API de ese tipo de objeto. Para un Pod, `v1`.
- `kind`: qué tipo de objeto es (Pod, Deployment, Service...).
- `metadata`: su nombre y sus **etiquetas** (labels). Las etiquetas son muy importantes: así se encuentran unos objetos a otros.
- `spec`: lo que quieres. Aquí, un contenedor con la imagen `nginx:1.27` que escucha en el puerto 80.

La sangría es de 2 espacios, igual que en Docker Compose.

## kubectl: los comandos del día a día
| Comando | Para qué |
| --- | --- |
| `kubectl apply -f pod.yaml` | Crea o actualiza lo que describe el archivo |
| `kubectl get pods` | Lista los pods y su estado |
| `kubectl describe pod hola` | Explica todo sobre el pod; abajo salen los eventos (muy útil cuando falla) |
| `kubectl logs hola` | Lo que ha impreso el contenedor |
| `kubectl exec -it hola -- sh` | Abre una terminal dentro del contenedor |
| `kubectl port-forward pod/hola 8080:80` | Lleva el 8080 de tu PC al 80 del pod, para verlo en el navegador |
| `kubectl delete -f pod.yaml` | Borra lo que describe el archivo |

## Errores típicos
| Estado del pod | Qué pasa |
| --- | --- |
| `ImagePullBackOff` o `ErrImagePull` | No encuentra la imagen: nombre mal escrito, o es una imagen local que el clúster no tiene (en kind: `kind load docker-image mi-imagen:1.0 --name forja`). |
| `CrashLoopBackOff` | El contenedor arranca y se muere una y otra vez. Mira `kubectl logs`. |
| `Pending` | No hay sitio en ningún nodo, o falta algo que pide. Mira `kubectl describe pod`. |

## Así sí y así no
- **Sí** usa siempre `kubectl apply -f` con archivos: así lo que hay en el clúster está escrito y se puede guardar en Git.
- **Sí** mira `describe` y `logs` antes de nada cuando algo falla.
- **No** uses la etiqueta `latest` en las imágenes: no sabes qué versión se está ejecutando.
- **No** crees pods sueltos en el trabajo: se usan Deployments, que los vigilan (siguiente lección).
