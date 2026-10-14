// El recorrido "Mira → Entiende → Practica guiado" de Terraform paso a paso (tf-1 a tf-8).
// Todo usa un ejemplo PARECIDO al reto (otros nombres y valores), nunca su solución.

module.exports = {
  'tf-1': {
    corto: 'Terraform y su provider',
    min: 7,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: el plano y el instalador',
        codigo: `# Escribes un plano:
#   "quiero un servidor y una base de datos"

# Terraform lo compara con lo que hay
# y construye lo que falta.`,
        subtitulos: [
          'Terraform crea infraestructura a partir de archivos de texto. Esos archivos terminan en .tf.',
          'En vez de hacer clics en una web, escribes cómo debe quedar todo.',
          'Se guarda en Git, se revisa y se puede repetir igual.',
        ],
      },
      {
        titulo: 'Pedir el traductor',
        codigo: `terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}`,
        subtitulos: [
          'Terraform no sabe hablar con nada por sí solo: necesita un provider, que es un plugin.',
          'En el bloque terraform, dentro de required_providers, dices cuáles necesitas.',
          'source es de dónde se descarga y version, cuál quieres.',
          'Los bloques usan llaves y los textos van entre comillas dobles.',
        ],
      },
      {
        titulo: 'Configurarlo',
        codigo: `provider "aws" {
  region = "eu-west-1"
}

# "~> 5.0"  ->  5.0, 5.1, 5.20...  pero no 6.0`,
        subtitulos: [
          'El bloque provider dice cómo conectarse. Va aparte, fuera del bloque terraform.',
          'Cada provider tiene sus propios ajustes. El de AWS pide la región; el de Docker, la dirección del motor.',
          'El símbolo ~> admite las versiones nuevas dentro de la misma serie, pero no la siguiente.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `terraform {
  provider "aws" { }      # mal: no va aquí
}

terraform {
  required_providers { }  # bien: aquí se piden
}
provider "aws" { }        # bien: aquí se configura`,
        subtitulos: [
          'El error más común: mezclar pedir el provider con configurarlo.',
          'Se pide dentro de terraform y se configura fuera.',
          'En el trabajo la versión se fija siempre, para que una actualización no rompa nada por sorpresa.',
        ],
      },
    ],
    traza: {
      codigo: `terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}
provider "aws" {
  region = "eu-west-1"
}`,
      titulo: 'Léelo como lo lee Terraform',
      pasos: [
        { l: 2, m: [['necesita', 'providers']], nota: 'Terraform mira primero qué plugins hacen falta.' },
        { l: 4, m: [['provider', 'aws'], ['origen', 'hashicorp/aws']], nota: 'source le dice de dónde descargarlo.' },
        { l: 5, m: [['provider', 'aws'], ['versión', '5.x']], nota: 'Aceptará cualquier 5 pero nunca la 6.' },
        { l: 9, m: [['configurando', 'aws']], nota: 'Después configura ese provider.' },
        { l: 10, m: [['región', 'eu-west-1']], nota: 'Todo lo que cree con AWS irá a esa región, salvo que digas otra cosa.' },
      ],
    },
    quiz: {
      pregunta: 'Con version = "~> 3.0", ¿cuál de estas versiones se puede usar?',
      opciones: ['2.9', '3.6', '4.0'],
      correcta: 1,
      porque: [
        'Es anterior a la 3.0, así que queda fuera.',
        'Eso es. Es de la serie 3 y no es anterior a la 3.0.',
        'La 4.0 es de la serie siguiente y puede traer cambios que rompen.',
      ],
    },
    guiado: {
      enunciado: 'Completa el principio de un proyecto que usa el provider **random** (source **hashicorp/random**, serie 3 desde la 3.6).',
      codigo: `___ {
  ___ {
    random = {
      ___  = "hashicorp/random"
      ___ = "~> 3.6"
    }
  }
}

___ "random" {
}`,
      huecos: [
        { ok: ['terraform'], pista: 'El bloque de ajustes del proyecto se llama como la herramienta.' },
        { ok: ['required_providers'], pista: 'Dos palabras en inglés unidas con guion bajo: providers requeridos.' },
        { ok: ['source'], pista: '"Origen" en inglés.' },
        { ok: ['version'], pista: 'La palabra para la versión, sin tilde.' },
        { ok: ['provider'], pista: 'El bloque que configura un plugin.' },
      ],
    },
  },

  'tf-2': {
    corto: 'El ciclo de trabajo',
    min: 6,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: una obra por etapas',
        codigo: `# 1. Traer las herramientas
# 2. Ordenar y revisar el plano
# 3. Ver el presupuesto de cambios
# 4. Construir
# 5. Derribar cuando ya no haga falta`,
        subtitulos: [
          'Con Terraform siempre se sigue el mismo recorrido, como en una obra.',
          'Primero se prepara, luego se revisa, se mira lo que pasaría y solo entonces se construye.',
          'Cada etapa es un comando que empieza por la palabra terraform.',
        ],
      },
      {
        titulo: 'Preparar y revisar',
        codigo: `terraform init -upgrade    # baja los providers (versiones nuevas)
terraform fmt -check       # ¿está bien alineado?
terraform validate -json   # ¿tiene sentido lo escrito?`,
        subtitulos: [
          'init prepara la carpeta y descarga los providers. Va antes que lo demás.',
          'fmt alinea y ordena el formato de tus archivos.',
          'validate comprueba que lo escrito es válido, sin tocar la nube.',
          'Lo que empieza por guion son opciones extra: sin ellas, el comando hace lo básico.',
        ],
      },
      {
        titulo: 'Mirar, construir y derribar',
        codigo: `terraform plan -out=cambios     # qué cambiaría
terraform apply cambios         # hazlo

terraform destroy -auto-approve # bórralo sin preguntar`,
        subtitulos: [
          'plan enseña lo que se crearía, cambiaría o borraría. No toca nada.',
          'apply hace los cambios. Si no le das un plan guardado, te pide confirmación.',
          'destroy borra todo lo que este proyecto creó.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: aplicar a ciegas
#   apply  ->  "yes"  sin leer

# bien:
#   plan  ->  leer  ->  apply`,
        subtitulos: [
          'El error más común: aplicar sin leer el plan.',
          'Si ves que dice destroy y no lo esperabas, para ahí.',
          'En el trabajo, el plan se revisa en el pull request antes de que nadie aplique.',
        ],
      },
    ],
    traza: {
      codigo: `# preparar
terraform init -upgrade
# mirar
terraform plan -out=cambios
# construir
terraform apply cambios`,
      titulo: 'Un día de trabajo',
      pasos: [
        { l: 2, m: [['providers', 'descargados']], s: 'Terraform has been successfully initialized!', nota: 'La carpeta queda preparada.' },
        { l: 4, m: [['cambios previstos', '2 crear'], ['infraestructura', 'sin tocar']], s: 'Plan: 2 to add, 0 to change, 0 to destroy.', nota: 'Solo informa. Lees la lista con calma.' },
        { l: 6, m: [['creados', '2']], s: 'Apply complete! Resources: 2 added, 0 changed, 0 destroyed.', nota: 'Ahora sí: construye exactamente lo que viste en el plan.' },
      ],
    },
    quiz: {
      pregunta: '¿Cuál de estos comandos enseña los cambios sin hacerlos?',
      opciones: ['terraform apply', 'terraform plan', 'terraform destroy'],
      correcta: 1,
      porque: [
        'apply sí hace los cambios.',
        'Eso es. Puedes ejecutar plan todas las veces que quieras.',
        'destroy borra lo creado, después de pedir confirmación.',
      ],
    },
    guiado: {
      enunciado: 'Un compañero quiere probar un proyecto y luego limpiarlo. Completa cada comando según su comentario.',
      codigo: `terraform ___ -upgrade     # descargar los providers
terraform ___ -check       # revisar el formato
terraform ___ -json        # comprobar que es válido
terraform ___ -out=prueba  # ver los cambios
terraform ___ prueba       # hacerlos
terraform ___ -auto-approve  # borrarlo todo`,
      huecos: [
        { ok: ['init'], pista: 'Abreviatura de "inicializar".' },
        { ok: ['fmt'], pista: 'Tres letras: la abreviatura de "format".' },
        { ok: ['validate'], pista: '"Validar" en inglés.' },
        { ok: ['plan'], pista: 'La palabra para el plan de cambios.' },
        { ok: ['apply'], pista: '"Aplicar" en inglés.' },
        { ok: ['destroy'], pista: '"Destruir" en inglés.' },
      ],
    },
  },

  'tf-3': {
    corto: 'Recursos y referencias',
    min: 7,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: cada cosa, una ficha',
        codigo: `resource "TIPO" "NOMBRE" {
  atributo = valor
}`,
        subtitulos: [
          'Cada cosa que Terraform crea se describe con un bloque resource.',
          'Lleva dos nombres entre comillas: el tipo, que lo pone el provider, y el nombre que tú eliges.',
          'Dentro van los atributos, uno por línea, con un signo igual.',
        ],
      },
      {
        titulo: 'Imagen y contenedor',
        codigo: `resource "docker_image" "redis" {
  name = "redis:7.4"
}

resource "docker_container" "memoria" {
  name  = "memoria"
  image = docker_image.redis.image_id
}`,
        subtitulos: [
          'docker_image descarga una imagen. docker_container arranca un contenedor.',
          'Para usar la imagen se escribe tipo, punto, nombre, punto, atributo.',
          'Eso es una referencia: va sin comillas.',
          'Gracias a la referencia, Terraform sabe que primero va la imagen.',
        ],
      },
      {
        titulo: 'Abrir puertos',
        codigo: `  ports {
    internal = 6379   # dentro del contenedor
    external = 6380   # en tu PC
  }`,
        subtitulos: [
          'ports es un bloque dentro del contenedor. Lleva llaves y no lleva signo igual.',
          'internal es el puerto donde escucha el programa.',
          'external es el puerto por el que entras desde tu PC.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `image = "docker_image.redis.image_id"  # mal
image = docker_image.redis.image_id    # bien`,
        subtitulos: [
          'El error más común: poner la referencia entre comillas.',
          'Con comillas es un simple texto, y Docker buscaría una imagen con ese nombre raro.',
          'Otro clásico: cruzar internal con external.',
        ],
      },
    ],
    traza: {
      codigo: `resource "docker_image" "redis" {
  name = "redis:7.4"
}
resource "docker_container" "memoria" {
  name  = "memoria"
  image = docker_image.redis.image_id
  ports {
    internal = 6379
    external = 6380
  }
}`,
      titulo: 'En qué orden lo construye',
      pasos: [
        { l: 6, m: [['dependencia', 'contenedor necesita imagen']], nota: 'Terraform lee todo, ve la referencia y decide el orden.' },
        { l: 2, m: [['imagen', 'redis:7.4']], nota: 'Primero descarga la imagen.' },
        { l: 5, m: [['imagen', 'redis:7.4'], ['contenedor', 'memoria']], nota: 'Después crea el contenedor con su nombre.' },
        { l: 9, m: [['contenedor', 'memoria'], ['puertos', '6380 -> 6379']], nota: 'Lo que llegue al 6380 de tu PC entra al 6379 del contenedor.' },
        { l: null, m: [['creados', '2']], s: 'Apply complete! Resources: 2 added, 0 changed, 0 destroyed.', nota: 'Los dos recursos existen.' },
      ],
    },
    quiz: {
      pregunta: 'En ports, ¿qué es external?',
      opciones: ['El puerto dentro del contenedor', 'El puerto en tu PC', 'El nombre de la imagen'],
      correcta: 1,
      porque: [
        'Ese es internal.',
        'Eso es. Por external entras desde fuera.',
        'La imagen se indica con el atributo image.',
      ],
    },
    guiado: {
      enunciado: 'Completa: una imagen **httpd:2.4** y un contenedor **cartel** que la usa, visible en el puerto **9000** de tu PC (el programa escucha en el 80).',
      codigo: `___ "docker_image" "apache" {
  name = "httpd:2.4"
}

resource "___" "cartel" {
  name  = "cartel"
  image = docker_image.___.image_id

  ___ {
    internal = ___
    external = ___
  }
}`,
      huecos: [
        { ok: ['resource'], pista: 'La palabra que declara algo que se va a crear.' },
        { ok: ['docker_container'], pista: 'El tipo de recurso que es un contenedor de Docker, con guion bajo.' },
        { ok: ['apache'], pista: 'El nombre que se le dio al recurso de la imagen.' },
        { ok: ['ports'], pista: 'El bloque de puertos, en plural.' },
        { ok: ['80'], pista: 'Dentro del contenedor escucha en...' },
        { ok: ['9000'], pista: 'El puerto de tu PC.' },
      ],
    },
  },

  'tf-4': {
    corto: 'Variables y outputs',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: un formulario',
        codigo: `# entrada          proyecto           salida
#
# variables  ->    recursos    ->    outputs
# "¿qué puerto?"                     "tu dirección"`,
        subtitulos: [
          'Si escribes los valores fijos, el proyecto solo sirve para un caso.',
          'Las variables son los huecos que se rellenan desde fuera.',
          'Los outputs son datos que Terraform te enseña al terminar.',
        ],
      },
      {
        titulo: 'Declarar variables',
        codigo: `variable "puerto_cache" {
  type    = number
  default = 6380
}

variable "alias" {
  type = string
}`,
        subtitulos: [
          'type dice qué clase de dato es: number es un número y string, un texto.',
          'default es el valor que se usa si nadie dice otro.',
          'Sin default, la variable es obligatoria: Terraform te la pregunta.',
        ],
      },
      {
        titulo: 'Usarlas y sacar un resultado',
        codigo: `  name     = var.alias
  external = var.puerto_cache

output "direccion" {
  value = "redis://localhost:\${var.puerto_cache}"
}`,
        subtitulos: [
          'Una variable se usa escribiendo var, punto y su nombre. Sin comillas.',
          'Para meterla dentro de un texto se usa signo de dólar y llaves.',
          'output muestra su value al terminar apply.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `name = "var.alias"      # mal: es un texto
name = var.alias        # bien

value = "localhost:var.puerto_cache"      # mal
value = "localhost:\${var.puerto_cache}"   # bien`,
        subtitulos: [
          'El error más común: poner comillas a una variable.',
          'Y dentro de un texto, sin el signo de dólar y las llaves no se sustituye.',
          'En el trabajo, el mismo código sirve para pruebas y producción cambiando las variables.',
        ],
      },
    ],
    traza: {
      codigo: `variable "puerto_cache" {
  type    = number
  default = 6380
}
resource "docker_container" "memoria" {
  name  = "memoria"
  image = docker_image.redis.image_id
  ports {
    internal = 6379
    external = var.puerto_cache
  }
}
output "direccion" {
  value = "redis://localhost:\${var.puerto_cache}"
}`,
      titulo: 'Sigue el valor',
      pasos: [
        { l: 3, m: [['var.puerto_cache', '6380']], nota: 'Nadie ha dado otro valor, así que usa el de default.' },
        { l: 10, m: [['var.puerto_cache', '6380'], ['external', '6380']], nota: 'El contenedor coge el puerto de la variable.' },
        { l: 14, m: [['direccion', 'redis://localhost:6380']], nota: 'El texto se completa con el valor.' },
        { l: null, m: [['direccion', 'redis://localhost:6380']], s: 'Outputs:\\n\\ndireccion = "redis://localhost:6380"', nota: 'Al terminar apply lo enseña.' },
      ],
    },
    quiz: {
      pregunta: '¿Qué pasa con una variable que no tiene default y a la que nadie da valor?',
      opciones: ['Vale 0', 'Terraform pide el valor', 'Se ignora el recurso'],
      correcta: 1,
      porque: [
        'Terraform no inventa valores.',
        'Eso es. Te lo pregunta en la terminal, o da error si no puede preguntar.',
        'No se salta nada: sin el valor no puede seguir.',
      ],
    },
    guiado: {
      enunciado: 'Completa: variable **copias** (número, por defecto 2), variable **equipo** (texto, obligatoria) y un output **aviso** que diga "equipo-" seguido del equipo.',
      codigo: `___ "copias" {
  type    = ___
  ___ = 2
}

variable "equipo" {
  type = ___
}

___ "aviso" {
  value = "equipo-___"
}`,
      huecos: [
        { ok: ['variable'], pista: 'La palabra que declara un dato de entrada.' },
        { ok: ['number'], pista: 'El tipo para números, en inglés.' },
        { ok: ['default'], pista: 'La palabra para "valor por defecto".' },
        { ok: ['string'], pista: 'El tipo para textos.' },
        { ok: ['output'], pista: 'La palabra que declara un dato de salida.' },
        { ok: ['\${var.equipo}'], pista: 'Signo de dólar, llave, var, punto, el nombre de la variable y llave.' },
      ],
    },
  },

  'tf-5': {
    corto: 'Qué no va a Git',
    min: 5,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: lo que no se sube',
        codigo: `mi-proyecto/
  main.tf               # tu código: se sube
  .terraform.lock.hcl   # versiones: se sube
  .terraform/           # descargas: no
  terraform.tfstate     # estado: no
  prod.tfvars           # valores secretos: no`,
        subtitulos: [
          'Un archivo .gitignore es la lista de lo que Git debe pasar por alto.',
          'La carpeta .terraform tiene los providers descargados: pesa mucho y se baja con init.',
          'El estado es la memoria de Terraform y puede llevar contraseñas escritas.',
          'Los .tfvars guardan valores de variables, a veces secretos.',
        ],
      },
      {
        titulo: 'Cómo se escriben los patrones',
        codigo: `cache/          # una carpeta entera
nota.txt        # un archivo concreto
*.log           # todo lo que termina en .log
*.log.*         # y lo que sigue: app.log.1`,
        subtitulos: [
          'Cada línea es un patrón.',
          'Una barra al final indica que es una carpeta.',
          'El asterisco significa cualquier cosa.',
          'Con dos asteriscos también pillas copias que añaden algo detrás.',
        ],
      },
      {
        titulo: 'Lo que sí se sube',
        codigo: `# Se sube:
#   main.tf
#   variables.tf
#   .terraform.lock.hcl

# No se sube lo que se puede regenerar
# o lo que es secreto.`,
        subtitulos: [
          'El archivo .terraform.lock.hcl anota las versiones exactas de los providers.',
          'Se sube para que todo el equipo use las mismas.',
          'Ojo: su nombre se parece a la carpeta .terraform, pero es un archivo aparte.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `.terraform*    # mal: también oculta el .lock.hcl
cache*         # (como esto: pilla de más)

cache/         # bien: solo la carpeta`,
        subtitulos: [
          'El error más común: un patrón demasiado ancho que se lleva el archivo de versiones.',
          'Otro: subir el estado una sola vez. Aunque lo borres, queda en el historial de Git.',
          'Si pasa, hay que cambiar las contraseñas que iban dentro.',
        ],
      },
    ],
    traza: {
      codigo: `cache/
*.log
*.log.*
secreto.env`,
      titulo: 'Lo que Git decide con cada archivo',
      ayuda: 'Avanza y mira qué archivos atrapa cada línea.',
      rotulo: 'Qué pasa',
      pasos: [
        { l: 1, m: [['cache/datos.bin', 'ignorado']], nota: 'Todo lo que esté dentro de la carpeta cache queda fuera.' },
        { l: 2, m: [['app.log', 'ignorado'], ['errores.log', 'ignorado']], nota: 'El asterisco vale por cualquier nombre.' },
        { l: 3, m: [['app.log.1', 'ignorado'], ['app.log.viejo', 'ignorado']], nota: 'La línea anterior no los atrapaba, porque no terminan en .log.' },
        { l: 4, m: [['secreto.env', 'ignorado']], nota: 'Un nombre escrito tal cual atrapa ese archivo.' },
        { l: null, m: [['main.tf', 'se sube'], ['app.lock', 'se sube']], nota: 'Lo que no encaja con ninguna línea se sube.' },
      ],
    },
    quiz: {
      pregunta: '¿Cuál de estos archivos de Terraform SÍ se sube a Git?',
      opciones: ['terraform.tfstate', '.terraform.lock.hcl', 'claves.tfvars'],
      correcta: 1,
      porque: [
        'El estado puede contener contraseñas y se guarda aparte.',
        'Eso es. Fija las versiones de los providers para todo el equipo.',
        'Los .tfvars pueden tener secretos.',
      ],
    },
    guiado: {
      enunciado: 'Completa este .gitignore de otro proyecto: ignora la carpeta **temporal**, todos los archivos que terminan en **.zip**, las copias tipo **datos.db.1** y cualquier archivo **.pem** (claves).',
      codigo: `temporal___
___.zip
*.db.___
*___`,
      huecos: [
        { ok: ['/'], pista: 'El símbolo que marca que es una carpeta.' },
        { ok: ['*'], pista: 'El símbolo que significa "cualquier cosa".' },
        { ok: ['*'], pista: 'Detrás de .db. puede venir cualquier cosa.' },
        { ok: ['.pem'], pista: 'La terminación de los archivos de claves, con su punto.' },
      ],
    },
  },
};
