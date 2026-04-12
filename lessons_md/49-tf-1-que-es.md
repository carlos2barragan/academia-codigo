---
id: l-tf-que-es
grupo: terraform
min: 13
titulo: Qué es Terraform y tu primera infraestructura con Docker
resumen: Infraestructura como código explicada sin jerga, cómo instalar Terraform, el ciclo init, plan, apply y destroy, y tu primer contenedor creado con Terraform sin gastar nada.
practica: tf-1, tf-2, tf-3
objetivos:
- Explicar qué es la infraestructura como código y por qué la piden en las ofertas.
- Instalar Terraform y usar init, fmt, validate, plan, apply y destroy.
- Escribir bloques terraform, provider y resource.
- Crear un contenedor de Docker con Terraform en tu propio PC.
clave:
- Terraform crea y cambia infraestructura a partir de archivos .tf: lo que está escrito es lo que existe.
- init descarga los providers; plan enseña los cambios; apply los hace; destroy lo borra todo.
- Un provider es el plugin que habla con una plataforma (AWS, Azure, Google, Docker...).
- Un resource es una cosa que Terraform crea y cuida; se referencia como tipo.nombre.atributo.
---
## El problema que resuelve
En La nube creaste cosas con clics o con comandos sueltos. Funciona, pero: ¿qué creaste exactamente hace tres meses? ¿Cómo haces lo mismo en otra cuenta para un entorno de pruebas? ¿Quién cambió ese puerto?

**Terraform** te deja escribir tu infraestructura en archivos de texto (`.tf`). Los guardas en Git, los revisas como código y Terraform se encarga de que la realidad coincida con lo escrito. A esto se le llama **infraestructura como código** (IaC), y aparece en muchísimas ofertas de cloud y DevOps.

Igual que Kubernetes, es **declarativo**: escribes "quiero un bucket y un contenedor", no los pasos para crearlos.

## Instalarlo
~~~
winget install Hashicorp.Terraform
terraform -version
~~~

## El ciclo de trabajo
| Comando | Qué hace |
| --- | --- |
| `terraform init` | Prepara la carpeta y descarga los providers. Una vez al principio (y cuando añades providers). |
| `terraform fmt` | Ordena la sangría y el formato de tus archivos. |
| `terraform validate` | Comprueba que lo escrito tiene sentido, sin tocar nada. |
| `terraform plan` | Enseña qué va a crear (+), cambiar (~) o destruir (-). **No cambia nada.** |
| `terraform apply` | Enseña el plan, pide confirmación (escribes `yes`) y lo hace. |
| `terraform destroy` | Borra todo lo que creó este proyecto. |

Lee **siempre** el plan antes de escribir `yes`. Si ves un `-` (destruir) que no esperabas, para.

## Tu primer proyecto, sin nube y gratis
Para practicar no necesitas cuenta en ninguna nube: Terraform puede manejar **Docker** en tu PC. Crea una carpeta con un archivo `main.tf`:

~~~
terraform {
  required_providers {
    docker = {
      source  = "kreuzwerker/docker"
      version = "~> 3.0"
    }
  }
}

provider "docker" {
  host = "npipe:////.//pipe//docker_engine"
}

resource "docker_image" "nginx" {
  name = "nginx:1.27"
}

resource "docker_container" "web" {
  name  = "web"
  image = docker_image.nginx.image_id

  ports {
    internal = 80
    external = 8080
  }
}
~~~

- **terraform**: qué providers necesita el proyecto y de dónde salen (el Registry de Terraform).
- **provider "docker"**: cómo conectarse. Esa línea `host` es la de Docker Desktop en Windows; en Mac o Linux no hace falta.
- **resource "docker_image" "nginx"**: tipo `docker_image`, nombre `nginx` (el nombre es para ti, dentro de Terraform).
- **docker_image.nginx.image_id**: una **referencia**. Terraform entiende que el contenedor necesita la imagen y la crea primero.

Ahora:

~~~
terraform init
terraform plan
terraform apply
~~~

Abre `http://localhost:8080` y verás nginx. Cambia `external = 8080` por `8081`, haz `terraform plan` y mira cómo te avisa de que tiene que sustituir el contenedor. Al terminar: `terraform destroy`.

## La sintaxis (HCL) en cuatro reglas
- Los bloques tienen tipo, etiquetas entre comillas y llaves: `resource "tipo" "nombre" { ... }`.
- Dentro, `clave = valor`. Los textos van entre comillas dobles.
- Los bloques dentro de bloques no llevan `=`: `ports { ... }`.
- Comentarios con `#`.

## En la nube es igual
Cambias el provider y los recursos, pero el ciclo es el mismo:

~~~
provider "aws" {
  region = "eu-west-1"
}

resource "aws_s3_bucket" "fotos" {
  bucket = "fotos-forja-carlos"
}
~~~

Los recursos de cada provider y sus opciones están en **registry.terraform.io**. Aprender Terraform es sobre todo aprender a leer esa documentación.

## Así sí y así no
- **Sí** ejecuta `terraform fmt` y `terraform validate` antes de cada commit.
- **Sí** lee el plan entero antes de hacer apply.
- **No** cambies a mano (en la web) algo que creó Terraform: la próxima vez lo deshará o se liará.
- **No** te olvides de `terraform destroy` cuando practiques en la nube.
