// La nube: AWS, Azure y Google Cloud. Va después de Docker y antes de Infraestructura.
// Se corrigen por rúbrica (no hace falta tener cuenta en ninguna nube para practicar).

const track = {
  id: 'cloud', name: 'La nube: AWS, Azure y Google Cloud', lang: 'texto', color: '#FFD23F',
  blurb: 'Lo que piden las ofertas: servicios, permisos, redes y desplegar en las tres nubes.',
  levels: { 1: 'Conceptos', 2: 'Servicios y permisos', 3: 'Desplegar y operar' },
};

// Pasa si el texto contiene todas las palabras (en cualquier orden).
const todas = (...ps) => new RegExp('^' + ps.map((p) => `(?=[\\s\\S]*(?:${p}))`).join(''), 'i');

const challenges = [
  {
    id: 'cl-1', track: 'cloud', level: 1, lesson: 'l-cloud-que-es', title: 'IaaS, PaaS, SaaS o serverless',
    brief: `Escribe al lado de cada número si es **IaaS**, **PaaS**, **SaaS** o **serverless**:
1. Alquilas una máquina virtual y tú instalas el sistema, Python y tu app.
2. Tu empresa usa Gmail y Google Drive para trabajar.
3. Subes el código de tu web y la plataforma lo ejecuta y lo escala sin que toques servidores.
4. Escribes una función que se ejecuta solo cuando alguien sube una foto, y pagas por cada ejecución.`,
    starter: `1:
2:
3:
4:
`,
    solution: `1: IaaS
2: SaaS
3: PaaS
4: serverless
`,
    checks: [
      [/^\s*1\s*[:.)-]\s*IaaS/im, '1 es IaaS', 'Te dan la máquina y lo demás lo haces tú: infraestructura.', 2],
      [/^\s*2\s*[:.)-]\s*SaaS/im, '2 es SaaS', 'Usas un programa ya terminado: software como servicio.', 2],
      [/^\s*3\s*[:.)-]\s*PaaS/im, '3 es PaaS', 'Solo subes tu código a una plataforma.', 2],
      [/^\s*4\s*[:.)-]\s*(serverless|FaaS|funci)/im, '4 es serverless', 'Una función que se dispara con un evento y se paga por ejecución.', 2],
    ],
    hints: ['Piensa en la pizza: cocina (IaaS), congelada (PaaS), a domicilio (SaaS), por porción (serverless).', 'Cuanto más haces tú, más cerca de IaaS.'],
    learn: ['Modelos de servicio en la nube'],
    search: ['"iaas paas saas serverless diferencias"'],
  },
  {
    id: 'cl-2', track: 'cloud', level: 1, lesson: 'l-cloud-servicios', title: 'El mismo servicio en las tres nubes',
    brief: `Completa el nombre del servicio en **AWS**, **Azure** y **Google Cloud** para:
1. máquinas virtuales,
2. almacenamiento de archivos (objetos),
3. funciones serverless,
4. base de datos SQL gestionada.

Es la pregunta más típica de una entrevista de cloud.`,
    starter: `1. Máquinas virtuales:   AWS = ...   Azure = ...   Google = ...
2. Archivos:             AWS = ...   Azure = ...   Google = ...
3. Funciones:            AWS = ...   Azure = ...   Google = ...
4. SQL gestionada:       AWS = ...   Azure = ...   Google = ...
`,
    solution: `1. Máquinas virtuales:   AWS = EC2      Azure = Virtual Machines   Google = Compute Engine
2. Archivos:             AWS = S3       Azure = Blob Storage       Google = Cloud Storage
3. Funciones:            AWS = Lambda   Azure = Azure Functions    Google = Cloud Functions
4. SQL gestionada:       AWS = RDS      Azure = Azure SQL          Google = Cloud SQL
`,
    checks: [
      [todas('EC2', 'Virtual Machines?', 'Compute Engine'), 'Máquinas virtuales', 'EC2, Virtual Machines y Compute Engine.', 2],
      [todas('\\bS3\\b', 'Blob', 'Cloud Storage'), 'Almacenamiento de objetos', 'S3, Blob Storage y Cloud Storage.', 2],
      [todas('Lambda', 'Azure Functions', 'Cloud (Run )?Functions'), 'Funciones', 'Lambda, Azure Functions y Cloud Functions.', 2],
      [todas('\\bRDS\\b|Aurora', 'Azure SQL|Azure Database', 'Cloud SQL'), 'SQL gestionada', 'RDS, Azure SQL y Cloud SQL.', 2],
    ],
    hints: ['Google suele usar nombres descriptivos: Compute Engine, Cloud Storage, Cloud SQL.', 'Azure también: Virtual Machines, Blob Storage, Azure Functions, Azure SQL.', 'Los de AWS son los "raros": EC2, S3, Lambda, RDS.'],
    learn: ['Equivalencias entre nubes'],
    search: ['"aws azure gcp services comparison"'],
  },
  {
    id: 'cl-3', track: 'cloud', level: 2, lesson: 'l-cloud-servicios', title: 'Elige el servicio',
    brief: `Vas a montar una **app de fotos** en la nube que tú elijas. Escribe qué servicio usarías para cada cosa y **por qué** en una frase:
1. guardar las fotos que suben los usuarios,
2. hacer una miniatura de cada foto justo cuando se sube,
3. guardar los usuarios y sus álbumes (tablas con relaciones),
4. ejecutar la API, que ya tiene un Dockerfile.

Al principio escribe qué nube eliges.`,
    starter: `Nube:

1. Fotos:
2. Miniaturas:
3. Usuarios y álbumes:
4. API:
`,
    solution: `Nube: AWS

1. Fotos: S3, porque es almacenamiento de objetos barato y casi infinito, pensado para archivos.
2. Miniaturas: Lambda, disparada por el evento de "archivo subido" en S3. Solo se paga cuando se sube una foto.
3. Usuarios y álbumes: RDS con PostgreSQL, porque son datos con relaciones y la nube gestiona copias y actualizaciones.
4. API: ECS con Fargate, porque ya tengo la imagen de Docker y no quiero gestionar servidores.
`,
    checks: [
      [/S3|Blob|Cloud Storage/i, 'Fotos en almacenamiento de objetos', 'Los archivos van en S3, Blob Storage o Cloud Storage.', 2],
      [/Lambda|Functions/i, 'Miniaturas con una función', 'Una tarea corta que reacciona a algo: Lambda, Azure Functions o Cloud Functions.', 2],
      [/evento|trigger|dispar|cuando se sube|al subir/i, 'La función se dispara con un evento', 'Explica que la función se ejecuta cuando llega la foto.'],
      [/RDS|Aurora|Azure SQL|Azure Database|Cloud SQL|PostgreSQL|MySQL/i, 'Base de datos SQL', 'Datos con relaciones: SQL gestionada.', 2],
      [/ECS|Fargate|App Runner|Container Apps|Cloud Run|App Service/i, 'API en contenedor gestionado', 'Con Dockerfile: ECS/Fargate, Container Apps o Cloud Run.', 2],
      [/porque|ya que|para que/i, 'Justificas', 'Añade el porqué de cada elección.'],
    ],
    hints: ['Archivos: almacenamiento de objetos. Tablas: SQL. Tarea corta tras un evento: función. Imagen de Docker: contenedor gestionado.', 'Mira la tabla de equivalencias de la lección.'],
    learn: ['Elegir servicios', 'Arquitectura basada en eventos'],
    search: ['"s3 trigger lambda thumbnail"'],
  },
  {
    id: 'cl-4', track: 'cloud', level: 2, lesson: 'l-cloud-servicios', title: 'Tu primera función Lambda',
    lang: 'python',
    brief: `Escribe una función de **AWS Lambda** en Python, llamada **lambda_handler(event, context)**, que:
- lea el parámetro **nombre** de la URL (está en **event["queryStringParameters"]**, que puede ser None),
- si no llega, use **"mundo"**,
- devuelva un diccionario con **statusCode 200** y un **body** con el JSON **{"mensaje": "Hola, <nombre>"}** convertido a texto con **json.dumps**.`,
    starter: `import json

def lambda_handler(event, context):
    # 1. Coge los parámetros (cuidado: pueden ser None)
    # 2. Saca "nombre" (si no está, usa el valor por defecto que pide el enunciado)
    # 3. Devuelve un diccionario con el código de estado y el cuerpo en texto
    pass
`,
    solution: `import json

def lambda_handler(event, context):
    params = event.get("queryStringParameters") or {}
    nombre = params.get("nombre", "mundo")
    return {
        "statusCode": 200,
        "headers": {"Content-Type": "application/json"},
        "body": json.dumps({"mensaje": f"Hola, {nombre}"}),
    }
`,
    checks: [
      [/def\s+lambda_handler\s*\(\s*event\s*,\s*context\s*\)/, 'Firma correcta', 'def lambda_handler(event, context):'],
      [/queryStringParameters/, 'Lees los parámetros de la URL', 'event.get("queryStringParameters")', 2],
      [/or\s*\{\s*\}|is\s+None|if\s+not\s+\w+|is\s+not\s+None/, 'Controlas que puedan ser None', 'params = event.get("queryStringParameters") or {}', 2],
      [/\.get\(\s*["']nombre["']\s*,\s*["']mundo["']\s*\)|["']mundo["']/, 'Valor por defecto "mundo"', 'params.get("nombre", "mundo")'],
      [/["']statusCode["']\s*:\s*200/, 'statusCode 200', '"statusCode": 200', 2],
      [/["']body["']\s*:\s*json\.dumps\(/, 'body con json.dumps', '"body": json.dumps({...}): el cuerpo tiene que ser texto.', 2],
      [/Hola,\s*\{?\s*nombre|["']Hola,\s*["']\s*\+\s*nombre/, 'Saludas con el nombre', 'f"Hola, {nombre}"'],
    ],
    hints: ['event es un diccionario normal de Python.', 'algo or {} devuelve {} si algo es None.', 'El body no puede ser un diccionario: conviértelo con json.dumps.'],
    learn: ['Funciones serverless', 'El evento de una petición HTTP'],
    search: ['"aws lambda python handler api gateway"'],
  },
  {
    id: 'cl-5', track: 'cloud', level: 2, lesson: 'l-cloud-iam-redes', title: 'Política IAM de mínimo privilegio',
    lang: 'json',
    brief: `Tu app necesita **listar** el bucket **fotos-forja** y **leer** sus archivos. Nada más: ni escribir ni borrar. Escribe la **política IAM** de AWS en JSON con:
- la versión **"2012-10-17"**,
- un permiso **s3:ListBucket** sobre el bucket (**arn:aws:s3:::fotos-forja**),
- un permiso **s3:GetObject** sobre sus archivos (**arn:aws:s3:::fotos-forja/***).

Sin comodines "*" en las acciones.`,
    starter: `{
  "Version": "...",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": "...",
      "Resource": "..."
    }
  ]
}
`,
    solution: `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": "s3:ListBucket",
      "Resource": "arn:aws:s3:::fotos-forja"
    },
    {
      "Effect": "Allow",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::fotos-forja/*"
    }
  ]
}
`,
    checks: [
      [/"Version"\s*:\s*"2012-10-17"/, 'Versión correcta', '"Version": "2012-10-17"'],
      [/"Effect"\s*:\s*"Allow"/, 'Effect Allow', '"Effect": "Allow"'],
      [/^(?![\s\S]*"(?:s3:)?\*")[\s\S]*s3:GetObject/, 'Lees archivos sin comodines', '"Action": "s3:GetObject" (nunca "s3:*" ni "*")', 3],
      [/s3:ListBucket/, 'Puedes listar el bucket', '"Action": "s3:ListBucket"', 2],
      [/"arn:aws:s3:::fotos-forja\/\*"/, 'Los archivos: fotos-forja/*', 'GetObject va sobre "arn:aws:s3:::fotos-forja/*"', 2],
      [/"arn:aws:s3:::fotos-forja"/, 'El bucket: sin /*', 'ListBucket va sobre "arn:aws:s3:::fotos-forja" (sin /*)', 2],
      [/^(?![\s\S]*s3:(Put|Delete))[\s\S]*s3:GetObject/, 'Ni escribir ni borrar', 'Quita s3:PutObject y s3:DeleteObject: la app solo lee.'],
    ],
    hints: ['Necesitas dos bloques dentro de Statement, separados por una coma.', 'Listar se aplica al bucket; leer se aplica a lo que hay dentro (/*).'],
    learn: ['Políticas IAM', 'Mínimo privilegio', 'ARN'],
    search: ['"iam policy s3 read only bucket example"'],
  },
  {
    id: 'cl-6', track: 'cloud', level: 3, lesson: 'l-cloud-iam-redes', title: 'Diseña la red de tu app',
    brief: `Describe en texto cómo montarías en la nube una **app web con base de datos** de forma segura. Incluye:
- la **red privada** (VPC o VNet) y qué va en la **subred pública** y qué en la **privada**,
- el **balanceador de carga**,
- los **grupos de seguridad**: qué puerto abre cada pieza y **a quién**,
- cómo aguantas que se caiga un centro de datos (**zonas de disponibilidad**),
- las **copias de seguridad** de la base de datos.`,
    starter: `Red:

Subred pública:

Subred privada:

Puertos abiertos y a quién:

Si se cae un centro de datos:

Copias de seguridad:
`,
    solution: `Red: una VPC en la región más cercana a los usuarios.

Subred pública: solo el balanceador de carga (ALB), que recibe el tráfico de internet.

Subred privada: las instancias de la app (en contenedores) y la base de datos PostgreSQL. No tienen entrada desde internet.

Reglas de firewall (grupos de seguridad):
- Balanceador: acepta 443 (HTTPS) desde 0.0.0.0/0.
- App: acepta 8000 solo desde el grupo de seguridad del balanceador.
- Base de datos: acepta 5432 solo desde el grupo de seguridad de la app.
- Nada de SSH (22) abierto a internet.

Si se cae un centro de datos: la app corre en dos zonas de disponibilidad y la base de datos tiene réplica en otra zona (Multi-AZ). El balanceador deja de enviar tráfico a la zona caída.

Copias de seguridad: copias automáticas diarias de la base de datos, guardadas 7 días, y probamos a restaurarlas una vez al mes.
`,
    checks: [
      [/VPC|VNet/i, 'Red privada', 'Empieza por la VPC (AWS, Google) o VNet (Azure).'],
      [/privada:?[\s\S]{0,160}(base de datos|\bBD\b|PostgreSQL|MySQL|SQL)/i, 'La base de datos en la subred privada', 'En la subred privada van la app y la base de datos.', 2],
      [/balanceador|load balancer|\bALB\b|Application Gateway/i, 'Balanceador de carga', 'El balanceador es lo único en la subred pública.', 2],
      [/443|HTTPS/i, 'Solo HTTPS desde internet', 'El balanceador acepta 443 desde 0.0.0.0/0.'],
      [/(5432|3306|1433|base de datos)[^\n]*(solo|s[oó]lo|[uú]nicamente)[^\n]*(app|aplicaci)/i, 'La base de datos solo acepta a la app', 'Base de datos: 5432 solo desde la app.', 2],
      [/grupo de seguridad|security group|\bNSG\b|firewall/i, 'Grupos de seguridad', 'Nombra los grupos de seguridad o reglas de firewall.'],
      [/zona|zone|\bAZ\b|Multi-AZ/i, 'Varias zonas de disponibilidad', 'Reparte la app en al menos dos zonas.', 2],
      [/(copia|backup|snapshot)[\s\S]{0,80}(diari|autom|hora|d[ií]as|semana|restaur)/i, 'Copias de seguridad', 'Copias automáticas y prueba de restauración.'],
    ],
    hints: ['Dibuja primero: internet → balanceador → app → base de datos.', 'Cada pieza solo debe aceptar tráfico de la pieza anterior.', 'Una copia de seguridad que nunca has restaurado no sabes si funciona.'],
    learn: ['VPC y subredes', 'Grupos de seguridad', 'Alta disponibilidad'],
    search: ['"aws three tier architecture vpc public private subnet"'],
  },
  {
    id: 'cl-7', track: 'cloud', level: 2, lesson: 'l-cloud-desplegar', title: 'La terminal de AWS',
    lang: 'bash',
    brief: `Escribe, uno por línea, los comandos de **aws** para:
1. comprobar con qué cuenta y usuario estás,
2. crear el bucket **fotos-forja**,
3. subir el archivo **foto.jpg** a ese bucket,
4. listar lo que hay en el bucket,
5. borrar el bucket **con todo su contenido**.`,
    starter: `# 1. ¿quién soy?
# 2. crear bucket
# 3. subir foto.jpg
# 4. listar
# 5. borrar todo
`,
    solution: `aws sts get-caller-identity
aws s3 mb s3://fotos-forja
aws s3 cp foto.jpg s3://fotos-forja/
aws s3 ls s3://fotos-forja
aws s3 rb s3://fotos-forja --force
`,
    checks: [
      [/aws\s+sts\s+get-caller-identity/, '¿Quién soy?', 'aws sts get-caller-identity', 2],
      [/aws\s+s3\s+mb\s+s3:\/\/fotos-forja/, 'Creas el bucket', 'aws s3 mb s3://fotos-forja  (mb = make bucket)', 2],
      [/aws\s+s3\s+cp\s+foto\.jpg\s+s3:\/\/fotos-forja/, 'Subes la foto', 'aws s3 cp foto.jpg s3://fotos-forja/', 2],
      [/aws\s+s3\s+ls\s+s3:\/\/fotos-forja/, 'Listas el bucket', 'aws s3 ls s3://fotos-forja'],
      [/aws\s+s3\s+rb\s+s3:\/\/fotos-forja\s+--force/, 'Borras con --force', 'aws s3 rb s3://fotos-forja --force (rb = remove bucket)', 2],
    ],
    hints: ['Los comandos de S3 se parecen a los de Linux: cp, ls, mb (make bucket), rb (remove bucket).', 'Las rutas de S3 empiezan con s3://', 'STS es el servicio que sabe quién eres.'],
    learn: ['AWS CLI', 'S3 desde la terminal'],
    search: ['"aws cli s3 commands"'],
  },
  {
    id: 'cl-8', track: 'cloud', level: 2, lesson: 'l-cloud-desplegar', title: 'La terminal de Azure',
    lang: 'bash',
    brief: `Escribe, uno por línea, los comandos de **az** para:
1. iniciar sesión,
2. crear el grupo de recursos **rg-forja** en la región **westeurope**,
3. desplegar la app de la carpeta actual en **Container Apps** con el nombre **tiempo**, dentro de ese grupo,
4. listar tus grupos de recursos,
5. borrar el grupo **rg-forja** (y con él, todo lo de dentro).`,
    starter: `# 1. entrar
# 2. crear grupo de recursos
# 3. desplegar en Container Apps
# 4. listar grupos
# 5. borrar el grupo
`,
    solution: `az login
az group create --name rg-forja --location westeurope
az containerapp up --name tiempo --resource-group rg-forja --source .
az group list --output table
az group delete --name rg-forja
`,
    checks: [
      [/az\s+login/, 'Inicias sesión', 'az login'],
      [/az\s+group\s+create\s+[^\n]*(--name|-n)\s+rg-forja[^\n]*(--location|-l)\s+westeurope|az\s+group\s+create\s+[^\n]*(--location|-l)\s+westeurope[^\n]*(--name|-n)\s+rg-forja/, 'Creas el grupo de recursos', 'az group create --name rg-forja --location westeurope', 2],
      [/az\s+containerapp\s+up\s+[^\n]*(--name|-n)\s+tiempo/, 'Despliegas con containerapp up', 'az containerapp up --name tiempo --resource-group rg-forja --source .', 2],
      [/az\s+containerapp\s+up\s+[^\n]*--source\s+\./, 'Desde la carpeta actual', '--source . construye con tu Dockerfile.'],
      [/az\s+group\s+list/, 'Listas los grupos', 'az group list --output table'],
      [/az\s+group\s+delete\s+[^\n]*(--name|-n)\s+rg-forja/, 'Borras el grupo', 'az group delete --name rg-forja', 2],
    ],
    hints: ['En Azure todo va dentro de un grupo de recursos: créalo primero.', 'Los comandos siguen el patrón: az <servicio> <acción> --opciones.', 'Borrar el grupo es la forma más fácil de no dejarte nada encendido.'],
    learn: ['Azure CLI', 'Grupos de recursos', 'Container Apps'],
    search: ['"az containerapp up --source"'],
  },
  {
    id: 'cl-9', track: 'cloud', level: 3, lesson: 'l-cloud-desplegar', title: 'Despliega en Google Cloud Run',
    lang: 'bash',
    brief: `Tu app **tiempo** tiene Dockerfile. Escribe, uno por línea, los comandos de **gcloud** para:
1. iniciar sesión,
2. elegir el proyecto **forja-123**,
3. desplegar en **Cloud Run** el servicio **tiempo** desde la carpeta actual, en la región **europe-west1** y **accesible por cualquiera**,
4. listar tus servicios de Cloud Run,
5. borrar el servicio **tiempo**.

Después, como comentario, explica qué variable de entorno debe leer tu app para saber en qué puerto escuchar.`,
    starter: `# 1. entrar
# 2. elegir proyecto
# 3. desplegar
# 4. listar
# 5. borrar

# Puerto:
`,
    solution: `gcloud auth login
gcloud config set project forja-123
gcloud run deploy tiempo --source . --region europe-west1 --allow-unauthenticated
gcloud run services list
gcloud run services delete tiempo --region europe-west1

# Puerto: la app debe escuchar en 0.0.0.0 y en el puerto de la variable PORT,
# por ejemplo port = int(os.environ.get("PORT", 8080))
`,
    checks: [
      [/gcloud\s+auth\s+login/, 'Inicias sesión', 'gcloud auth login'],
      [/gcloud\s+config\s+set\s+project\s+forja-123/, 'Eliges el proyecto', 'gcloud config set project forja-123', 2],
      [/gcloud\s+run\s+deploy\s+tiempo\s+[^\n]*--source\s+\./, 'Despliegas desde el código', 'gcloud run deploy tiempo --source . ...', 2],
      [/gcloud\s+run\s+deploy\s+[^\n]*--region[=\s]+europe-west1/, 'En europe-west1', '--region europe-west1'],
      [/gcloud\s+run\s+deploy\s+[^\n]*--allow-unauthenticated/, 'Accesible por cualquiera', '--allow-unauthenticated'],
      [/gcloud\s+run\s+services\s+list/, 'Listas los servicios', 'gcloud run services list'],
      [/gcloud\s+run\s+services\s+delete\s+tiempo/, 'Borras el servicio', 'gcloud run services delete tiempo --region europe-west1'],
      [/\bPORT\b/, 'La variable PORT', 'Cloud Run le dice a tu app el puerto en la variable PORT.', 2, { enComentario: true }],
    ],
    hints: ['Cloud Run construye la imagen por ti con --source .', 'Sin --allow-unauthenticated, la URL pide permisos.', 'Lee el puerto con os.environ.get("PORT", 8080).'],
    learn: ['gcloud', 'Cloud Run', 'Variable PORT'],
    search: ['"gcloud run deploy --source"'],
  },
  {
    id: 'cl-10', track: 'cloud', level: 3, lesson: 'l-cloud-desplegar', title: 'Practicar sin factura sorpresa',
    brief: `Acabas de crear tu cuenta en una nube para practicar. Escribe tu **lista de seguridad y gasto**, con al menos estas cosas y el **porqué** de cada una:
- cómo te enteras si empiezas a gastar dinero,
- cómo proteges la cuenta principal,
- qué haces con las claves de acceso,
- cómo sabes de qué proyecto es cada recurso,
- qué haces al terminar de practicar.`,
    starter: `1.
2.
3.
4.
5.
`,
    solution: `1. Alerta de presupuesto de 5 euros (AWS Budgets / Cost Management / Budgets de GCP), porque me avisa por email antes de que el gasto crezca.
2. MFA en la cuenta principal (root) y no la uso para el día a día: creo un usuario con los permisos justos. Así, si me roban la contraseña, no pueden entrar.
3. Las claves de acceso nunca van en el código ni en Git: uso aws configure sso o roles. Si se escapa una, la desactivo en ese momento.
4. Pongo etiquetas (tags) como proyecto=forja en cada recurso, para saber de dónde sale cada gasto.
5. Al terminar borro todo: el grupo de recursos en Azure, el proyecto en Google o cada recurso en AWS. Y reviso la factura por región.
`,
    checks: [
      [/presupuesto|budget/i, 'Alerta de presupuesto', 'Lo primero: una alerta de presupuesto.', 2],
      [/MFA|doble factor|2FA|dos factores|dos pasos/i, 'MFA', 'Activa el doble factor (MFA).', 2],
      [/ra[ií]z|root|cuenta principal/i, 'No usar la cuenta principal', 'La cuenta root solo para emergencias.'],
      [/(clave|credencial|secreto|access key)[^\n]*(git|c[oó]digo|repositorio)|(git|c[oó]digo|repositorio)[^\n]*(clave|credencial|secreto)/i, 'Claves fuera de Git', 'Nunca subas claves al código ni a Git.', 2],
      [/etiqueta|\btags?\b/i, 'Etiquetas', 'Etiqueta los recursos: proyecto=forja.'],
      [/borr|elimin|delete|apag/i, 'Borrar al terminar', 'Al terminar, borra lo que creaste.', 2],
      [/porque|para que|as[ií]|ya que/i, 'Explicas el porqué', 'Añade por qué haces cada cosa.'],
    ],
    hints: ['Piensa en qué puede salir mal: gastar sin saberlo, que entren en tu cuenta, que se filtre una clave.', 'En Azure, borrar el grupo de recursos borra todo lo de dentro.'],
    learn: ['Control de costes', 'Seguridad de la cuenta'],
    search: ['"aws budgets alert free tier"', '"azure cost management budget"'],
  },
  {
    id: 'cl-11', track: 'cloud', level: 3, lang: 'python', lesson: 'l-cloud-monitoreo', title: '¿Qué se rompió, y desde cuándo?',
    brief: `Suena la alarma: la tienda da errores. Tienes los registros del servidor, **en orden de hora**. Cada línea lleva la hora, la versión publicada, la ruta, el estado HTTP y los milisegundos:

~~~
10:02 v42 /pagar 500 1900
~~~

Escribe **diagnostico(lineas)**. Un **fallo** es un estado de **500 a 599**. Busca la ruta con **mayor proporción** de fallos entre sus peticiones y devuelve un diccionario con:
- **ruta**: esa ruta,
- **desde**: la hora de **su** primer fallo,
- **version**: la versión que había en ese momento,
- **porcentaje**: sus fallos de cada 100 peticiones, entero y redondeado hacia abajo.

Si no hay ningún fallo, devuelve **None**. No habrá empates.

Con esos cuatro datos ya sabes qué versión mirar, o a cuál volver.`,
    starter: `def diagnostico(lineas):
    peticiones = {}
    fallos = {}
    for linea in lineas:
        hora, version, ruta, estado, ms = linea.split()
        # cuenta las peticiones y los fallos de cada ruta
    return None
`,
    solution: `def diagnostico(lineas):
    peticiones = {}
    fallos = {}
    primero = {}
    for linea in lineas:
        hora, version, ruta, estado, ms = linea.split()
        peticiones[ruta] = peticiones.get(ruta, 0) + 1
        if 500 <= int(estado) <= 599:
            fallos[ruta] = fallos.get(ruta, 0) + 1
            primero.setdefault(ruta, (hora, version))
    if not fallos:
        return None
    peor = max(fallos, key=lambda r: fallos[r] / peticiones[r])
    desde, version = primero[peor]
    return {"ruta": peor, "desde": desde, "version": version, "porcentaje": fallos[peor] * 100 // peticiones[peor]}
`,
    checks: [
      [/>=\s*500|500\s*<=|>\s*499|499\s*<|startswith\s*\(\s*["']5["']|\[0\]\s*==\s*["']5["']|\/\/\s*100\s*==\s*5|range\s*\(\s*500/, 'Reconoces los fallos del servidor', '500 <= int(estado) <= 599', 2],
      [/setdefault\s*\(|not\s+in\s+\w+|is\s+None/, 'Guardas solo el primer fallo', 'primero.setdefault(ruta, (hora, version)) no pisa lo que ya había.', 2],
      [/\bmax\s*\(|sorted\s*\(|\.sort\s*\(|>\s*\w+/, 'Comparas las rutas', 'max(fallos, key=lambda r: fallos[r] / peticiones[r])', 2],
      [/["']porcentaje["']/, 'Das el porcentaje', '"porcentaje": fallos[peor] * 100 // peticiones[peor]', 2],
    ],
    hints: ['Lleva dos cuentas por ruta: peticiones y fallos.', 'Una ruta con 4 fallos en 44 peticiones está mejor que otra con 2 en 3.', 'dict.setdefault(clave, valor) guarda solo si la clave no estaba.', 'Un 404 suele ser culpa de quien pide. Un 500 es culpa tuya.'],
    learn: ['Leer registros', 'Proporción de errores', 'Relacionar el fallo con una versión'],
    search: ['sre.google monitoring distributed systems', 'developer.mozilla.org HTTP 5xx'],
  },
];

module.exports = { track, challenges };
