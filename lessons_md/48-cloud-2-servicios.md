---
id: l-cloud-servicios
grupo: cloud
min: 14
titulo: Los servicios que más piden: cómputo, almacenamiento, bases de datos y serverless
resumen: Los diez servicios que aparecen en casi todas las ofertas, su nombre en AWS, Azure y Google Cloud, y cuándo usar cada uno.
practica: cl-2, cl-3, cl-4
objetivos:
- Conocer el nombre de cada servicio básico en las tres nubes.
- Elegir dónde ejecutar tu código: máquina virtual, contenedor o función.
- Elegir dónde guardar los datos: almacenamiento de objetos, base de datos SQL o NoSQL.
- Escribir una función serverless en Python que responde a una petición.
clave:
- Cómputo: máquina virtual (control total), contenedor (lo más pedido) o función (pagas por ejecución).
- Archivos, fotos y copias de seguridad van en almacenamiento de objetos: S3, Blob Storage o Cloud Storage.
- Datos con tablas y relaciones van en SQL gestionado: RDS, Azure SQL o Cloud SQL.
- Una función serverless recibe un evento, hace su trabajo y devuelve una respuesta.
---
## Las equivalencias que tienes que saber
Esta tabla vale oro en entrevistas. Si te sabes una columna, las otras dos son "lo mismo con otro nombre".

| Para qué | AWS | Azure | Google Cloud |
| --- | --- | --- | --- |
| Máquinas virtuales | EC2 | Virtual Machines | Compute Engine |
| Contenedores sin gestionar servidores | ECS con Fargate, App Runner | Container Apps | Cloud Run |
| Kubernetes gestionado | EKS | AKS | GKE |
| Funciones serverless | Lambda | Azure Functions | Cloud Functions (Cloud Run functions) |
| Archivos (almacenamiento de objetos) | S3 | Blob Storage | Cloud Storage |
| Base de datos SQL gestionada | RDS, Aurora | Azure SQL, Azure Database for PostgreSQL | Cloud SQL |
| Base de datos NoSQL | DynamoDB | Cosmos DB | Firestore |
| Redes privadas | VPC | Virtual Network (VNet) | VPC |
| Usuarios y permisos | IAM | Microsoft Entra ID y RBAC | IAM |
| Logs y métricas | CloudWatch | Azure Monitor | Cloud Logging y Monitoring |
| Colas de mensajes | SQS, SNS | Service Bus | Pub/Sub |

## ¿Dónde ejecuto mi código?
| Opción | Úsala cuando | Cuidado con |
| --- | --- | --- |
| **Máquina virtual** | Necesitas control total del sistema o un programa antiguo | Tú actualizas, aseguras y vigilas la máquina. Cuesta aunque no la uses. |
| **Contenedor gestionado** | Tienes una imagen de Docker (lo que aprendiste en Docker desde cero) | Es la opción por defecto hoy para una API o una web. |
| **Función serverless** | Tareas cortas que se disparan por un evento: una petición, una foto subida, una hora del día | Tiempo máximo por ejecución; la primera llamada tras un rato parado tarda más (arranque en frío). |

Regla sencilla para empezar: **¿tienes un Dockerfile? Contenedor gestionado. ¿Es una tarea pequeña que reacciona a algo? Función.**

## ¿Dónde guardo los datos?
- **Almacenamiento de objetos** (S3, Blob, Cloud Storage): fotos, vídeos, PDFs, copias de seguridad, la web estática. Guardas archivos en un **bucket** (o contenedor, en Azure) y los pides por su nombre. Barato y casi infinito.
- **SQL gestionado** (RDS, Azure SQL, Cloud SQL): usuarios, pedidos, cualquier cosa con tablas y relaciones. La nube hace las copias de seguridad y las actualizaciones. Lo que aprendiste en la ruta SQL sirve tal cual.
- **NoSQL** (DynamoDB, Cosmos DB, Firestore): muchísimos datos sencillos que se buscan siempre por la misma clave, como sesiones o carritos.

Si dudas entre SQL y NoSQL, **empieza por SQL**.

## Tu primera función serverless
Así es una función de AWS Lambda en Python que responde a una petición web:

~~~
import json

def lambda_handler(event, context):
    params = event.get("queryStringParameters") or {}
    nombre = params.get("nombre", "mundo")
    return {
        "statusCode": 200,
        "headers": {"Content-Type": "application/json"},
        "body": json.dumps({"mensaje": f"Hola, {nombre}"}),
    }
~~~

- `event` es un diccionario con lo que ha llegado: la URL, los parámetros, el cuerpo.
- `context` trae datos de la ejecución (casi nunca lo usarás al empezar).
- Devuelves un diccionario con el **código de estado** HTTP, las **cabeceras** y el **cuerpo** como texto (por eso `json.dumps`).
- `or {}` evita un error cuando no llega ningún parámetro: `queryStringParameters` vale `None` en ese caso.

En Azure Functions y Google Cloud Functions la idea es la misma: una función que recibe la petición y devuelve la respuesta. Cambia la forma de escribir la cabecera de la función.

## Así sí y así no
- **Sí** guarda los archivos en almacenamiento de objetos y en la base de datos solo su nombre o su ruta.
- **Sí** usa servicios gestionados cuando puedas: menos máquinas que cuidar.
- **No** guardes datos importantes en el disco de un contenedor o de una función: se pierden.
- **No** dejes un bucket público "para probar": es el error de seguridad más común en la nube.
