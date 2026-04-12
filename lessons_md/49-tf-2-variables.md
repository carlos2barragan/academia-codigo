---
id: l-tf-variables
grupo: terraform
min: 12
titulo: Variables, outputs, el estado y qué no subir a Git
resumen: Hacer tu código reutilizable con variables, sacar datos con outputs, entender el archivo de estado y escribir el .gitignore de un proyecto de Terraform.
practica: tf-4, tf-5
objetivos:
- Declarar variables con tipo y valor por defecto, y darles valor con terraform.tfvars.
- Mostrar datos útiles con output.
- Explicar qué es el estado de Terraform y por qué es delicado.
- Saber qué archivos de un proyecto de Terraform van a Git y cuáles no.
clave:
- variable declara una entrada; se usa como var.nombre.
- output muestra un valor al terminar el apply (una URL, una IP, un nombre).
- terraform.tfstate es la memoria de Terraform: qué creó y cómo está. Puede contener secretos.
- A Git van los .tf y el .terraform.lock.hcl; nunca la carpeta .terraform ni los .tfstate.
---
## Variables: el mismo código, distintos valores
Escribir `8080` a fuego en el código está bien para probar. Para reutilizarlo (otro puerto, otro entorno), usa **variables**:

~~~
variable "puerto" {
  description = "Puerto de tu PC donde se verá la web"
  type        = number
  default     = 8080
}

variable "nombre" {
  type = string
}
~~~

Y se usan con `var.`:

~~~
resource "docker_container" "web" {
  name  = var.nombre
  image = docker_image.nginx.image_id

  ports {
    internal = 80
    external = var.puerto
  }
}
~~~

Si una variable no tiene `default`, Terraform te la pregunta al hacer plan. Para no escribirla cada vez:

| Forma | Ejemplo |
| --- | --- |
| Archivo `terraform.tfvars` (se carga solo) | `nombre = "web-forja"` |
| En el comando | `terraform apply -var="puerto=9090"` |
| Variable de entorno | `TF_VAR_puerto=9090` |

Los tipos más usados: `string`, `number`, `bool`, `list(string)` y `map(string)`.

## Outputs: lo que quieres ver al final
~~~
output "url" {
  value = "http://localhost:${var.puerto}"
}
~~~

Al terminar el `apply`, Terraform imprime `url = "http://localhost:8080"`. También puedes verlo luego con `terraform output`. En la nube se usan para la IP de un servidor, la URL de un servicio o el nombre de un bucket.

`${...}` dentro de un texto mete un valor, como las f-strings de Python.

## Locals: valores que calculas una vez
~~~
locals {
  etiquetas = {
    proyecto = "forja"
    entorno  = "dev"
  }
}
~~~

Y se usan con `local.etiquetas`. Útil para no repetir lo mismo en diez recursos.

## El estado: la memoria de Terraform
Después del primer `apply` aparece un archivo **terraform.tfstate**. Es donde Terraform apunta qué creó y con qué datos. Así sabe que `docker_container.web` es tal contenedor concreto.

Tres cosas importantes:

1. **No lo edites a mano.** Si hace falta, hay comandos (`terraform state list`, `terraform state show`).
2. **Puede contener secretos** (contraseñas de bases de datos, por ejemplo). **No va a Git.**
3. **Si lo pierdes**, Terraform cree que no ha creado nada e intentará crearlo todo otra vez.

En equipo, el estado se guarda en un **backend remoto** (un bucket en la nube) para que todos usen el mismo. Lo verás en la siguiente lección.

## Qué va a Git y qué no
Un proyecto de Terraform típico:

~~~
infra/
  main.tf              # recursos               -> Git
  variables.tf         # variables              -> Git
  outputs.tf           # outputs                -> Git
  .terraform.lock.hcl  # versiones exactas      -> Git
  terraform.tfvars     # valores (puede tener secretos) -> depende
  .terraform/          # providers descargados  -> NO
  terraform.tfstate    # estado                 -> NO
~~~

El `.gitignore` mínimo:

~~~
.terraform/
*.tfstate
*.tfstate.*
crash.log
*.tfvars
~~~

Si tu `terraform.tfvars` no tiene secretos, puedes subirlo; si los tiene, ignóralo y sube un `terraform.tfvars.example` con valores falsos. El `.terraform.lock.hcl` **sí** se sube: fija las versiones de los providers para que todo el equipo use las mismas.

## Así sí y así no
- **Sí** separa en `main.tf`, `variables.tf` y `outputs.tf`: Terraform lee todos los `.tf` de la carpeta.
- **Sí** pon `description` y `type` a tus variables.
- **No** subas nunca un `.tfstate` a GitHub.
- **No** metas contraseñas en `default` de una variable.
