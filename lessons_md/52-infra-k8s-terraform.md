---
id: l-inf-k8s-terraform
grupo: infra
min: 13
titulo: Kubernetes y Terraform: infraestructura declarativa
resumen: Describir el estado que quieres en vez de los pasos: Deployments, probes, recursos, Services, estado y variables en Terraform.
practica: inf-5, inf-6
clave:
- En el enfoque declarativo describes el resultado deseado y la herramienta calcula cómo llegar.
- Una readinessProbe decide si recibe tráfico; una livenessProbe decide si hay que reiniciarlo.
- requests reserva recursos para programar el pod; limits pone el tope que puede usar.
- Terraform guarda el estado en un backend remoto con bloqueo, y plan siempre va antes de apply.
---
Estas dos herramientas comparten una idea: **declarativo**. No escribes "crea un servidor, luego instala esto". Escribes **cómo debe quedar** y la herramienta calcula las diferencias y las aplica. Se repite con el mismo resultado y se guarda en Git como cualquier código.

## Kubernetes en una página
Kubernetes (K8s) ejecuta contenedores en un clúster de máquinas y los mantiene vivos. Tú le dices el estado deseado ("quiero 3 copias de esta imagen") y un bucle de control lo hace realidad, y lo repara si algo se cae.

| Recurso | Para qué |
| --- | --- |
| **Pod** | La unidad mínima: uno o más contenedores juntos |
| **Deployment** | Gestiona un conjunto de pods iguales (réplicas) y las actualizaciones |
| **Service** | Una dirección estable que reparte tráfico entre los pods |
| **ConfigMap / Secret** | Configuración y datos sensibles |
| **Ingress** | Entrada HTTP desde fuera del clúster |

### Un Deployment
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
          image: miorg/web:1.0.0
          ports:
            - containerPort: 8000
          readinessProbe:
            httpGet: { path: /health, port: 8000 }
          livenessProbe:
            httpGet: { path: /health, port: 8000 }
          resources:
            requests: { cpu: 100m, memory: 128Mi }
            limits: { cpu: 500m, memory: 256Mi }
~~~

- Las **etiquetas** (`labels`) conectan piezas: el `selector` del Deployment y el de un Service buscan pods por etiqueta.
- **Usa una versión fija de imagen** (`1.0.0`), no `latest`: así sabes qué corre y puedes volver atrás.
- **readinessProbe**: "¿está listo para recibir tráfico?". Si falla, el pod sale del Service pero **no se reinicia**.
- **livenessProbe**: "¿sigue vivo?". Si falla, Kubernetes lo **reinicia**.
- **requests**: lo que se reserva y con lo que el planificador decide dónde poner el pod. **limits**: el techo. Superar el límite de memoria mata el contenedor. `100m` es 0,1 CPU.

### Un Service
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
      targetPort: 8000
~~~

Tipo por defecto `ClusterIP`: accesible solo desde dentro del clúster. `port` es el del Service; `targetPort` el del contenedor.

Las actualizaciones por defecto son **rolling update**: se reemplazan los pods poco a poco sin cortar el servicio. Comandos útiles: `kubectl apply -f archivo.yaml`, `kubectl get pods`, `kubectl describe pod X`, `kubectl logs X`.

## Terraform: infraestructura como código
Terraform crea recursos en la nube (redes, bases, buckets) a partir de archivos `.tf` en el lenguaje HCL.

~~~
terraform {
  backend "s3" {
    bucket = "mi-estado"
    key    = "app/terraform.tfstate"
    region = "us-east-1"
  }
}

variable "region" {
  type    = string
  default = "us-east-1"
}

provider "aws" {
  region = var.region
}

resource "aws_s3_bucket" "datos" {
  bucket = "mi-app-datos"
  tags   = { entorno = "dev" }
}

resource "aws_s3_bucket_versioning" "datos" {
  bucket = aws_s3_bucket.datos.id
  versioning_configuration { status = "Enabled" }
}

output "bucket" {
  value = aws_s3_bucket.datos.arn
}
~~~

- **provider**: el plugin que habla con la nube (AWS, Azure, Google...).
- **resource**: algo que Terraform crea y mantiene. Referenciar `aws_s3_bucket.datos.id` crea una dependencia automática.
- **variable** y **output**: entradas y salidas, para reutilizar el código en varios entornos.
- **Estado (`tfstate`)**: el registro de lo que Terraform cree que existe. Guárdalo en un **backend remoto con bloqueo** para que dos personas no lo modifiquen a la vez. Contiene datos sensibles: protégelo.

El flujo seguro:

~~~
terraform init      # descarga providers
terraform plan      # muestra QUÉ cambiaría (léelo siempre)
terraform apply     # lo aplica
terraform destroy   # lo elimina todo
~~~

Mínimo privilegio: da a Terraform solo los permisos que necesita, y bloquea el acceso público de un bucket salvo que realmente lo quieras (`aws_s3_bucket_public_access_block`).
