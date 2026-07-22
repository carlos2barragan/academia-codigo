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
};
