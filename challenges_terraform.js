// Terraform paso a paso: después de Kubernetes y antes de Infraestructura.
// Se corrigen por rúbrica. Los primeros retos usan el provider de Docker: se practican gratis en tu PC.

const track = {
  id: 'terraform', name: 'Terraform paso a paso', lang: 'hcl', color: '#BFD3FF',
  blurb: 'Infraestructura como código: providers, recursos, variables, estado y módulos.',
  levels: { 1: 'Primeros pasos', 2: 'Reutilizable', 3: 'Como en el trabajo' },
};

const challenges = [
  {
    id: 'tf-1', track: 'terraform', level: 1, lesson: 'l-tf-que-es', title: 'El bloque terraform y el provider',
    brief: `Escribe el principio de un proyecto de Terraform que use Docker:
- un bloque **terraform** con **required_providers** que pida el provider **docker** con source **"kreuzwerker/docker"** y version **"~> 3.0"**,
- un bloque **provider "docker"** (en Windows, con host **"npipe:////.//pipe//docker_engine"**).`,
    starter: `terraform {
  # aquí van los providers que necesitas (docker)
}

# provider "docker" { ... }
`,
    solution: `terraform {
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
`,
    checks: [
      [/required_providers\s*\{/, 'required_providers', 'Dentro de terraform { }: required_providers { ... }', 2],
      [/docker\s*=\s*\{[\s\S]*source\s*=\s*"kreuzwerker\/docker"/, 'Source del provider', 'docker = { source = "kreuzwerker/docker" ... }', 2],
      [/version\s*=\s*"~>\s*3\.0"/, 'Versión fijada', 'version = "~> 3.0" (cualquier 3.x)'],
      [/^\s*provider\s+"docker"\s*\{/m, 'Bloque provider', 'provider "docker" { ... }', 2],
      [/host\s*=\s*"npipe:/, 'Conexión con Docker Desktop', 'host = "npipe:////.//pipe//docker_engine"'],
    ],
    hints: ['required_providers lleva un mapa: nombre = { source = ..., version = ... }.', 'Los textos van siempre entre comillas dobles.', '"~> 3.0" significa "la 3.0 o cualquier 3.x posterior, pero no la 4".'],
    learn: ['Bloque terraform', 'Providers'],
    search: ['registry.terraform.io/providers/kreuzwerker/docker'],
  },
  {
    id: 'tf-2', track: 'terraform', level: 1, lesson: 'l-tf-que-es', title: 'El ciclo de Terraform',
    lang: 'bash',
    brief: `Escribe, uno por línea y en orden, los comandos de **terraform** para:
1. preparar la carpeta y descargar los providers,
2. ordenar el formato de los archivos,
3. comprobar que lo escrito es válido,
4. ver qué cambios se harían sin tocar nada,
5. aplicar los cambios,
6. borrar todo lo creado.`,
    starter: `# 1.
# 2.
# 3.
# 4.
# 5.
# 6.
`,
    solution: `terraform init
terraform fmt
terraform validate
terraform plan
terraform apply
terraform destroy
`,
    checks: [
      [/terraform\s+init/, 'init', 'terraform init', 2],
      [/terraform\s+fmt/, 'fmt', 'terraform fmt'],
      [/terraform\s+validate/, 'validate', 'terraform validate'],
      [/terraform\s+plan/, 'plan', 'terraform plan: enseña los cambios sin hacerlos.', 2],
      [/terraform\s+apply/, 'apply', 'terraform apply', 2],
      [/terraform\s+destroy/, 'destroy', 'terraform destroy'],
      [/init[\s\S]*plan[\s\S]*apply[\s\S]*destroy/, 'En el orden correcto', 'init, (fmt, validate), plan, apply y destroy.', 2],
    ],
    hints: ['Son seis palabras: init, fmt, validate, plan, apply, destroy.', 'plan nunca cambia nada: úsalo todo lo que quieras.'],
    learn: ['init, plan, apply, destroy'],
    search: ['developer.hashicorp.com/terraform/cli/commands'],
  },
  {
    id: 'tf-3', track: 'terraform', level: 1, lesson: 'l-tf-que-es', title: 'Tu primer contenedor con Terraform',
    brief: `Con el provider de Docker ya configurado, escribe dos recursos:
- **docker_image** llamado **nginx** con la imagen **"nginx:1.27"**,
- **docker_container** llamado **web**, con name **"web"**, que use la imagen anterior (**docker_image.nginx.image_id**) y un bloque **ports** que lleve el puerto **8080** de tu PC al **80** del contenedor.`,
    starter: `resource "docker_image" "nginx" {
  # name
}

resource "docker_container" "web" {
  # name, image
  # ports { internal ... external ... }
}
`,
    solution: `resource "docker_image" "nginx" {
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
`,
    checks: [
      [/resource\s+"docker_image"\s+"nginx"\s*\{[^}]*name\s*=\s*"nginx:1\.27"/, 'Imagen nginx:1.27', 'name = "nginx:1.27"', 2],
      [/resource\s+"docker_container"\s+"web"/, 'Recurso docker_container web', 'resource "docker_container" "web" { ... }'],
      [/image\s*=\s*docker_image\.nginx\.image_id/, 'Referencias la imagen', 'image = docker_image.nginx.image_id (sin comillas: es una referencia)', 3],
      [/ports\s*\{[^}]*internal\s*=\s*80\b/, 'Puerto interno 80', 'ports {\n  internal = 80\n  external = 8080\n}', 2],
      [/ports\s*\{[^}]*external\s*=\s*8080/, 'Puerto externo 8080', 'external = 8080 es el de tu PC.'],
    ],
    hints: ['Las referencias no llevan comillas: tipo.nombre.atributo.', 'ports es un bloque dentro del recurso: ports { ... } sin "=".', 'En HCL cada atributo va en su propia línea.'],
    learn: ['resource', 'Referencias entre recursos'],
    search: ['registry.terraform.io/providers/kreuzwerker/docker/latest/docs/resources/container'],
  },
  {
    id: 'tf-4', track: 'terraform', level: 2, lesson: 'l-tf-variables', title: 'Variables y outputs',
    brief: `Haz reutilizable tu contenedor:
- una **variable "puerto"** de tipo **number** con valor por defecto **8080**,
- una **variable "nombre"** de tipo **string** sin valor por defecto,
- el contenedor usa **var.nombre** como name y **var.puerto** como puerto externo,
- un **output "url"** con el valor **"http://localhost:\${var.puerto}"**.`,
    starter: `# variable "puerto" { ... }
# variable "nombre" { ... }

resource "docker_container" "web" {
  name  = "web"
  image = docker_image.nginx.image_id

  ports {
    internal = 80
    external = 8080
  }
}

# output "url" { ... }
`,
    solution: `variable "puerto" {
  type    = number
  default = 8080
}

variable "nombre" {
  type = string
}

resource "docker_container" "web" {
  name  = var.nombre
  image = docker_image.nginx.image_id

  ports {
    internal = 80
    external = var.puerto
  }
}

output "url" {
  value = "http://localhost:\${var.puerto}"
}
`,
    checks: [
      [/variable\s+"puerto"\s*\{[^}]*type\s*=\s*number[^}]*default\s*=\s*8080|variable\s+"puerto"\s*\{[^}]*default\s*=\s*8080[^}]*type\s*=\s*number/, 'Variable puerto', 'variable "puerto" {\n  type    = number\n  default = 8080\n}', 2],
      [/variable\s+"nombre"\s*\{[^}]*type\s*=\s*string/, 'Variable nombre', 'variable "nombre" {\n  type = string\n}', 2],
      [/name\s*=\s*var\.nombre/, 'Usas var.nombre', 'name = var.nombre'],
      [/external\s*=\s*var\.puerto/, 'Usas var.puerto', 'external = var.puerto', 2],
      [/output\s+"url"\s*\{[^}]*value\s*=\s*"http:\/\/localhost:\$\{var\.puerto\}"/, 'Output url', 'output "url" {\n  value = "http://localhost:${var.puerto}"\n}', 2],
    ],
    hints: ['Las variables se declaran con variable "nombre" { } y se usan con var.nombre.', '${...} mete un valor dentro de un texto, como las f-strings de Python.'],
    learn: ['variable', 'output', 'Interpolación'],
    search: ['developer.hashicorp.com/terraform/language/values/variables'],
  },
  {
    id: 'tf-5', track: 'terraform', level: 2, lesson: 'l-tf-variables', title: 'El .gitignore de Terraform',
    lang: 'texto',
    brief: `Escribe el **.gitignore** de un proyecto de Terraform para que **no** se suban:
- la carpeta **.terraform/** (providers descargados),
- los archivos de estado (**terraform.tfstate** y sus copias **terraform.tfstate.backup**),
- los archivos **.tfvars** (pueden tener secretos).

Y **no** ignores **.terraform.lock.hcl**: ese sí va a Git.`,
    starter: `# Una ruta o patrón por línea
`,
    solution: `.terraform/
*.tfstate
*.tfstate.*
*.tfvars
crash.log
`,
    checks: [
      [/^\s*(\*\*\/)?\.terraform\/?\s*$/m, 'Ignoras .terraform/', '.terraform/', 2],
      [/^\s*\*\.tfstate\s*$/m, 'Ignoras el estado', '*.tfstate', 3],
      [/^\s*\*\.tfstate\.(\*|backup)\s*$/m, 'Ignoras las copias del estado', '*.tfstate.*'],
      [/^\s*\*\.tfvars\s*$/m, 'Ignoras los .tfvars', '*.tfvars'],
      [/^(?![\s\S]*lock\.hcl)[\s\S]*tfstate/, 'Subes el .terraform.lock.hcl', 'No ignores .terraform.lock.hcl: fija las versiones de los providers.', 2],
    ],
    hints: ['* es "cualquier cosa": *.tfstate son todos los archivos que terminan en .tfstate.', 'El estado puede tener contraseñas: nunca a Git.'],
    learn: ['Estado de Terraform', 'Qué va a Git'],
    search: ['github.com/github/gitignore Terraform.gitignore'],
  },
  {
    id: 'tf-6', track: 'terraform', level: 3, lesson: 'l-tf-modulos', title: 'Varios contenedores con for_each',
    brief: `Crea **un contenedor por cada elemento** de este mapa, sin copiar bloques:
- una **variable "webs"** de tipo **map(number)** con valor por defecto **azul = 8081**, **verde = 8082** y **rojo = 8083**,
- un **docker_container "web"** con **for_each = var.webs**, name **"web-\${each.key}"** y puerto externo **each.value**.`,
    starter: `variable "webs" {
  # type y default
}

resource "docker_container" "web" {
  # for_each
  # name
  image = docker_image.nginx.image_id

  ports {
    internal = 80
    # external
  }
}
`,
    solution: `variable "webs" {
  type = map(number)
  default = {
    azul  = 8081
    verde = 8082
    rojo  = 8083
  }
}

resource "docker_container" "web" {
  for_each = var.webs

  name  = "web-\${each.key}"
  image = docker_image.nginx.image_id

  ports {
    internal = 80
    external = each.value
  }
}
`,
    checks: [
      [/type\s*=\s*map\(number\)/, 'Tipo map(number)', 'type = map(number)'],
      [/default\s*=\s*\{[\s\S]*azul\s*=\s*8081[\s\S]*verde\s*=\s*8082[\s\S]*rojo\s*=\s*8083/, 'Los tres valores', 'default = {\n  azul  = 8081\n  verde = 8082\n  rojo  = 8083\n}', 2],
      [/for_each\s*=\s*var\.webs/, 'for_each sobre la variable', 'for_each = var.webs', 3],
      [/name\s*=\s*"web-\$\{each\.key\}"/, 'Nombre con each.key', 'name = "web-${each.key}"', 2],
      [/external\s*=\s*each\.value/, 'Puerto con each.value', 'external = each.value', 2],
    ],
    hints: ['Un mapa se escribe entre llaves con clave = valor, uno por línea.', 'each.key es la clave (azul) y each.value el valor (8081).'],
    learn: ['for_each', 'each.key y each.value'],
    search: ['developer.hashicorp.com/terraform/language/meta-arguments/for_each'],
  },
  {
    id: 'tf-7', track: 'terraform', level: 3, lesson: 'l-tf-modulos', title: 'Un bucket S3 seguro',
    brief: `Ahora en AWS. Escribe:
- un **provider "aws"** con la región en **var.region**,
- un **aws_s3_bucket "fotos"** con bucket **var.nombre_bucket** y la etiqueta **proyecto = "forja"**,
- un **aws_s3_bucket_public_access_block "fotos"** que apunte al bucket (**aws_s3_bucket.fotos.id**) con las **cuatro** opciones de bloqueo a **true**.

(Las variables puedes darlas por declaradas.)`,
    starter: `# provider "aws" { ... }

# resource "aws_s3_bucket" "fotos" { ... }

# resource "aws_s3_bucket_public_access_block" "fotos" { ... }
`,
    solution: `provider "aws" {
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
`,
    checks: [
      [/provider\s+"aws"\s*\{[^}]*region\s*=\s*var\.region/, 'Provider aws con región variable', 'provider "aws" {\n  region = var.region\n}', 2],
      [/resource\s+"aws_s3_bucket"\s+"fotos"\s*\{[\s\S]*?bucket\s*=\s*var\.nombre_bucket/, 'Bucket con nombre variable', 'bucket = var.nombre_bucket', 2],
      [/tags\s*=\s*\{[^}]*proyecto\s*=\s*"forja"/, 'Etiqueta proyecto', 'tags = {\n  proyecto = "forja"\n}'],
      [/resource\s+"aws_s3_bucket_public_access_block"\s+"fotos"[\s\S]*bucket\s*=\s*aws_s3_bucket\.fotos\.id/, 'Bloqueo apuntando al bucket', 'bucket = aws_s3_bucket.fotos.id', 2],
      [todas('block_public_acls\\s*=\\s*true', 'block_public_policy\\s*=\\s*true', 'ignore_public_acls\\s*=\\s*true', 'restrict_public_buckets\\s*=\\s*true'), 'Las cuatro opciones a true', 'block_public_acls, block_public_policy, ignore_public_acls y restrict_public_buckets = true', 3],
    ],
    hints: ['Es lo mismo que con Docker: provider, y recursos que se referencian.', 'El bloqueo de acceso público es un recurso aparte que apunta al bucket.'],
    learn: ['Provider de AWS', 'Buckets seguros'],
    search: ['registry.terraform.io/providers/hashicorp/aws/latest/docs/resources/s3_bucket_public_access_block'],
  },
  {
    id: 'tf-8', track: 'terraform', level: 3, lesson: 'l-tf-modulos', title: 'Estado remoto y un módulo',
    brief: `Prepara el proyecto para trabajar en equipo:
1. en el bloque **terraform**, un **backend "s3"** con bucket **"forja-estado-terraform"**, key **"web/terraform.tfstate"**, region **"eu-west-1"** y **use_lockfile = true**;
2. un **module "web"** con source **"./modulos/web"** que reciba **nombre = "tiempo"** y **puerto = 8081**;
3. un **output "url_web"** con el valor **module.web.url**.`,
    starter: `terraform {
  # aquí va el backend remoto
}

# module "web" { ... }

# output "url_web" { ... }
`,
    solution: `terraform {
  backend "s3" {
    bucket       = "forja-estado-terraform"
    key          = "web/terraform.tfstate"
    region       = "eu-west-1"
    use_lockfile = true
  }
}

module "web" {
  source = "./modulos/web"

  nombre = "tiempo"
  puerto = 8081
}

output "url_web" {
  value = module.web.url
}
`,
    checks: [
      [/backend\s+"s3"\s*\{/, 'Backend s3', 'terraform {\n  backend "s3" { ... }\n}', 2],
      [/bucket\s*=\s*"forja-estado-terraform"[\s\S]*key\s*=\s*"web\/terraform\.tfstate"|key\s*=\s*"web\/terraform\.tfstate"[\s\S]*bucket\s*=\s*"forja-estado-terraform"/, 'Bucket y key del estado', 'bucket = "forja-estado-terraform"\nkey    = "web/terraform.tfstate"', 2],
      [/use_lockfile\s*=\s*true/, 'Bloqueo del estado', 'use_lockfile = true evita que dos personas hagan apply a la vez.', 2],
      [/module\s+"web"\s*\{[^}]*source\s*=\s*"\.\/modulos\/web"/, 'Módulo con source local', 'module "web" {\n  source = "./modulos/web"\n  ...\n}', 2],
      [/module\s+"web"\s*\{[^}]*nombre\s*=\s*"tiempo"[^}]*puerto\s*=\s*8081|module\s+"web"\s*\{[^}]*puerto\s*=\s*8081[^}]*nombre\s*=\s*"tiempo"/, 'Le pasas las variables', 'nombre = "tiempo"\npuerto = 8081'],
      [/output\s+"url_web"\s*\{[^}]*value\s*=\s*module\.web\.url/, 'Output del módulo', 'value = module.web.url'],
    ],
    hints: ['El backend va dentro del bloque terraform.', 'Un módulo se usa como una función: source y sus variables.', 'Los outputs de un módulo se leen con module.nombre.output.'],
    learn: ['Backend remoto', 'Bloqueo del estado', 'Módulos'],
    search: ['developer.hashicorp.com/terraform/language/settings/backends/s3', 'developer.hashicorp.com/terraform/language/modules'],
  },
];

// Pasa si el texto contiene todas las expresiones (en cualquier orden).
function todas(...ps) { return new RegExp('^' + ps.map((p) => `(?=[\\s\\S]*(?:${p}))`).join(''), 'i'); }

module.exports = { track, challenges };
