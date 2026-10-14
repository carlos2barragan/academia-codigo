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
};
