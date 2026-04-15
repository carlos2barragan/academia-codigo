---
id: l-tf-modulos
grupo: terraform
min: 12
titulo: Muchos recursos, estado remoto y módulos
resumen: Crear varias cosas parecidas con for_each, Terraform en AWS de verdad, guardar el estado en la nube y empaquetar tu código en módulos reutilizables.
practica: tf-6, tf-7, tf-8
objetivos:
- Crear varios recursos iguales con for_each.
- Escribir un bucket S3 seguro con Terraform.
- Configurar un backend remoto para el estado.
- Usar un módulo propio y pasarle variables.
clave:
- for_each crea un recurso por cada elemento de un mapa o conjunto; each.key y each.value son el elemento actual.
- En la nube, todo recurso lleva etiquetas y lo mínimo de permisos y acceso público.
- Un backend remoto guarda el estado en un bucket compartido y lo bloquea mientras alguien hace apply.
- Un módulo es una carpeta con .tf que se usa como una función: le pasas variables y te devuelve outputs.
---
## for_each: varios recursos iguales
Si quieres tres contenedores, no copies el bloque tres veces:

~~~
variable "webs" {
  type = map(number)
  default = {
    azul  = 8081
    verde = 8082
    rojo  = 8083
  }
}

resource "docker_container" "web" {
  for_each = var.webs

  name  = "web-${each.key}"
  image = docker_image.nginx.image_id

  ports {
    internal = 80
    external = each.value
  }
}
~~~

- `for_each = var.webs`: un contenedor por cada elemento del mapa.
- `each.key`: la clave (`azul`); `each.value`: el valor (`8081`).
- Para referenciar uno: `docker_container.web["azul"]`.

Existe también `count = 3` (con `count.index`), pero `for_each` es mejor: si quitas uno del medio, no renumera ni recrea los demás.

## Terraform en AWS: un bucket bien hecho
Lo que aprendiste en La nube, ahora en código:

~~~
provider "aws" {
  region = var.region
}

resource "aws_s3_bucket" "fotos" {
  bucket = var.nombre_bucket

  tags = {
    proyecto = "forja"
  }
}

resource "aws_s3_bucket_public_access_block" "fotos" {
  bucket                  = aws_s3_bucket.fotos.id
  block_public_acls       = true
  block_public_policy     = true
  ignore_public_acls      = true
  restrict_public_buckets = true
}
~~~

Antes de usar el provider de AWS, inicia sesión con `aws configure sso`: Terraform usa las mismas credenciales que la terminal de AWS. Y recuerda la alerta de presupuesto.

## Estado remoto: trabajar en equipo
Si cada persona tiene su propio `terraform.tfstate`, cada una cree que la infraestructura es distinta. La solución es guardar el estado en un **backend remoto**:

~~~
terraform {
  backend "s3" {
    bucket       = "forja-estado-terraform"
    key          = "web/terraform.tfstate"
    region       = "eu-west-1"
    use_lockfile = true
  }
}
~~~

- `bucket`: un bucket creado antes, solo para estados (con versionado activado, por si acaso).
- `key`: la ruta del archivo dentro del bucket; un proyecto, una ruta.
- `use_lockfile`: bloquea el estado mientras alguien hace `apply`, para que dos personas no lo cambien a la vez. (En versiones antiguas se usaba una tabla de DynamoDB.)

En Azure se usa `backend "azurerm"` (una cuenta de almacenamiento) y en Google `backend "gcs"`. Después de añadirlo, `terraform init` te pregunta si quieres mover el estado local al bucket.

## Módulos: tu código reutilizable
Un **módulo** es una carpeta con sus `.tf`, sus variables y sus outputs. Se usa como una función:

~~~
proyecto/
  main.tf
  modulos/
    web/
      main.tf
      variables.tf
      outputs.tf
~~~

~~~
module "web" {
  source = "./modulos/web"

  nombre = "tiempo"
  puerto = 8081
}

output "url_web" {
  value = module.web.url
}
~~~

- `source`: dónde está el módulo (una carpeta, o uno del Registry).
- Lo demás son las variables del módulo.
- `module.web.url` es un output del módulo.

Después de añadir un módulo hay que volver a hacer `terraform init`. En el Registry hay módulos hechos para casi todo (por ejemplo, una VPC completa de AWS).

## Terraform en el trabajo
Así se usa en casi todas las empresas:

1. Cambias los `.tf` en una rama y abres un pull request.
2. Un GitHub Actions ejecuta `terraform fmt -check`, `validate` y `plan`, y pega el plan en el pull request.
3. Alguien revisa el plan.
4. Al fusionar a main, se hace `apply`.

Lo practicarás en el proyecto final.

## Así sí y así no
- **Sí** usa `for_each` en vez de copiar bloques.
- **Sí** usa estado remoto en cuanto trabajes con alguien más (o con GitHub Actions).
- **No** borres el bucket del estado: perderías la memoria de Terraform.
- **No** hagas módulos para todo desde el principio: primero que funcione, después ordénalo.
