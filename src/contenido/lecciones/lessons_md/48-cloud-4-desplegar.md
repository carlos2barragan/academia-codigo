---
id: l-cloud-desplegar
grupo: cloud
min: 14
titulo: La terminal de cada nube y cómo subir tu contenedor
resumen: Los comandos básicos de aws, az y gcloud, cómo desplegar una imagen de Docker en las tres nubes y cómo no recibir una factura sorpresa.
practica: cl-7, cl-8, cl-9, cl-10
objetivos:
- Iniciar sesión y comprobar quién eres en las tres terminales.
- Crear, listar y borrar recursos desde la terminal.
- Desplegar un contenedor en Cloud Run, Azure Container Apps o AWS ECS con Fargate.
- Proteger tu cuenta y controlar el gasto.
clave:
- aws, az y gcloud son las terminales de cada nube: lo que haces en la web se puede hacer con un comando.
- Comprueba siempre con qué cuenta y en qué proyecto o región estás antes de crear nada.
- Agrupa los recursos de un proyecto (grupo de recursos, proyecto o etiquetas) para poder borrarlos de una vez.
- Alerta de presupuesto, MFA y borrar al terminar: las tres reglas para practicar sin sustos.
---
## Por qué la terminal
La web de cada nube (la "consola") está bien para mirar. Pero en el trabajo casi todo se hace con **comandos** o con **código** (Terraform, que verás en Infraestructura), porque se puede repetir, revisar y automatizar.

## AWS: el comando aws
~~~
aws configure sso                      # inicia sesión (o "aws configure" con claves)
aws sts get-caller-identity            # ¿con qué cuenta y usuario estoy?
aws s3 mb s3://fotos-forja             # crea un bucket (mb = make bucket)
aws s3 cp foto.jpg s3://fotos-forja/   # sube un archivo
aws s3 ls s3://fotos-forja             # lista lo que hay
aws s3 rb s3://fotos-forja --force     # borra el bucket y todo su contenido
~~~

Los nombres de bucket son **únicos en todo el mundo**: si `fotos-forja` está cogido, añade algo tuyo, como `fotos-forja-carlos`.

## Azure: el comando az
En Azure todo vive dentro de un **grupo de recursos**. Es una carpeta: al borrarla se borra todo lo de dentro.

~~~
az login                                               # abre el navegador para entrar
az account show                                        # ¿con qué cuenta estoy?
az group create --name rg-forja --location westeurope  # crea el grupo de recursos
az group list --output table                           # lista los grupos
az group delete --name rg-forja                        # borra el grupo y todo lo de dentro
~~~

## Google Cloud: el comando gcloud
En Google todo vive dentro de un **proyecto**.

~~~
gcloud auth login                       # inicia sesión
gcloud config set project mi-proyecto   # elige el proyecto
gcloud config list                      # ¿qué cuenta y proyecto estoy usando?
~~~

## Subir tu contenedor a la nube
Aquí se junta todo lo que ya sabes: tienes una app con su **Dockerfile** y quieres que esté en internet con una URL. Las tres nubes tienen un servicio que lo hace casi solo:

| Nube | Servicio | Comando para desplegar desde la carpeta del proyecto |
| --- | --- | --- |
| Google Cloud | Cloud Run | `gcloud run deploy tiempo --source . --region europe-west1 --allow-unauthenticated` |
| Azure | Container Apps | `az containerapp up --name tiempo --resource-group rg-forja --source .` |
| AWS | ECS Express Mode o ECS con Fargate | Subes la imagen a ECR (el registro de imágenes de AWS) y creas el servicio apuntando a ella |

Si lees sobre **AWS App Runner**: desde el 30 de abril de 2026 no admite clientes nuevos, y AWS recomienda ECS Express Mode en su lugar.

Qué hace cada parte del comando de Cloud Run:

- `tiempo`: el nombre del servicio.
- `--source .`: construye la imagen con el Dockerfile de esta carpeta.
- `--region europe-west1`: dónde se ejecuta.
- `--allow-unauthenticated`: cualquiera puede abrir la URL. Quítalo si es una API privada.

Al terminar te da una **URL pública**. Para verlo y borrarlo:

~~~
gcloud run services list
gcloud run services delete tiempo --region europe-west1
~~~

Tu app debe escuchar en el puerto que le diga la variable de entorno `PORT` (Cloud Run y otros la ponen solos): `port = int(os.environ.get("PORT", 8080))`.

## Que no te llegue una factura sorpresa
1. **Alerta de presupuesto** antes de nada: AWS Budgets, Azure Cost Management o Budgets de Google Cloud.
2. **MFA** en la cuenta principal, y no la uses para el día a día.
3. **Etiquetas** (tags) en cada recurso: `proyecto=forja`. Así sabes de dónde sale cada gasto.
4. **Borra al terminar**: el grupo de recursos en Azure, el proyecto en Google o cada recurso en AWS.
5. **Ninguna clave en Git**. Si se te escapa una, desactívala en ese momento: no basta con borrar el commit.

## Errores típicos
| Síntoma | Causa |
| --- | --- |
| "No encuentro lo que creé" | Estás mirando otra región, otra cuenta u otro proyecto. |
| `AccessDenied` o `AuthorizationFailed` | Tu usuario no tiene ese permiso. Lee qué acción falta en el error. |
| `BucketAlreadyExists` | Ese nombre de bucket ya es de otra persona en el mundo. |
| La URL de Cloud Run da error 503 | La app no escucha en `0.0.0.0` y en el puerto de `PORT`. |
| Llega un cargo inesperado | Algo quedó encendido. Revisa la factura por servicio y región. |
