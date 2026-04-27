// Proyectos para tu GitHub: uno al final de cada etapa. Se entregan pegando el README del repositorio.
// Va al final de la Parte 1. Se corrige por rúbrica: comprueba que el README tiene enlace, cómo ejecutarlo y lo que pide cada proyecto.

const track = {
  id: 'proyectos', name: 'Proyectos para tu GitHub', lang: 'markdown', color: '#FF6B6B',
  blurb: 'Un proyecto pequeño al final de cada etapa, subido a GitHub con su README.',
  levels: { 1: 'Programar', 2: 'Empaquetar y desplegar', 3: 'Como en el trabajo' },
};

const plantilla = (repo, ejecutar) => `Repositorio: https://github.com/<tu-usuario>/${repo}

# <Nombre del proyecto>

<Qué hace, en una o dos frases.>

## Cómo ejecutarlo

${ejecutar}

## Ejemplo

<Lo que se ve al usarlo.>

## Qué aprendí

- <Una cosa que aprendiste.>
`;

// Comprobaciones que tienen todos los proyectos.
const comunes = [
  [/https:\/\/github\.com\/[A-Za-z0-9-]+\/[\w.-]+/, 'Enlace a tu repositorio', 'Pon en la primera línea la URL de tu repositorio: https://github.com/tu-usuario/proyecto', 2],
  [/^#\s+[^<\s]/m, 'Título', 'Empieza el README con "# Nombre del proyecto".'],
  [/##\s*Ejemplo[^\n]*\n+(?!\s*<)\s*\S/i, 'Un ejemplo', 'En "## Ejemplo" pega lo que se ve al usarlo.'],
  [/##\s*Qu[eé] aprend[ií][^\n]*\n+\s*[-*]\s*[^<\s]/i, 'Qué aprendiste', 'En "## Qué aprendí" escribe al menos una cosa con tus palabras.', 2],
];

const proyecto = (id, level, lesson, title, repo, ejecutar, brief, propias, solution, hints) => ({
  id, track: 'proyectos', level, lesson, title,
  brief: `${brief}

**Para entregarlo**, pega aquí el **README.md** de tu repositorio, con el enlace al repositorio en la primera línea. La lección del proyecto tiene los pasos, y la de cómo subir proyectos a GitHub explica el README.`,
  starter: plantilla(repo, ejecutar),
  solution,
  checks: [...comunes, ...propias],
  hints: hints.concat('Un README corto pero completo vale más que uno largo a medias.'),
  learn: ['Proyecto completo', 'README', 'Git y GitHub'],
  search: ['docs.github.com/es/get-started', '"how to write a good readme"'],
});

const challenges = [
  proyecto('pr-1', 1, 'l-proy-notas', 'Proyecto 1: calculadora de notas', 'notas', '<comando para ejecutarlo>',
    `Al terminar **Python paso a paso**. Escribe **notas.py**: pide las notas, calcula la **media**, la **más alta** y la **más baja**, y dice la media en palabras. Súbelo a GitHub con **varios commits**.`,
    [
      [/python3?\s+notas\.py/, 'Cómo ejecutarlo', 'En "## Cómo ejecutarlo": python notas.py', 2],
      [/media/i, 'Calcula la media', 'Explica que calcula la media.', 2],
      [/m[aá]s alta|m[aá]xim|mayor/i, 'La nota más alta', 'Tu programa también dice la nota más alta.'],
      [/m[aá]s baja|m[ií]nim|menor/i, 'La nota más baja', 'Y la más baja.'],
      [/(suspenso|aprobado|bien|notable|sobresaliente)/i, 'La nota en palabras', 'Muestra en el ejemplo la nota en palabras (Bien, Notable...).'],
    ],
    `Repositorio: https://github.com/carlos/notas

# Calculadora de notas

Pide las notas de un alumno y muestra la media, la nota más alta, la más baja y la media en palabras.

## Cómo ejecutarlo

    python notas.py

## Ejemplo

    ¿Cuántas notas? 3
    Nota 1: 7
    Nota 2: 4.5
    Nota 3: 8
    Media: 6.5 (Bien)
    Más alta: 8.0
    Más baja: 4.5

## Qué aprendí

- A dividir un programa en funciones: pedir, calcular y mostrar.
- Que input devuelve texto y hay que convertirlo con float.
- A subir un proyecto a GitHub con un commit por paso.
`,
    ['Sigue los pasos de la lección "Proyecto 1": un commit por paso.', 'max() y min() te dan la nota más alta y la más baja de una lista.']),

  proyecto('pr-2', 1, 'l-proy-texto', 'Proyecto 2: analizador de texto con pruebas', 'analizador', '<comando para ejecutarlo>\n\n<comando para pasar las pruebas>',
    `Al terminar **Lógica** y **Python**. Escribe **analizar.py**, que recibe un archivo de texto por la terminal y muestra las **líneas**, las **palabras**, las **10 palabras más repetidas** y la **más larga**. Con al menos **5 pruebas** en **test_analizar.py**.`,
    [
      [/python3?\s+analizar\.py\s+\S+\.txt/, 'Cómo ejecutarlo con un archivo', 'python analizar.py libro.txt', 2],
      [/\bpytest\b/, 'Cómo pasar las pruebas', 'Explica que las pruebas se pasan con pytest.', 2],
      [/m[aá]s repetidas|m[aá]s frecuentes|top/i, 'Las palabras más repetidas', 'Muestra en el ejemplo las palabras más repetidas.'],
      [/palabras/i, 'Cuenta palabras', 'Tu programa cuenta palabras.'],
    ],
    `Repositorio: https://github.com/carlos/analizador

# Analizador de texto

Lee un archivo de texto y muestra cuántas líneas y palabras tiene, las 10 palabras más repetidas y la más larga.

## Cómo ejecutarlo

    python analizar.py quijote.txt

Pruebas:

    pip install pytest
    pytest

## Ejemplo

    Líneas: 37862
    Palabras: 384260
    Más repetidas: que (20626), de (18217), y (18188) ...
    Más larga: bienintencionadamente

## Qué aprendí

- A leer archivos con with open y encoding utf-8.
- A contar con diccionarios y ordenar con sorted y key.
- A separar la lógica de los print para poder probarla con pytest.
`,
    ['Las funciones que solo devuelven (sin print) son las fáciles de probar.', 'sys.argv[1] es el primer argumento que escribes después del nombre del programa.']),

  proyecto('pr-3', 1, 'l-proy-tareas', 'Proyecto 3: tareas en la terminal', 'tareas', '<los comandos para usarlo>',
    `Al terminar **Git**. Escribe **tareas.py** con los subcomandos **añadir**, **listar**, **hecha** y **borrar**, guardando las tareas en **tareas.json**. Cada mejora en su **rama** y su **pull request**.`,
    [
      [/python3?\s+tareas\.py\s+a[ñn]adir/, 'Comando añadir', 'python tareas.py añadir "Estudiar Docker"', 2],
      [/python3?\s+tareas\.py\s+listar/, 'Comando listar', 'python tareas.py listar'],
      [/python3?\s+tareas\.py\s+hecha/, 'Comando hecha', 'python tareas.py hecha 1'],
      [/\.json\b|JSON/, 'Guarda en JSON', 'Explica que las tareas se guardan en tareas.json.'],
      [/pull request|\bPR\b|rama/i, 'Ramas y pull requests', 'Cuenta en el README que cada mejora se hizo en una rama con su pull request.', 2],
    ],
    `Repositorio: https://github.com/carlos/tareas

# Tareas en la terminal

Una lista de tareas que se usa desde la terminal y se guarda en tareas.json.

## Cómo ejecutarlo

    python tareas.py añadir "Estudiar Docker"
    python tareas.py listar
    python tareas.py hecha 1
    python tareas.py borrar 1

## Ejemplo

    1. [ ] Estudiar Docker
    2. [x] Hacer el proyecto 2

## Cómo se hizo

Cada mejora (hecha, borrar, prioridades) se hizo en su propia rama y entró en main con un pull request.

## Qué aprendí

- A guardar y leer datos con json.
- A trabajar con ramas y pull requests como en un equipo.
`,
    ['git switch -c nombre-rama crea una rama; en GitHub te ofrece abrir el pull request al hacer push.', 'Pon tareas.json en el .gitignore: son tus datos, no código.']),

  proyecto('pr-4', 2, 'l-proy-api-docker', 'Proyecto 4: API del tiempo en Docker', 'tiempo-api', '<cómo arrancarla con Docker>',
    `Al terminar **Docker**. Escribe una API con Flask con las rutas **/salud** y **/tiempo?ciudad=...** (usando Open-Meteo), con su **Dockerfile**, **.dockerignore** y **compose.yaml**. Es la base de los proyectos 5 a 8.`,
    [
      [/docker\s+build\s+-t\s+\S+\s+\./, 'docker build', 'docker build -t tiempo:1.0 .', 2],
      [/docker\s+run\s+[^\n]*-p\s+\d+:\d+/, 'docker run con puerto', 'docker run --rm -p 8080:8080 tiempo:1.0', 2],
      [/docker\s+compose\s+up/, 'docker compose up', 'Explica también cómo arrancarla con docker compose up.'],
      [/\/salud/, 'Ruta /salud', 'Documenta la ruta /salud.'],
      [/\/tiempo\?ciudad=/, 'Ruta /tiempo', 'Documenta /tiempo?ciudad=Madrid con un ejemplo.', 2],
    ],
    `Repositorio: https://github.com/carlos/tiempo-api

# API del tiempo

Una API que devuelve la temperatura actual de una ciudad usando Open-Meteo.

## Cómo ejecutarlo

    docker build -t tiempo:1.0 .
    docker run --rm -p 8080:8080 tiempo:1.0

O con Compose:

    docker compose up

## Ejemplo

    GET /salud                 -> {"estado": "ok"}
    GET /tiempo?ciudad=Madrid  -> {"ciudad": "Madrid", "temperatura": 21.3}

## Qué aprendí

- A escribir una API con Flask y pedir datos a otra API con requests.
- A ordenar el Dockerfile para aprovechar la caché.
- A escuchar en 0.0.0.0 y en el puerto de PORT para que funcione dentro de un contenedor.
`,
    ['Primero que funcione en tu PC con python app.py; después el Dockerfile.', 'requests.get(url, params={...}, timeout=5).json() te da un diccionario.']),

  proyecto('pr-5', 2, 'l-proy-nube', 'Proyecto 5: tu API en internet', 'tiempo-api', '<el comando con el que la desplegaste>',
    `Al terminar **La nube**. Despliega la API del proyecto 4 en **Cloud Run**, **Azure Container Apps** o **AWS App Runner**. Documenta la **URL**, la **arquitectura**, **cuánto cuesta** y **cómo borrarla**.`,
    [
      [/gcloud\s+run\s+deploy|az\s+containerapp\s+up|App Runner|apprunner|ECS|Fargate/i, 'El comando o servicio de despliegue', 'Pon el comando con el que desplegaste (gcloud run deploy, az containerapp up...).', 2],
      [/https:\/\/(?!github\.com)\S+\.(run\.app|azurecontainerapps\.io|awsapprunner\.com|[a-z]{2,})\S*/, 'La URL pública', 'Pon la URL que te dio la nube (aunque luego la borres).', 2],
      [/cuesta|coste|costo|precio|gratuit|euros|d[oó]lares|\$/i, 'Cuánto cuesta', 'Explica cuánto cuesta (o que está en la capa gratuita).', 2],
      [/borr|delete|elimin/i, 'Cómo borrarlo', 'Explica cómo borrar lo que creaste.', 2],
      [/presupuesto|budget|MFA/i, 'Seguridad y gasto', 'Cuenta que activaste MFA y una alerta de presupuesto.'],
    ],
    `Repositorio: https://github.com/carlos/tiempo-api

# API del tiempo, en la nube

La API del proyecto 4 desplegada en Google Cloud Run.

## Cómo ejecutarlo

    gcloud run deploy tiempo --source . --region europe-west1 --allow-unauthenticated

URL (ya borrada, ver captura): https://tiempo-abc123-ew.a.run.app/tiempo?ciudad=Madrid

## Arquitectura

Usuario -> Cloud Run (mi contenedor) -> Open-Meteo

## Ejemplo

    curl https://tiempo-abc123-ew.a.run.app/salud
    {"estado": "ok"}

## Coste

Con poco tráfico entra en la capa gratuita de Cloud Run. Activé MFA y una alerta de presupuesto de 5 euros antes de desplegar.

## Cómo borrarlo

    gcloud run services delete tiempo --region europe-west1

## Qué aprendí

- Que un servicio gestionado construye y arranca mi imagen con un comando.
- A proteger la cuenta y controlar el gasto antes de crear nada.
`,
    ['Antes de desplegar: MFA y alerta de presupuesto.', 'Haz capturas y después borra el servicio: el README se queda.']),

  proyecto('pr-6', 3, 'l-proy-k8s', 'Proyecto 6: tu API en Kubernetes', 'tiempo-api', '<cómo arrancarla en kind>',
    `Al terminar **Kubernetes**. Ejecuta la API en un clúster de **kind** con un **Deployment** de 3 réplicas (probes en **/salud**), un **Service** y un **ConfigMap**, con los manifiestos en la carpeta **k8s/**.`,
    [
      [/kind\s+create\s+cluster/, 'Crear el clúster', 'kind create cluster --name tiempo'],
      [/kind\s+load\s+docker-image/, 'Cargar tu imagen', 'kind load docker-image tiempo:1.0 --name tiempo', 2],
      [/kubectl\s+apply\s+-f\s+k8s/, 'kubectl apply -f k8s/', 'kubectl apply -f k8s/', 2],
      [/kubectl\s+port-forward/, 'Verla en el navegador', 'kubectl port-forward service/tiempo 8080:80'],
      [/rollout|r[eé]plica|probe/i, 'Réplicas, probes o actualizaciones', 'Cuenta qué pasó al borrar un pod o al hacer el rolling update.', 2],
    ],
    `Repositorio: https://github.com/carlos/tiempo-api

# API del tiempo, en Kubernetes

La API corriendo en un clúster de kind con 3 réplicas, probes en /salud y configuración en un ConfigMap.

## Cómo ejecutarlo

    kind create cluster --name tiempo
    docker build -t tiempo:1.0 .
    kind load docker-image tiempo:1.0 --name tiempo
    kubectl apply -f k8s/
    kubectl port-forward service/tiempo 8080:80

## Ejemplo

    kubectl get pods
    tiempo-7d9c6b8f5-2xkqp   1/1   Running
    tiempo-7d9c6b8f5-8hzvn   1/1   Running
    tiempo-7d9c6b8f5-tq4lm   1/1   Running

Al borrar un pod a mano, el Deployment creó otro en segundos. Con tiempo:1.1 el rolling update cambió las réplicas una a una sin cortar el servicio, y rollout undo volvió atrás.

## Qué aprendí

- Que Kubernetes mantiene las réplicas que pido aunque borre pods.
- A usar /salud en la readinessProbe y la livenessProbe.
`,
    ['kind no ve tus imágenes locales hasta que haces kind load docker-image.', 'kubectl apply -f k8s/ aplica todos los archivos de la carpeta.']),

  proyecto('pr-7', 3, 'l-proy-terraform', 'Proyecto 7: infraestructura con Terraform', 'tiempo-api', '<los comandos de Terraform>',
    `Al terminar **Terraform**. En la carpeta **infra/** del repositorio, describe con Terraform varias copias de tu API (provider de Docker), con **variables**, **outputs** y el **.gitignore** de Terraform.`,
    [
      [/terraform\s+init/, 'terraform init', 'terraform init'],
      [/terraform\s+plan/, 'terraform plan', 'terraform plan'],
      [/terraform\s+apply/, 'terraform apply', 'terraform apply', 2],
      [/terraform\s+destroy/, 'terraform destroy', 'Explica cómo borrarlo: terraform destroy', 2],
      [/terraform\s+output|outputs?/i, 'Outputs', 'Muestra la salida de terraform output (las URLs).'],
      [/tfstate|estado/i, 'El estado fuera de Git', 'Cuenta que el estado (.tfstate) no se sube a Git.', 2],
    ],
    `Repositorio: https://github.com/carlos/tiempo-api

# API del tiempo, con Terraform

La carpeta infra/ arranca varias copias de la API con el provider de Docker.

## Cómo ejecutarlo

    cd infra
    terraform init
    terraform plan
    terraform apply
    terraform destroy

## Ejemplo

    terraform output
    urls = {
      "azul"  = "http://localhost:8081"
      "verde" = "http://localhost:8082"
    }

## Notas

El estado (terraform.tfstate) y la carpeta .terraform están en el .gitignore. El .terraform.lock.hcl sí está en Git.

## Qué aprendí

- A crear varias copias con for_each en vez de copiar bloques.
- A leer el plan antes de hacer apply.
`,
    ['keep_locally = true en docker_image evita que destroy borre tu imagen.', 'Prueba en una carpeta limpia: si init, apply y destroy funcionan a la primera, está bien.']),

];

module.exports = { track, challenges };
