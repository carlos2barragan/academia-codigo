// El recorrido "Mira → Entiende → Practica guiado" de los retos de la nube (cl-1 a cl-10).
// Los ejemplos son PARECIDOS al reto (otras apps, nombres y regiones), nunca su solución.
// El formato está en FORMATO.md. cl-4 es Python y se ejecuta de verdad; el resto lleva los pasos a mano.

module.exports = {
  'cl-1': {
    corto: 'IaaS, PaaS, SaaS, serverless',
    min: 6,
    video: [
      {
        titulo: 'La idea: cuánto te dan hecho',
        codigo: `IaaS        ->  te dan la cocina vacía; cocinas tú
PaaS        ->  pizza congelada: solo la horneas
SaaS        ->  pizza a domicilio: solo comes
serverless  ->  por porción: pagas cuando muerdes`,
        subtitulos: [
          'La nube es alquilar ordenadores y programas de otra empresa.',
          'Lo que cambia entre estos cuatro es cuánto trabajo haces tú.',
          'IaaS viene de "infraestructura", PaaS de "plataforma" y SaaS de "software".',
        ],
      },
      {
        titulo: 'IaaS y PaaS: tu código',
        codigo: `IaaS:  máquina vacía -> instalas sistema, lenguaje y app
PaaS:  subes tu código -> la plataforma lo ejecuta`,
        subtitulos: [
          'En IaaS alquilas una máquina. Instalar, actualizar y vigilar es cosa tuya.',
          'En PaaS no ves la máquina: entregas el código y la plataforma hace lo demás.',
          'Ejemplos de PaaS: Azure App Service, Heroku o Render.',
        ],
      },
      {
        titulo: 'SaaS y serverless',
        codigo: `SaaS:        Slack, Zoom  -> entras y lo usas
serverless:  llega un evento -> corre tu función -> termina`,
        subtitulos: [
          'SaaS es un programa terminado que usas por internet. No programas nada.',
          'Serverless: escribes una función suelta que despierta cuando pasa algo.',
          'Ese "algo" se llama evento: un pago, un registro, una hora del día.',
          'Pagas por cada ejecución. Si nadie la llama, casi no cuesta.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `"Serverless = no hay servidores"       # mal
"Serverless = no los gestionas tú"     # bien`,
        subtitulos: [
          'El error más común: pensar que en serverless no hay servidores.',
          'Los hay, pero los cuida la nube y no los ves.',
          'Para distinguir PaaS de serverless: PaaS mantiene tu app encendida; la función solo corre cuando la llaman.',
        ],
      },
    ],
    traza: {
      codigo: `Zoom para las reuniones del equipo
Un servidor vacío alquilado por horas
Subir tu API a Render sin tocar máquinas
Una función que manda un correo al registrarse alguien`,
      titulo: 'Clasifica como en una entrevista',
      ayuda: 'Pregúntate en cada caso: ¿qué hago yo y qué me dan hecho?',
      rotulo: 'Clasificación',
      pasos: [
        { l: 1, m: [['Zoom', 'SaaS']], nota: 'Es un programa terminado: solo lo usas.' },
        { l: 2, m: [['Zoom', 'SaaS'], ['servidor vacío', 'IaaS']], nota: 'Te dan la máquina pelada: todo lo demás lo instalas tú.' },
        { l: 3, m: [['servidor vacío', 'IaaS'], ['API en Render', 'PaaS']], nota: 'Pones el código; la plataforma pone y cuida lo demás.' },
        { l: 4, m: [['API en Render', 'PaaS'], ['función del correo', 'serverless']], nota: 'Una función que solo corre cuando ocurre un evento.' },
        { l: null, m: [['pista clave', 'cuanto más haces tú, más cerca de IaaS']], nota: 'Con esa pregunta puedes clasificar cualquier caso.' },
      ],
    },
    quiz: {
      pregunta: 'Tu clase usa una web para hacer cuestionarios, sin programar ni instalar nada. ¿Qué es para vosotros?',
      opciones: ['SaaS', 'IaaS', 'PaaS'],
      correcta: 0,
      porque: [
        'Eso es. Es un programa terminado que se usa por internet.',
        'En IaaS tendríais una máquina que configurar.',
        'En PaaS subiríais vuestro propio código.',
      ],
    },
    guiado: {
      enunciado: 'Escribe la sigla o la palabra de cada caso: **IaaS**, **PaaS**, **SaaS** o **serverless**.',
      codigo: `Usar una web de videollamadas          -> ___
Alquilar una máquina y montarlo todo   -> ___
Entregar tu código y olvidarte         -> ___
Código que solo corre con un evento    -> ___`,
      huecos: [
        { ok: ['SaaS', 'saas'], pista: 'El programa ya viene terminado.' },
        { ok: ['IaaS', 'iaas'], pista: 'Solo te dan la infraestructura.' },
        { ok: ['PaaS', 'paas'], pista: 'Una plataforma para tu código.' },
        { ok: ['serverless', 'Serverless', 'FaaS'], pista: '"Sin servidor", en inglés.' },
      ],
    },
  },

  'cl-2': {
    corto: 'Las tres nubes',
    min: 8,
    video: [
      {
        titulo: 'La idea: mismo aparato, otra marca',
        codigo: `Contenedores sin cuidar servidores:
  Amazon     -> ECS con Fargate
  Microsoft  -> Container Apps
  Google     -> Cloud Run`,
        subtitulos: [
          'AWS es de Amazon, Azure de Microsoft y Google Cloud de Google.',
          'Las tres venden las mismas piezas con nombres distintos.',
          'Es como las cocinas de tres marcas: cambia el nombre, no para qué sirven.',
        ],
      },
      {
        titulo: 'AWS: siglas y nombres propios',
        codigo: `EC2     # Elastic Compute Cloud: alquilar un ordenador
S3      # Simple Storage Service: guardar archivos
Lambda  # ejecutar una función cuando pasa algo
RDS     # Relational Database Service: base de datos con tablas`,
        subtitulos: [
          'AWS usa nombres cortos. Ayuda saber de qué palabras salen.',
          'Guardar archivos sueltos se llama "almacenamiento de objetos".',
          '"Gestionada" quiere decir que la nube hace las copias y las actualizaciones.',
        ],
      },
      {
        titulo: 'Azure y Google: dicen lo que hacen',
        codigo: `Azure                      Google
Virtual Machines           Compute Engine
Blob Storage               Cloud Storage
Azure Functions            Cloud Functions
Azure SQL                  Cloud SQL`,
        subtitulos: [
          'Cada fila es la misma pieza: ordenadores, archivos, funciones y base de datos.',
          'Azure suele poner el nombre en inglés llano, a veces con "Azure" delante.',
          'Google suele empezar por "Cloud". Blob significa "un bulto de datos".',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `"Cloud Storage" es de Google
"Blob Storage"  es de Azure
"S3"            es de AWS`,
        subtitulos: [
          'El error más común: cruzar nombres de una nube con otra.',
          'Truco: "Cloud algo" suele ser de Google; "Azure algo", de Microsoft.',
          'Aprende una nube a fondo y traduce las otras dos.',
        ],
      },
    ],
    traza: {
      codigo: `Base de datos NoSQL (muchos datos sencillos)
  AWS:    DynamoDB
  Azure:  Cosmos DB
  Google: Firestore`,
      titulo: 'Otra fila, para ver cómo se traduce',
      rotulo: 'Equivalencias',
      pasos: [
        { l: 1, m: [['pieza', 'base de datos NoSQL']], nota: 'Primero piensa en la pieza, no en la marca.' },
        { l: 2, m: [['pieza', 'base de datos NoSQL'], ['AWS', 'DynamoDB']], nota: 'Amazon le pone su nombre propio.' },
        { l: 3, m: [['AWS', 'DynamoDB'], ['Azure', 'Cosmos DB']], nota: 'Microsoft, otro nombre para lo mismo.' },
        { l: 4, m: [['AWS', 'DynamoDB'], ['Azure', 'Cosmos DB'], ['Google', 'Firestore']], nota: 'Y Google el suyo. En una entrevista se contesta así, por filas.' },
        { l: null, m: [['método', 'pieza primero, nombres después']], nota: 'Haz lo mismo con ordenadores, archivos, funciones y SQL.' },
      ],
    },
    quiz: {
      pregunta: 'Una empresa usa Azure y quiere guardar vídeos sueltos. ¿Qué servicio le toca?',
      opciones: ['Cloud Storage', 'Blob Storage', 'S3'],
      correcta: 1,
      porque: [
        'Cloud Storage es el de Google.',
        'Eso es. En Azure los archivos van en Blob Storage.',
        'S3 es el de AWS.',
      ],
    },
    guiado: {
      enunciado: 'Completa la ficha de una empresa que usa **Google Cloud** para casi todo y **AWS** para sus archivos.',
      codigo: `Ordenador alquilado (Google):  Compute ___
Base de datos con tablas:      Cloud ___
Función que reacciona (AWS):   ___
Archivos (AWS):                ___`,
      huecos: [
        { ok: ['Engine', 'engine'], pista: '"Motor" en inglés.' },
        { ok: ['SQL', 'sql'], pista: 'El lenguaje de las bases de datos con tablas.' },
        { ok: ['Lambda', 'lambda'], pista: 'Se llama como una letra griega.' },
        { ok: ['S3', 's3'], pista: 'Una letra y un número: Simple Storage Service.' },
      ],
    },
  },

  'cl-3': {
    corto: 'Elegir el servicio',
    min: 8,
    video: [
      {
        titulo: 'La idea: primero la necesidad',
        codigo: `¿Son archivos?               -> almacenamiento de objetos
¿Son tablas relacionadas?    -> base de datos SQL
¿Tarea corta tras un aviso?  -> función
¿Programa con Dockerfile?    -> contenedor gestionado`,
        subtitulos: [
          'No empieces por el nombre del servicio, sino por lo que necesitas.',
          'Cuatro preguntas resuelven casi todas las apps sencillas.',
          'Después traduces la respuesta a la nube que hayas elegido.',
        ],
      },
      {
        titulo: 'Archivos y eventos',
        codigo: `App de podcasts en Google Cloud:
  los audios -> Cloud Storage
  llega un audio -> se avisa a una función -> calcula su duración`,
        subtitulos: [
          'Los archivos no se meten en la base de datos: van al almacén de objetos.',
          'El almacén puede avisar cada vez que llega un archivo. Ese aviso es un evento.',
          'La función se despierta, hace su tarea y se apaga.',
        ],
      },
      {
        titulo: 'Decir el porqué',
        codigo: `Cuentas y suscripciones -> Cloud SQL
  porque son tablas que se relacionan.

El programa web (tiene Dockerfile) -> Cloud Run
  porque no quiero cuidar servidores.`,
        subtitulos: [
          'En una entrevista, el nombre solo vale la mitad.',
          'Añade siempre la razón: "porque…".',
          'Gestionado significa que la nube hace el mantenimiento por ti.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal
Una máquina virtual para todo: archivos, datos y programa.

# bien
Cada cosa en el servicio hecho para ella.`,
        subtitulos: [
          'El error más común: meterlo todo en una sola máquina.',
          'Si la máquina se rompe, pierdes los archivos, los datos y la web a la vez.',
          'Además, te toca actualizarla y vigilarla a ti.',
        ],
      },
    ],
    traza: {
      codigo: `Tienda de facturas en Azure
PDF de cada factura -> Blob Storage
Clientes y pedidos -> Azure SQL
El programa web en Docker -> Container Apps`,
      titulo: 'De la necesidad al servicio',
      rotulo: 'Decisiones',
      pasos: [
        { l: 1, m: [['nube', 'Azure']], nota: 'Primero se elige la nube y se usan sus nombres.' },
        { l: 2, m: [['archivos', 'Blob Storage']], nota: 'Un PDF es un archivo: va al almacén de objetos, porque es barato y no se llena.' },
        { l: 3, m: [['archivos', 'Blob Storage'], ['datos', 'Azure SQL']], nota: 'Un cliente tiene muchos pedidos: hay relaciones, así que SQL.' },
        { l: 4, m: [['datos', 'Azure SQL'], ['programa', 'Container Apps']], nota: 'Ya está en Docker: un contenedor gestionado lo arranca sin cuidar servidores.' },
        { l: null, m: [['falta', 'una función si algo debe pasar al llegar un archivo']], nota: 'Aquí no hay ninguna tarea que reaccione a un aviso, así que no se añade.' },
      ],
    },
    quiz: {
      pregunta: 'Cada vez que alguien sube un CV hay que sacar su texto en unos segundos. ¿Qué usas para esa tarea?',
      opciones: ['Una máquina virtual encendida todo el día', 'Una base de datos', 'Una función que se dispara con el evento de subida'],
      correcta: 2,
      porque: [
        'Pagarías horas y horas sin hacer nada.',
        'La base de datos guarda datos, no es el sitio para ejecutar la tarea.',
        'Eso es. Tarea corta que reacciona a algo: función.',
      ],
    },
    guiado: {
      enunciado: 'Completa las decisiones para una **biblioteca escolar** en **Google Cloud**.',
      codigo: `Portadas de los libros    -> Cloud ___
Socios y préstamos        -> Cloud ___
La web, con su Dockerfile -> Cloud ___`,
      huecos: [
        { ok: ['Storage', 'storage'], pista: 'El almacén de archivos: "almacenamiento" en inglés.' },
        { ok: ['SQL', 'sql'], pista: 'Datos con tablas relacionadas.' },
        { ok: ['Run', 'run'], pista: 'El servicio de contenedores de Google: "correr" en inglés.' },
      ],
    },
  },

  'cl-4': {
    corto: 'Tu primera Lambda',
    min: 8,
    ejemplos: ['lambda_handler({"queryStringParameters": {"nombre": "Ana"}}, None)', 'lambda_handler({"queryStringParameters": None}, None)'],
    video: [
      {
        titulo: 'La idea: un timbre',
        codigo: `llega una petición -> AWS llama a tu función -> tu función responde`,
        subtitulos: [
          'Lambda es una función tuya que AWS ejecuta cuando alguien llama al timbre.',
          'event trae lo que ha llegado. Es un diccionario normal de Python.',
          'context trae datos de la ejecución. Al empezar casi no se usa, pero hay que recibirlo.',
          'La función se suele llamar lambda_handler.',
        ],
      },
      {
        titulo: 'Leer lo que llega en la URL',
        codigo: `# la URL es  .../clima?ciudad=Quito
params = event.get("queryStringParameters") or {}
ciudad = params.get("ciudad", "Lima")`,
        subtitulos: [
          'Lo que va detrás de ? en la URL llega en queryStringParameters.',
          'Si no hay nada detrás de ?, puede venir como None.',
          'or {} lo cambia por un diccionario vacío, y así .get no falla.',
          'El segundo dato de .get es lo que se usa si no llegó el parámetro.',
        ],
      },
      {
        titulo: 'Responder como una web',
        codigo: `return {
    "statusCode": 200,
    "body": json.dumps({"ciudad": ciudad}),
}`,
        subtitulos: [
          'La respuesta es un diccionario.',
          'statusCode es el código HTTP: 200 significa que todo fue bien.',
          'body es lo que recibe quien llamó, y tiene que ser texto.',
          'json.dumps convierte un diccionario en texto. Hace falta import json arriba.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `params = event["queryStringParameters"]
params.get("ciudad")      # mal: si es None, la función se rompe

"body": {"ciudad": "Quito"}              # mal: es un diccionario
"body": json.dumps({"ciudad": "Quito"})  # bien: es texto`,
        subtitulos: [
          'El error más común: no contar con que no llegue ningún parámetro.',
          'El otro: devolver el body como diccionario.',
          'En los dos casos quien llama recibe un error en vez de tu respuesta.',
        ],
      },
    ],
    traza: {
      codigo: `import json

def manejador(event, context):
    params = event.get("queryStringParameters") or {}
    ciudad = params.get("ciudad", "Lima")
    texto = json.dumps({"destino": ciudad})
    return {"statusCode": 200, "body": texto}

respuesta = manejador({"queryStringParameters": None}, None)
print(respuesta["body"])`,
      notas: {
        1: 'Trae la herramienta para convertir datos en texto JSON.',
        9: 'Hacemos de AWS: llamamos a la función con una petición sin parámetros.',
        4: 'Llegó None, así que or {} deja params como un diccionario vacío.',
        5: 'No hay "ciudad" en params, así que usa "Lima".',
        6: 'Convierte el diccionario en un texto.',
        7: 'Devuelve el código 200 y el texto como cuerpo.',
        10: 'Enseña el cuerpo de la respuesta.',
        fin: 'Fin. Aunque no llegó nada, la función respondió bien.',
      },
    },
    quiz: {
      pregunta: '¿Qué vale el body si llega ?ciudad=Quito?',
      expr: 'manejador({"queryStringParameters": {"ciudad": "Quito"}}, None)["body"]',
      opciones: ['{"destino": "Quito"}', '\'{"destino": "Quito"}\'', '"Quito"'],
      correcta: 1,
      porque: [
        'Eso sería un diccionario. json.dumps lo convirtió en texto.',
        'Eso es. Es un texto con forma de JSON.',
        'El body lleva todo el JSON, no solo el nombre de la ciudad.',
      ],
    },
    guiado: {
      enunciado: 'Completa una función que lee **producto** de la URL (si no llega, **"pan"**) y responde con ese dato en JSON.',
      codigo: `import json

def consulta(event, context):
    params = event.get("___") or {}
    producto = params.___("producto", "pan")
    return {
        "___": 200,
        "body": json.___({"producto": producto}),
    }`,
      huecos: [
        { ok: ['queryStringParameters'], pista: 'La clave del evento donde llegan los parámetros de la URL, con mayúsculas en String y Parameters.' },
        { ok: ['get'], pista: 'El método que permite dar un valor por defecto.' },
        { ok: ['statusCode'], pista: 'La clave del código HTTP, con C mayúscula en Code.' },
        { ok: ['dumps'], pista: 'La función de json que convierte en texto.' },
      ],
      comprueba: 'json.loads(consulta({"queryStringParameters": None}, None)["body"]) == {"producto": "pan"} and json.loads(consulta({"queryStringParameters": {"producto": "te"}}, None)["body"]) == {"producto": "te"} and consulta({}, None)["statusCode"] == 200',
    },
  },

  'cl-5': {
    corto: 'Permisos IAM',
    min: 8,
    video: [
      {
        titulo: 'La idea: las llaves justas',
        codigo: `¿Quién?    la app
¿Qué puede hacer?   solo lo que necesita
¿Sobre qué?   solo ese recurso`,
        subtitulos: [
          'IAM es el sistema de permisos de AWS.',
          'Es como dar llaves: al repartidor le abres el portal, no toda la casa.',
          'A esto se le llama mínimo privilegio: si roban la llave, el daño es pequeño.',
        ],
      },
      {
        titulo: 'La forma de una política',
        codigo: `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": "s3:PutObject",
      "Resource": "arn:aws:s3:::subidas-club/*"
    }
  ]
}`,
        subtitulos: [
          'Version es siempre 2012-10-17: es la versión del lenguaje.',
          'Statement es una lista de permisos. Effect Allow significa "permitir".',
          'Action es lo que se puede hacer. Aquí, subir archivos.',
          'Resource es sobre qué. Su nombre completo se llama ARN.',
        ],
      },
      {
        titulo: 'El bucket o lo de dentro',
        codigo: `arn:aws:s3:::subidas-club      # el bucket (la carpeta grande)
arn:aws:s3:::subidas-club/*    # los archivos de dentro

# listar  -> sobre el bucket
# leer, subir, borrar archivos -> sobre /*`,
        subtitulos: [
          'Un bucket es un cajón de S3 donde se guardan archivos.',
          'Ver la lista de lo que hay es una acción sobre el cajón.',
          'Tocar un archivo es una acción sobre lo de dentro, con /*.',
          'Si necesitas dos permisos distintos, pones dos bloques en Statement, separados por una coma.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `"Action": "*",     "Resource": "*"      // mal: puede hacer de todo
"Action": "s3:*"                       // mal: también puede borrar`,
        subtitulos: [
          'El error más común: poner un asterisco para que funcione rápido.',
          'Con eso, un fallo en tu app puede borrar o leer toda la cuenta.',
          'Escribe cada acción por su nombre.',
        ],
      },
    ],
    traza: {
      codigo: `{
  "Version": "2012-10-17",
  "Statement": [
    { "Effect": "Allow", "Action": "s3:ListBucket",
      "Resource": "arn:aws:s3:::copias-club" },
    { "Effect": "Allow", "Action": "s3:DeleteObject",
      "Resource": "arn:aws:s3:::copias-club/*" }
  ]
}`,
      titulo: 'Un limpiador de copias viejas',
      ayuda: 'Avanza y mira qué se le permite a este programa.',
      rotulo: 'Permisos concedidos',
      pasos: [
        { l: 2, m: [['permisos', 'ninguno']], nota: 'En AWS todo empieza prohibido. Solo vale lo que se permite.' },
        { l: 4, m: [['listar', 'sí']], nota: 'Primer bloque: puede ver qué archivos hay.' },
        { l: 5, m: [['listar', 'sí, en copias-club']], nota: 'Listar va sobre el bucket, sin /*.' },
        { l: 6, m: [['listar', 'sí, en copias-club'], ['borrar', 'sí']], nota: 'Segundo bloque, separado del primero por una coma.' },
        { l: 7, m: [['listar', 'sí, en copias-club'], ['borrar', 'sus archivos']], nota: 'Borrar archivos va sobre lo de dentro, con /*.' },
        { l: null, m: [['leer archivos', 'no'], ['subir', 'no']], nota: 'Lo que no se escribe sigue prohibido.' },
      ],
    },
    quiz: {
      pregunta: '¿Sobre qué recurso se da el permiso de listar un bucket llamado actas?',
      opciones: ['arn:aws:s3:::actas', 'arn:aws:s3:::actas/*', '*'],
      correcta: 0,
      porque: [
        'Eso es. Listar es una acción sobre el bucket.',
        'Con /* hablas de los archivos de dentro, no de la lista.',
        'Un asterisco daría el permiso sobre cualquier bucket.',
      ],
    },
    guiado: {
      enunciado: 'Un programa solo debe **subir** archivos al bucket **tickets-bar**. Completa la política.',
      codigo: `{
  "Version": "___",
  "Statement": [
    {
      "Effect": "___",
      "Action": "s3:___",
      "Resource": "arn:aws:s3:::tickets-bar___"
    }
  ]
}`,
      huecos: [
        { ok: ['2012-10-17'], pista: 'La versión del lenguaje de políticas: año, mes y día.' },
        { ok: ['Allow'], pista: '"Permitir" en inglés, con mayúscula.' },
        { ok: ['PutObject'], pista: 'La acción de subir un archivo: "poner objeto".' },
        { ok: ['/*'], pista: 'Hay que señalar los archivos de dentro del bucket.' },
      ],
    },
  },

  'cl-6': {
    corto: 'La red de tu app',
    min: 9,
    video: [
      {
        titulo: 'La idea: un edificio',
        codigo: `Internet
   |
[ recepción ]     <- subred pública: se ve desde la calle
   |
[ oficinas ]      <- subred privada: solo se entra por recepción`,
        subtitulos: [
          'Tu red privada en la nube se llama VPC en AWS y Google, y VNet en Azure.',
          'Dentro la divides en subredes.',
          'En la pública va solo lo que debe verse desde internet.',
        ],
      },
      {
        titulo: 'Quién va en cada sitio',
        codigo: `Subred pública:   balanceador de carga
Subred privada:   la app
Subred privada:   la base de datos`,
        subtitulos: [
          'El balanceador recibe las visitas y las reparte entre las copias de la app.',
          'La app y la base de datos no tienen entrada desde internet.',
          'Así nadie de fuera puede llamar a la puerta de tu base de datos.',
        ],
      },
      {
        titulo: 'Puertas, zonas y copias',
        codigo: `Grupo de seguridad = lista de quién puede entrar y por qué puerto
Zonas de disponibilidad = centros de datos separados
Copia de seguridad = solo cuenta si sabes restaurarla`,
        subtitulos: [
          'Un grupo de seguridad empieza con todo cerrado; abres lo justo.',
          'A internet se abre solo el 443, que es HTTPS. Cada pieza interior admite solo a la anterior.',
          'Con la app en dos zonas, si un centro de datos cae, la otra sigue.',
          'Las copias deben ser automáticas y hay que probar a restaurarlas.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `puerto de la base de datos  <- 0.0.0.0/0     # mal: todo internet
puerto 22 (SSH)             <- 0.0.0.0/0     # mal
puerto 443 del balanceador  <- 0.0.0.0/0     # bien`,
        subtitulos: [
          'El error más común: abrir un puerto a todo internet para probar y dejarlo así.',
          '0.0.0.0/0 quiere decir "cualquiera".',
          'Solo la puerta de entrada de la web debe estar abierta a cualquiera.',
        ],
      },
    ],
    traza: {
      codigo: `Internet -> Application Gateway (443)
Application Gateway -> web (puerto 3000)
web -> MySQL (puerto 3306)
web y MySQL en la subred privada
Dos zonas y copia cada noche`,
      titulo: 'Sigue a una visita',
      ayuda: 'Es una app de reservas en Azure. Avanza y mira qué se va protegiendo.',
      rotulo: 'Reglas decididas',
      pasos: [
        { l: 1, m: [['balanceador', 'admite 443 de cualquiera']], nota: 'Application Gateway es el balanceador de Azure. Es lo único que da a la calle.' },
        { l: 2, m: [['balanceador', 'admite 443 de cualquiera'], ['web', 'admite 3000 solo del balanceador']], nota: 'La app no acepta visitas directas.' },
        { l: 3, m: [['web', 'solo del balanceador'], ['MySQL', 'admite 3306 solo de la web']], nota: 'La base de datos solo habla con la app.' },
        { l: 4, m: [['desde internet', 'no se llega a web ni a MySQL']], nota: 'Estar en la subred privada es una segunda protección.' },
        { l: 5, m: [['si cae un centro', 'sigue la otra zona'], ['si se pierden datos', 'se restaura la copia']], nota: 'Zonas para que no se pare; copias para no perder los datos.' },
        { l: null, m: [['puerta abierta', 'solo el 443']], nota: 'Este es el diseño de tres capas que esperan oír en una entrevista.' },
      ],
    },
    quiz: {
      pregunta: '¿Qué debe poder entrar a la base de datos?',
      opciones: ['Cualquiera que sepa la contraseña', 'Solo la app', 'Solo el balanceador'],
      correcta: 1,
      porque: [
        'La contraseña no basta: se puede adivinar o filtrar.',
        'Eso es. Cada pieza admite solo a la que va justo antes.',
        'El balanceador habla con la app, no con la base de datos.',
      ],
    },
    guiado: {
      enunciado: 'Completa el diseño de una **intranet de un colegio** con base de datos MySQL.',
      codigo: `Red privada en Azure:        ___
En la subred pública va solo el ___ de carga
Puerto abierto a internet:   ___ (HTTPS)
MySQL (3306) admite solo a:  la ___
Para aguantar una caída:     dos ___ de disponibilidad`,
      huecos: [
        { ok: ['VNet', 'vnet'], pista: 'En Azure la red privada no se llama VPC.' },
        { ok: ['balanceador'], pista: 'La pieza que reparte las visitas.' },
        { ok: ['443'], pista: 'El número del puerto de HTTPS.' },
        { ok: ['app', 'aplicación', 'aplicacion', 'web'], pista: 'La pieza que va justo antes de la base de datos.' },
        { ok: ['zonas'], pista: 'Centros de datos separados.' },
      ],
    },
  },

  'cl-7': {
    corto: 'Terminal de AWS',
    min: 7,
    video: [
      {
        titulo: 'La idea: aws, servicio, orden',
        codigo: `aws <servicio> <orden> <datos>
aws s3 ls`,
        subtitulos: [
          'Casi todo lo que haces en la web de AWS se puede escribir como comando.',
          'Todos empiezan por aws, luego el servicio y luego la orden.',
          'En el trabajo se usa porque se puede repetir y revisar.',
        ],
      },
      {
        titulo: 'Antes de nada: ¿quién soy?',
        codigo: `aws configure sso              # iniciar sesión
aws sts get-caller-identity    # con qué cuenta estoy`,
        subtitulos: [
          'STS es el servicio que sabe quién eres.',
          'get-caller-identity significa "dime la identidad del que llama".',
          'Míralo siempre antes de crear o borrar: así no tocas la cuenta que no es.',
        ],
      },
      {
        titulo: 'Archivos en S3',
        codigo: `aws s3 mb s3://apuntes-ana                  # crear bucket
aws s3 cp tema1.pdf s3://apuntes-ana/       # subir
aws s3 ls s3://apuntes-ana                  # listar
aws s3 rm s3://apuntes-ana/tema1.pdf        # borrar un archivo
aws s3 rb s3://apuntes-ana --force          # borrar el bucket entero`,
        subtitulos: [
          'mb es "make bucket" y rb, "remove bucket". cp, ls y rm son como en Linux.',
          'Las rutas de S3 empiezan siempre por s3://.',
          'En cp va primero de dónde y después a dónde.',
          '--force borra antes lo que haya dentro y luego el bucket.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `aws s3 mb apuntes-ana          # mal: falta s3://
aws s3 mb s3://apuntes-ana     # bien
aws s3 rb s3://apuntes-ana     # falla si el bucket no está vacío`,
        subtitulos: [
          'El error más común: olvidar el s3:// delante del nombre.',
          'Otro: borrar un bucket con cosas dentro sin --force.',
          'Los nombres de bucket son únicos en el mundo: si está cogido, añade algo tuyo.',
        ],
      },
    ],
    traza: {
      codigo: `aws s3 mb s3://recetas-leo
aws s3 cp tarta.txt s3://recetas-leo/
aws s3 ls s3://recetas-leo
aws s3 rm s3://recetas-leo/tarta.txt
aws s3 rb s3://recetas-leo`,
      titulo: 'La vida de un bucket',
      rotulo: 'Qué hay en AWS',
      pasos: [
        { l: 1, m: [['bucket', 'recetas-leo (vacío)']], s: 'make_bucket: recetas-leo', nota: 'Se crea el bucket.' },
        { l: 2, m: [['bucket', 'recetas-leo'], ['dentro', 'tarta.txt']], nota: 'Se sube el archivo desde tu carpeta.' },
        { l: 3, m: [['dentro', 'tarta.txt']], nota: 'ls enseña lo que hay.' },
        { l: 4, m: [['dentro', 'nada']], nota: 'rm borra ese archivo.' },
        { l: 5, m: [['bucket', 'borrado']], nota: 'Como ya está vacío, rb funciona sin --force.' },
        { l: null, m: [['gasto pendiente', 'ninguno por este bucket']], nota: 'Borrar al terminar evita cargos olvidados.' },
      ],
    },
    quiz: {
      pregunta: '¿Qué hace aws s3 cp foto.png s3://album-eva/ ?',
      opciones: ['Descarga foto.png a tu ordenador', 'Crea el bucket album-eva', 'Sube foto.png al bucket'],
      correcta: 2,
      porque: [
        'Para descargar, la ruta s3:// iría primero.',
        'Crear un bucket se hace con mb.',
        'Eso es. Primero va el origen y después el destino.',
      ],
    },
    guiado: {
      enunciado: 'Completa: comprueba quién eres, crea el bucket **musica-teo**, sube **tema.mp3** y al final borra el bucket con todo.',
      codigo: `aws sts get-___-identity
aws s3 ___ s3://musica-teo
aws s3 ___ tema.mp3 s3://musica-teo/
aws s3 ___ s3://musica-teo ___`,
      huecos: [
        { ok: ['caller'], pista: '"El que llama", en inglés.' },
        { ok: ['mb'], pista: 'Make bucket.' },
        { ok: ['cp'], pista: 'El comando de copiar, como en Linux.' },
        { ok: ['rb'], pista: 'Remove bucket.' },
        { ok: ['--force'], pista: 'La opción que borra también lo de dentro.' },
      ],
    },
  },

  'cl-8': {
    corto: 'Terminal de Azure',
    min: 7,
    video: [
      {
        titulo: 'La idea: todo en una carpeta',
        codigo: `grupo de recursos
  ├─ la app
  ├─ la base de datos
  └─ los archivos`,
        subtitulos: [
          'En Azure todo vive dentro de un grupo de recursos.',
          'Es como una carpeta del proyecto: lo que creas va dentro.',
          'Si borras la carpeta, se borra todo lo que tiene.',
        ],
      },
      {
        titulo: 'Entrar y crear el grupo',
        codigo: `az login
az group create --name rg-recetas --location northeurope
az group list --output table`,
        subtitulos: [
          'Los comandos siguen el patrón: az, cosa, acción y opciones.',
          'login abre el navegador para que entres con tu cuenta.',
          '--location es la región: dónde están los ordenadores.',
          'list enseña tus grupos; --output table los pone en forma de tabla.',
        ],
      },
      {
        titulo: 'Subir tu app',
        codigo: `az containerapp up --name recetas --resource-group rg-recetas --source .`,
        subtitulos: [
          'containerapp up construye tu app y la publica con una URL.',
          '--name es el nombre de la app y --resource-group, en qué carpeta va.',
          '--source . significa "usa el código y el Dockerfile de la carpeta donde estoy".',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `az containerapp delete --name recetas ...   # queda lo demás creado
az group delete --name rg-recetas           # se va todo`,
        subtitulos: [
          'El error más común: borrar solo la app y dejar lo demás encendido.',
          'Al desplegar se crean más cosas de apoyo, que pueden costar dinero.',
          'Si el grupo era solo para practicar, borra el grupo entero.',
          'Y comprueba antes con az account show en qué cuenta estás.',
        ],
      },
    ],
    traza: {
      codigo: `az account show
az group create -n rg-blog -l spaincentral
az containerapp up -n blog -g rg-blog --source .
az group delete -n rg-blog`,
      titulo: 'Una práctica de principio a fin',
      ayuda: 'Usa las formas cortas: -n es --name, -l es --location y -g es --resource-group.',
      rotulo: 'Qué hay en Azure',
      pasos: [
        { l: 1, m: [['sesión', 'comprobada']], nota: 'Mira con qué cuenta vas a crear cosas.' },
        { l: 2, m: [['grupo', 'rg-blog (vacío)']], nota: 'Se crea la carpeta del proyecto en una región.' },
        { l: 3, m: [['grupo', 'rg-blog'], ['dentro', 'app blog y su apoyo']], s: 'URL pública de la app', nota: 'Construye desde la carpeta actual y publica.' },
        { l: 4, m: [['grupo', 'borrado']], nota: 'Azure pide confirmación y borra el grupo con todo lo de dentro.' },
        { l: null, m: [['recursos encendidos', 'ninguno de este grupo']], nota: 'Una sola orden y no queda nada olvidado.' },
      ],
    },
    quiz: {
      pregunta: '¿Qué pasa al borrar un grupo de recursos?',
      opciones: ['Solo se borra el nombre de la carpeta', 'Se borra todo lo que había dentro', 'Se apaga, pero se puede volver a encender'],
      correcta: 1,
      porque: [
        'El grupo no es una etiqueta: contiene los recursos.',
        'Eso es. Por eso es cómodo para practicar y peligroso en producción.',
        'Borrar no es apagar.',
      ],
    },
    guiado: {
      enunciado: 'Completa: entra, crea el grupo **rg-juego** en **francecentral**, despliega la app **juego** desde la carpeta actual y bórralo todo.',
      codigo: `az ___
az group ___ --name rg-juego --___ francecentral
az containerapp ___ --name juego --resource-group rg-juego --source ___
az group ___ --name rg-juego`,
      huecos: [
        { ok: ['login'], pista: 'Iniciar sesión, en una palabra.' },
        { ok: ['create'], pista: '"Crear" en inglés.' },
        { ok: ['location'], pista: 'La opción de la región.' },
        { ok: ['up'], pista: 'La acción que construye y publica: dos letras.' },
        { ok: ['.', './'], pista: 'La carpeta donde estás.' },
        { ok: ['delete'], pista: '"Borrar" en inglés.' },
      ],
    },
  },

  'cl-9': {
    corto: 'Desplegar en Cloud Run',
    min: 8,
    video: [
      {
        titulo: 'La idea: entregas el código',
        codigo: `tu carpeta con Dockerfile  ->  Cloud Run  ->  https://...`,
        subtitulos: [
          'Cloud Run es el servicio de Google que ejecuta contenedores.',
          'Le entregas tu carpeta, construye la imagen y te da una dirección web.',
          'No tienes que cuidar ningún servidor.',
        ],
      },
      {
        titulo: 'Entrar y elegir proyecto',
        codigo: `gcloud auth login
gcloud config set project demo-clase
gcloud config list`,
        subtitulos: [
          'Los comandos de Google empiezan por gcloud.',
          'En Google todo vive dentro de un proyecto.',
          'config set project elige dónde vas a trabajar y config list lo confirma.',
        ],
      },
      {
        titulo: 'Desplegar, mirar y borrar',
        codigo: `gcloud run deploy blog --source . --region us-central1 --allow-unauthenticated
gcloud run services list
gcloud run services delete blog --region us-central1`,
        subtitulos: [
          'deploy publica el servicio con el nombre que digas.',
          '--source . usa la carpeta actual y --region elige dónde corre.',
          '--allow-unauthenticated deja entrar a cualquiera. Sin eso, la URL pide permisos.',
          'services list enseña lo desplegado y services delete lo borra.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `port = 5000                                   # mal: puerto fijo
port = int(os.environ.get("PORT", 8080))      # bien
app.run(host="0.0.0.0", port=port)            # y abierto a fuera`,
        subtitulos: [
          'El error más común: escribir un puerto fijo en la app.',
          'Cloud Run dice en la variable PORT en qué puerto hay que escuchar.',
          'La app debe leerla y escuchar en 0.0.0.0; si no, el despliegue falla.',
        ],
      },
    ],
    traza: {
      codigo: `gcloud auth login
gcloud config set project demo-clase
gcloud run deploy foro --source . --region europe-southwest1
gcloud run services list`,
      titulo: 'Un despliegue privado',
      rotulo: 'Qué hay en Google Cloud',
      pasos: [
        { l: 1, m: [['sesión', 'iniciada']], nota: 'Se abre el navegador para entrar.' },
        { l: 2, m: [['proyecto', 'demo-clase']], nota: 'Todo lo siguiente irá a este proyecto.' },
        { l: 3, m: [['servicio', 'foro'], ['región', 'Madrid'], ['acceso', 'solo con permiso']], nota: 'Construye desde la carpeta actual. Al no pedir acceso libre, queda privado (si pregunta, se contesta que no).' },
        { l: 4, m: [['servicios', 'foro']], nota: 'La lista confirma que está desplegado.' },
        { l: null, m: [['para borrarlo', 'run services delete, con su región']], nota: 'Cuando acabes de practicar, bórralo.' },
      ],
    },
    quiz: {
      pregunta: '¿Para qué sirve --allow-unauthenticated?',
      opciones: ['Para que cualquiera pueda abrir la URL', 'Para entrar en gcloud sin contraseña', 'Para borrar sin que pregunte'],
      correcta: 0,
      porque: [
        'Eso es. Es lo normal en una web pública.',
        'La sesión se inicia con gcloud auth login.',
        'No tiene que ver con borrar.',
      ],
    },
    guiado: {
      enunciado: 'Completa el despliegue público del servicio **menu** y el puerto que debe leer la app.',
      codigo: `gcloud ___ login
gcloud config set ___ bar-pepe
gcloud run ___ menu --source . --region us-east1 --___
# La app escucha en el puerto de la variable ___`,
      huecos: [
        { ok: ['auth'], pista: 'La parte de gcloud que se ocupa de identificarte.' },
        { ok: ['project'], pista: '"Proyecto" en inglés.' },
        { ok: ['deploy'], pista: '"Desplegar" en inglés.' },
        { ok: ['allow-unauthenticated'], pista: '"Permitir sin identificarse": allow-...' },
        { ok: ['PORT'], pista: '"Puerto" en inglés, en mayúsculas.' },
      ],
    },
  },

  'cl-10': {
    corto: 'Gasto y seguridad',
    min: 7,
    video: [
      {
        titulo: 'La idea: la luz encendida',
        codigo: `encendido y olvidado  ->  sigue cobrando
clave filtrada        ->  otro gasta a tu nombre`,
        subtitulos: [
          'En la nube pagas por uso, como la luz de casa.',
          'Los dos sustos típicos son olvidar algo encendido y que entren en tu cuenta.',
          'Antes de crear nada, se preparan las defensas.',
        ],
      },
      {
        titulo: 'Gasto: aviso y orden',
        codigo: `Alerta de presupuesto -> correo al pasar de una cifra
Etiqueta curso=web    -> sabes de qué proyecto es cada cosa`,
        subtitulos: [
          'Una alerta de presupuesto te escribe cuando el gasto llega a la cifra que pongas.',
          'Ojo: avisa, pero no apaga nada.',
          'Una etiqueta es una pegatina en cada recurso. Así la factura se entiende.',
        ],
      },
      {
        titulo: 'La cuenta y las claves',
        codigo: `cuenta principal (root) -> con MFA y guardada
día a día               -> un usuario con lo justo
claves                  -> fuera del código`,
        subtitulos: [
          'MFA pide una segunda prueba al entrar, por ejemplo un código del móvil.',
          'La cuenta principal lo puede todo: se usa lo menos posible.',
          'Las claves en el código acaban en Git, y hay robots buscándolas.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal
"Cierro el navegador y ya está."

# bien
Borrar lo creado y revisar la factura.`,
        subtitulos: [
          'El error más común: creer que al cerrar la web se apaga todo.',
          'Los recursos siguen encendidos y cobrando hasta que los borras.',
          'Otro: borrar el commit con una clave y pensar que basta. Hay que desactivar la clave.',
        ],
      },
    ],
    traza: {
      codigo: `Marta crea una máquina para una clase.
No tiene alerta de presupuesto.
La deja encendida y sin etiquetas.
Un mes después llega el cargo.`,
      titulo: 'Qué le faltó a Marta',
      ayuda: 'Avanza y mira qué habría evitado cada susto.',
      rotulo: 'Lección aprendida',
      pasos: [
        { l: 1, m: [['creado', '1 máquina']], nota: 'Crear es fácil y rápido: por eso hay que apuntar lo que creas.' },
        { l: 2, m: [['faltó', 'una alerta']], nota: 'Con un aviso se habría enterado a los pocos días, no al mes.' },
        { l: 3, m: [['faltó', 'borrar al terminar'], ['faltó', 'etiquetar']], nota: 'Sin etiqueta cuesta saber qué era esa máquina y para qué.' },
        { l: 4, m: [['resultado', 'dinero gastado sin usar nada']], nota: 'La máquina cobra mientras exista y esté encendida, la uses o no.' },
        { l: null, m: [['regla', 'avisar, proteger, etiquetar y borrar']], nota: 'Esa rutina se hace siempre, antes y después de practicar.' },
      ],
    },
    quiz: {
      pregunta: 'Se te ha subido una clave de acceso a GitHub. ¿Qué haces primero?',
      opciones: ['Borrar el commit y listo', 'Desactivar esa clave en ese momento', 'Esperar a ver si llega algún cargo'],
      correcta: 1,
      porque: [
        'La clave ya pudo ser copiada y sigue funcionando.',
        'Eso es. Una clave desactivada ya no le sirve a nadie.',
        'Cuando llegue el cargo ya será tarde.',
      ],
    },
    guiado: {
      enunciado: 'Completa las reglas que **un equipo de la oficina** pega en la pared.',
      codigo: `Una alerta de ___ para enterarnos del gasto.
___ en todas las cuentas: contraseña y código del móvil.
La cuenta ___ no se usa a diario.
Las claves nunca se suben a ___.`,
      huecos: [
        { ok: ['presupuesto'], pista: 'El límite de dinero que te propones gastar.' },
        { ok: ['MFA', 'mfa', '2FA'], pista: 'Tres letras: doble factor.' },
        { ok: ['root', 'raíz', 'raiz', 'principal'], pista: 'La que lo puede todo; en inglés, "raíz".' },
        { ok: ['Git', 'git', 'GitHub'], pista: 'Donde se guarda el historial del código.' },
      ],
    },
  },
};
