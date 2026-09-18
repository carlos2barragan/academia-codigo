// El recorrido "Mira → Entiende → Practica guiado" de Kubernetes paso a paso (k8s-1 a k8s-8).
// Todo usa un ejemplo PARECIDO al reto (otros nombres, imágenes y puertos), nunca su solución.

module.exports = {
  'k8s-1': {
    corto: 'Tu primer Pod',
    min: 7,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: una ficha de pedido',
        codigo: `# Tú no arrancas el programa a mano.
# Le entregas a Kubernetes una ficha:

#   "Quiero un contenedor redis
#    que se llame cache"

# Kubernetes la lee y lo pone en marcha.`,
        subtitulos: [
          'Kubernetes arranca y vigila contenedores por ti, en un grupo de máquinas llamado clúster.',
          'Tú describes lo que quieres en un archivo YAML, llamado manifiesto.',
          'La pieza más pequeña que puedes pedir es un Pod: una cápsula con uno o más contenedores.',
        ],
      },
      {
        titulo: 'Las cuatro partes',
        codigo: `apiVersion: v1      # versión del formulario
kind: Pod           # qué cosa pides
metadata:           # cómo se llama
  name: memoria
  labels:
    app: memoria
spec:               # qué quieres que tenga
  containers:
    - name: cache
      image: redis:7.4`,
        subtitulos: [
          'Todo manifiesto empieza igual: apiVersion, kind, metadata y spec.',
          'metadata es la ficha de identidad: el nombre y las etiquetas.',
          'Una etiqueta es una pegatina clave: valor para encontrar las cosas después.',
          'La sangría dice qué va dentro de qué: 2 espacios, nunca tabuladores.',
        ],
      },
      {
        titulo: 'Listas y puertos',
        codigo: `spec:
  containers:
    - name: cache          # el guion empieza un elemento
      image: redis:7.4     # programa y versión
      ports:               # otra lista
        - containerPort: 6379`,
        subtitulos: [
          'containers es una lista: cada contenedor empieza con un guion.',
          'La imagen lleva su versión después de los dos puntos. Así siempre sabes qué corre.',
          'containerPort dice en qué puerto escucha el programa. También va en una lista.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `metadata:
name: memoria        # mal: sin sangría
spec:
  containers:
    name: cache      # mal: falta el guion

metadata:
  name: memoria      # bien
spec:
  containers:
    - name: cache    # bien`,
        subtitulos: [
          'El error más común: la sangría. Sin espacios, name queda fuera de metadata.',
          'El segundo: olvidar el guion de la lista de contenedores.',
          'En el trabajo, usar image sin versión da sorpresas: un día arranca otra cosa distinta.',
        ],
      },
    ],
    traza: {
      codigo: `apiVersion: v1
kind: Pod
metadata:
  name: memoria
  labels:
    app: memoria
spec:
  containers:
    - name: cache
      image: redis:7.4
      ports:
        - containerPort: 6379`,
      titulo: 'Léelo como lo lee Kubernetes',
      pasos: [
        { l: 2, m: [['tipo', 'Pod']], nota: 'Kubernetes mira kind para saber qué le estás pidiendo.' },
        { l: 4, m: [['tipo', 'Pod'], ['nombre', 'memoria']], nota: 'El nombre del Pod. Con él lo buscarás después.' },
        { l: 6, m: [['nombre', 'memoria'], ['etiqueta', 'app: memoria']], nota: 'La etiqueta es la pegatina. Otras piezas encuentran el Pod por ella.' },
        { l: 9, m: [['etiqueta', 'app: memoria'], ['contenedor', 'cache']], nota: 'El guion abre el primer contenedor de la lista.' },
        { l: 10, m: [['contenedor', 'cache'], ['imagen', 'redis:7.4']], nota: 'Descarga esta imagen, si no la tiene ya, para arrancar el contenedor.' },
        { l: 12, m: [['contenedor', 'cache'], ['puerto', '6379']], nota: 'Anota el puerto en el que escucha el programa.' },
        { l: null, m: [['estado', 'Running']], s: 'NAME      READY   STATUS    RESTARTS\\nmemoria   1/1     Running   0', nota: 'El Pod ya está en marcha.' },
      ],
    },
    quiz: {
      pregunta: '¿En qué parte del manifiesto van el nombre y las etiquetas del Pod?',
      opciones: ['En spec', 'En metadata', 'En kind'],
      correcta: 1,
      porque: [
        'spec describe lo que el Pod tiene dentro: sus contenedores.',
        'Eso es. metadata es la ficha de identidad: name y labels.',
        'kind solo dice qué tipo de cosa es, por ejemplo Pod.',
      ],
    },
    guiado: {
      enunciado: 'Completa el Pod **cartel**: lleva la etiqueta **app: cartel** y un contenedor **servidor** con la imagen **httpd:2.4** en el puerto **80**.',
      codigo: `apiVersion: v1
kind: ___
metadata:
  name: cartel
  ___:
    app: cartel
spec:
  ___:
    ___ name: servidor
      image: httpd:2.4
      ports:
        - ___: 80`,
      huecos: [
        { ok: ['Pod'], pista: 'La pieza más pequeña de Kubernetes. Empieza con mayúscula.' },
        { ok: ['labels'], pista: 'La palabra en inglés para "etiquetas".' },
        { ok: ['containers'], pista: 'La lista de contenedores, en inglés y en plural.' },
        { ok: ['-'], pista: 'El símbolo que empieza cada elemento de una lista en YAML.' },
        { ok: ['containerPort'], pista: 'Puerto del contenedor, en una sola palabra: container y Port.' },
      ],
    },
  },

  'k8s-2': {
    corto: 'Comandos de kubectl',
    min: 7,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: el mando a distancia',
        codigo: `kubectl  VERBO  TIPO  NOMBRE

kubectl  get       services
kubectl  describe  service  tienda
kubectl  delete    service  tienda`,
        subtitulos: [
          'kubectl es el mando a distancia del clúster: desde tu terminal le das órdenes.',
          'Casi siempre se escribe igual: kubectl, el verbo, el tipo de cosa y su nombre.',
          'get lista, describe cuenta los detalles y delete borra.',
        ],
      },
      {
        titulo: 'Crear, mirar y borrar con un archivo',
        codigo: `kubectl apply -f carta.yaml    # haz lo que dice el archivo
kubectl get pods               # lista y estado
kubectl delete -f carta.yaml   # borra lo que el archivo creó`,
        subtitulos: [
          'apply significa: deja el clúster como dice este archivo. La opción -f indica el archivo.',
          'get pods enseña cada Pod con su estado: por ejemplo Running o Pending.',
          'delete con -f borra justo lo que ese archivo describe.',
        ],
      },
      {
        titulo: 'Investigar y asomarte',
        codigo: `kubectl logs carta             # lo que imprimió el programa
kubectl describe pod carta     # detalles y eventos
kubectl port-forward pod/carta 9090:3000
#                              tu PC : el Pod`,
        subtitulos: [
          'logs enseña lo que el programa ha escrito en su pantalla.',
          'describe termina con los eventos: ahí se ve, por ejemplo, que no pudo descargar la imagen.',
          'port-forward abre un túnel: el primer número es el puerto de tu PC y el segundo, el del Pod.',
          'Con ese túnel abierto, entras en http://localhost:9090 en tu navegador.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `kubectl port-forward pod/carta 3000:9090   # mal: al revés
kubectl port-forward pod/carta 9090:3000   # bien

kubectl delete carta.yaml       # mal: falta -f
kubectl delete -f carta.yaml    # bien`,
        subtitulos: [
          'El error más común: poner los puertos al revés. Primero siempre tu PC.',
          'Para trabajar con un archivo hace falta -f. Sin él, kubectl no sabe que es un archivo.',
          'Cuando algo falla, el orden de investigación es: get, describe y logs.',
        ],
      },
    ],
    traza: {
      codigo: `kubectl apply -f carta.yaml
kubectl get pods
kubectl describe pod carta
kubectl logs carta
kubectl port-forward pod/carta 9090:3000`,
      titulo: 'Una investigación de verdad',
      pasos: [
        { l: 1, m: [['Pod', 'creado']], s: 'pod/carta created', nota: 'apply envía el archivo al clúster, y este crea el Pod.' },
        { l: 2, m: [['estado', 'Running']], s: 'NAME    READY   STATUS    RESTARTS\\ncarta   1/1     Running   0', nota: 'Miras si está en marcha. 1/1 significa que su único contenedor está listo.' },
        { l: 3, m: [['estado', 'Running'], ['eventos', 'revisados']], nota: 'describe da la ficha completa del Pod. Los eventos del final cuentan qué le ha pasado.' },
        { l: 4, m: [['programa', 'escuchando en 3000']], s: 'Servidor en el puerto 3000', nota: 'logs enseña lo que imprimió tu programa. Aquí dice en qué puerto escucha.' },
        { l: 5, m: [['tu PC', '9090'], ['Pod', '3000']], s: 'Forwarding from 127.0.0.1:9090 -> 3000', nota: 'El túnel queda abierto mientras no cierres el comando.' },
      ],
    },
    quiz: {
      pregunta: 'Un Pod no arranca. ¿Qué comando te enseña los eventos para saber por qué?',
      opciones: ['kubectl get pods', 'kubectl describe pod', 'kubectl apply -f'],
      correcta: 1,
      porque: [
        'get te dice el estado, pero no la historia de lo que ha pasado.',
        'Eso es. Al final de describe aparecen los eventos, con el motivo del fallo.',
        'apply envía el archivo al clúster; no sirve para investigar.',
      ],
    },
    guiado: {
      enunciado: 'El archivo **reloj.yaml** crea un Pod llamado **reloj** que escucha en el puerto **5000**. Complétalo: créalo, mira sus logs, ábrelo en el puerto **7000** de tu PC y bórralo.',
      codigo: `kubectl ___ -f reloj.yaml
kubectl ___ pods
kubectl ___ reloj
kubectl ___ pod/reloj 7000:___
kubectl ___ -f reloj.yaml`,
      huecos: [
        { ok: ['apply', 'create'], pista: 'El verbo que significa "aplica este archivo".' },
        { ok: ['get'], pista: 'El verbo para listar cosas.' },
        { ok: ['logs'], pista: 'Lo que el programa ha imprimido, en una palabra.' },
        { ok: ['port-forward'], pista: 'Dos palabras en inglés unidas por un guion: reenviar el puerto.' },
        { ok: ['5000'], pista: 'Después de los dos puntos va el puerto del Pod.' },
        { ok: ['delete'], pista: 'Borrar, en inglés.' },
      ],
    },
  },

  'k8s-3': {
    corto: 'Deployments y réplicas',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: un encargado de turno',
        codigo: `# Pides: "siempre 2 cocineros"

#   cocina-a   trabajando
#   cocina-b   se cae  ->  entra cocina-c

# El encargado repone al que falta.`,
        subtitulos: [
          'Un Pod suelto que se borra no vuelve solo.',
          'Un Deployment es un encargado: tú dices cuántas copias quieres y él las mantiene.',
          'Cada copia se llama réplica. Si una muere, crea otra.',
        ],
      },
      {
        titulo: 'Las partes de un Deployment',
        codigo: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: cocina
spec:
  replicas: 2            # cuántas copias
  selector:
    matchLabels:         # cuáles son mías
      app: cocina
  template:              # cómo es cada copia
    metadata:
      labels:
        app: cocina`,
        subtitulos: [
          'Cambia la cabecera: apiVersion es apps/v1 y kind es Deployment.',
          'replicas dice cuántas copias quieres.',
          'selector dice qué etiqueta tienen los Pods que él cuida.',
          'template es el molde con el que fabrica cada Pod.',
        ],
      },
      {
        titulo: 'El molde es un Pod',
        codigo: `  template:
    metadata:
      labels:
        app: cocina
    spec:
      containers:
        - name: plancha
          image: menu:2.1
          ports:
            - containerPort: 3000`,
        subtitulos: [
          'Dentro de template va un Pod sin apiVersion ni kind: solo metadata y spec.',
          'Cada nivel hacia dentro suma 2 espacios.',
          'Los contenedores se escriben igual que en un Pod.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `selector:
  matchLabels:
    app: cocina
template:
  metadata:
    labels:
      app: cocinero   # mal: no coincide

      app: cocina     # bien`,
        subtitulos: [
          'El error más común: el selector y las etiquetas del molde dicen cosas distintas.',
          'Kubernetes rechaza el archivo, porque el encargado no reconocería a sus propios Pods.',
          'En el trabajo casi nunca creas Pods sueltos: los crea un Deployment.',
        ],
      },
    ],
    traza: {
      codigo: `kind: Deployment
metadata:
  name: cocina
spec:
  replicas: 2
  selector:
    matchLabels:
      app: cocina
  template:
    metadata:
      labels:
        app: cocina
    spec:
      containers:
        - name: plancha
          image: menu:2.1`,
      titulo: 'Así trabaja el encargado',
      ayuda: 'Es un fragmento: falta la línea apiVersion. Avanza y mira qué hace Kubernetes.',
      pasos: [
        { l: 5, m: [['quiere', '2 Pods']], nota: 'Anota cuántas copias debe haber.' },
        { l: 8, m: [['quiere', '2 Pods'], ['busca', 'app: cocina']], nota: 'Busca Pods con esa etiqueta. No encuentra ninguno.' },
        { l: 12, m: [['molde', 'app: cocina']], nota: 'Fabrica los Pods con el molde, y les pega la misma etiqueta que busca.' },
        { l: 16, m: [['Pods', '2 de 2'], ['imagen', 'menu:2.1']], nota: 'Los dos Pods arrancan con la misma imagen.' },
        { l: null, m: [['Pods', '2 de 2']], s: 'NAME     READY   UP-TO-DATE   AVAILABLE\\ncocina   2/2     2            2', nota: 'Si borras un Pod, vuelve a contar, ve 1 y crea otro.' },
      ],
    },
    quiz: {
      pregunta: 'Tienes un Deployment con 2 réplicas y borras un Pod a mano. ¿Qué pasa?',
      opciones: ['Se queda con 1 Pod', 'Crea otro para volver a tener 2', 'Se borra el Deployment entero'],
      correcta: 1,
      porque: [
        'Eso pasaría con Pods sueltos, sin nadie que los cuide.',
        'Eso es. El Deployment compara lo que pides con lo que hay y repone.',
        'Para borrar el Deployment hay que borrarlo a él, no a un Pod.',
      ],
    },
    guiado: {
      enunciado: 'Completa el Deployment **taller**: **4 réplicas**, etiqueta **app: taller** y contenedor con la imagen **mecanico:3.2**.',
      codigo: `apiVersion: apps/v1
kind: ___
metadata:
  name: taller
spec:
  ___: 4
  selector:
    ___:
      app: taller
  ___:
    metadata:
      labels:
        ___: taller
    spec:
      containers:
        - name: taller
          image: mecanico:3.2`,
      huecos: [
        { ok: ['Deployment'], pista: 'El tipo de objeto que mantiene las réplicas. Con mayúscula.' },
        { ok: ['replicas'], pista: 'La palabra para el número de copias.' },
        { ok: ['matchLabels'], pista: 'Dentro de selector: "las etiquetas que coinciden", match y Labels juntas.' },
        { ok: ['template'], pista: 'El molde, en inglés.' },
        { ok: ['app'], pista: 'La misma clave de etiqueta que usa el selector.' },
      ],
    },
  },

  'k8s-4': {
    corto: 'Un Service estable',
    min: 7,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: la centralita',
        codigo: `# Los Pods nacen y mueren, y cambian de IP.

# cliente  ->  centralita  ->  Pod a
#              (Service)   ->  Pod b

# Siempre llamas al mismo número.`,
        subtitulos: [
          'Cada Pod tiene su propia dirección, y esa dirección cambia cuando se repone.',
          'Un Service es una centralita: una dirección fija que reparte las llamadas.',
          'Encuentra a sus Pods por la etiqueta, no por el nombre.',
        ],
      },
      {
        titulo: 'Escribir el Service',
        codigo: `apiVersion: v1
kind: Service
metadata:
  name: cocina
spec:
  selector:
    app: cocina        # a quién llamo
  ports:
    - port: 9000       # puerto del Service
      targetPort: 3000 # puerto del contenedor`,
        subtitulos: [
          'selector lleva la etiqueta directamente, sin matchLabels.',
          'port es el número de la centralita.',
          'targetPort es el puerto donde de verdad escucha el contenedor.',
          'ports es una lista, por eso lleva guion.',
        ],
      },
      {
        titulo: 'Verlo desde tu PC',
        codigo: `kubectl port-forward service/cocina 3333:9000
#                                   tu PC : Service

# Luego, en el navegador:
# http://localhost:3333`,
        subtitulos: [
          'El Service normal solo se ve desde dentro del clúster.',
          'Para probarlo, abres un túnel con port-forward hacia service/nombre.',
          'A la izquierda va el puerto de tu PC; a la derecha, el puerto del Service.',
          'Una línea que empieza con # es un comentario: sirve para dejar anotado el comando en el archivo.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `spec:
  selector:
    matchLabels:     # mal en un Service
      app: cocina

spec:
  selector:
    app: cocina      # bien`,
        subtitulos: [
          'El error más común: copiar matchLabels del Deployment. El Service no lo usa.',
          'Otro clásico: confundir port con targetPort.',
          'Si la etiqueta no coincide, el Service existe pero no tiene a quién llamar.',
        ],
      },
    ],
    traza: {
      codigo: `kind: Service
metadata:
  name: cocina
spec:
  selector:
    app: cocina
  ports:
    - port: 9000
      targetPort: 3000`,
      titulo: 'El camino de una petición',
      pasos: [
        { l: 6, m: [['Pods encontrados', '2']], nota: 'El Service busca todos los Pods con la etiqueta app: cocina.' },
        { l: 3, m: [['dirección', 'cocina:9000']], nota: 'Dentro del clúster, los demás lo llaman por su nombre: cocina.' },
        { l: 8, m: [['llega al puerto', '9000']], nota: 'Una petición entra por el puerto del Service.' },
        { l: 9, m: [['llega al puerto', '9000'], ['sale al puerto', '3000']], nota: 'El Service la manda al puerto 3000 de uno de los Pods.' },
        { l: null, m: [['respuesta', 'recibida']], nota: 'Aunque un Pod se reponga con otra IP, quien llama no se entera.' },
      ],
    },
    quiz: {
      pregunta: '¿Qué indica targetPort en un Service?',
      opciones: ['El puerto de tu PC', 'El puerto del contenedor', 'El número de réplicas'],
      correcta: 1,
      porque: [
        'El puerto de tu PC solo aparece en port-forward, no en el Service.',
        'Eso es. port es el del Service y targetPort el del contenedor.',
        'Las réplicas las decide el Deployment.',
      ],
    },
    guiado: {
      enunciado: 'Completa el Service **taller**: escucha en el **7000**, manda a los contenedores en el **4000** (etiqueta **app: taller**) y se prueba en tu PC en el puerto **7777**.',
      codigo: `apiVersion: v1
kind: ___
metadata:
  name: taller
spec:
  ___:
    app: taller
  ports:
    - ___: 7000
      ___: 4000

# kubectl port-forward ___/taller 7777:___`,
      huecos: [
        { ok: ['Service'], pista: 'El tipo de objeto que hace de centralita. Con mayúscula.' },
        { ok: ['selector'], pista: 'La palabra que elige a los Pods por etiqueta.' },
        { ok: ['port'], pista: 'El puerto del propio Service.' },
        { ok: ['targetPort'], pista: 'El puerto destino: target y Port juntas.' },
        { ok: ['service', 'svc'], pista: 'El tipo de cosa al que abres el túnel, en minúscula.' },
        { ok: ['7000'], pista: 'A la derecha va el puerto en el que escucha el Service.' },
      ],
    },
  },

  'k8s-5': {
    corto: 'ConfigMap y Secret',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: la nota y la caja fuerte',
        codigo: `# La misma imagen, distinta configuración:

# ConfigMap  ->  nota en la nevera
#                IDIOMA: es

# Secret     ->  caja fuerte
#                API_TOKEN: abc123`,
        subtitulos: [
          'La configuración no se mete dentro de la imagen: se le entrega al arrancar.',
          'Lo que no es secreto va en un ConfigMap.',
          'Contraseñas y claves van en un Secret.',
        ],
      },
      {
        titulo: 'Escribir los dos',
        codigo: `apiVersion: v1
kind: ConfigMap
metadata:
  name: cocina-config
data:
  IDIOMA: es
---
apiVersion: v1
kind: Secret
metadata:
  name: cocina-claves
type: Opaque
stringData:
  API_TOKEN: abc123`,
        subtitulos: [
          'El ConfigMap guarda pares clave: valor dentro de data.',
          'En el Secret, stringData te deja escribir el texto tal cual. type: Opaque es el tipo normal.',
          'Tres guiones separan dos objetos dentro del mismo archivo.',
        ],
      },
      {
        titulo: 'Entregárselos al contenedor',
        codigo: `env:
  - name: IDIOMA
    valueFrom:
      configMapKeyRef:
        name: cocina-config
        key: IDIOMA
  - name: API_TOKEN
    valueFrom:
      secretKeyRef:
        name: cocina-claves
        key: API_TOKEN`,
        subtitulos: [
          'env es la lista de variables de entorno del contenedor.',
          'valueFrom significa: el valor no está aquí, tráelo de otro sitio.',
          'configMapKeyRef lo trae de un ConfigMap; secretKeyRef, de un Secret.',
          'name es el nombre del objeto y key es la clave que quieres de dentro.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `secretKeyRef:
  name: API_TOKEN       # mal: eso es la clave
  key: cocina-claves

secretKeyRef:
  name: cocina-claves   # bien: el objeto
  key: API_TOKEN        # bien: la clave`,
        subtitulos: [
          'El error más común: cruzar name y key.',
          'Ojo en el trabajo: un Secret solo va codificado en base64, no cifrado.',
          'Por eso un archivo con contraseñas de verdad no se sube a Git.',
        ],
      },
    ],
    traza: {
      codigo: `kind: ConfigMap
metadata:
  name: cocina-config
data:
  IDIOMA: es
---
env:
  - name: IDIOMA
    valueFrom:
      configMapKeyRef:
        name: cocina-config
        key: IDIOMA`,
      titulo: 'Cómo llega el valor al programa',
      ayuda: 'Es un resumen con las partes importantes. Avanza y sigue el valor.',
      pasos: [
        { l: 3, m: [['ConfigMap', 'cocina-config']], nota: 'Primero se guarda la nota con su nombre.' },
        { l: 5, m: [['ConfigMap', 'cocina-config'], ['IDIOMA', 'es']], nota: 'Dentro hay una clave y su valor.' },
        { l: 8, m: [['variable', 'IDIOMA']], nota: 'El contenedor pide una variable de entorno llamada IDIOMA.' },
        { l: 11, m: [['busca en', 'cocina-config']], nota: 'name dice en qué ConfigMap mirar.' },
        { l: 12, m: [['busca en', 'cocina-config'], ['clave', 'IDIOMA']], nota: 'key dice qué dato coger de él.' },
        { l: null, m: [['IDIOMA', 'es']], nota: 'El programa arranca y ve IDIOMA=es en su entorno.' },
      ],
    },
    quiz: {
      pregunta: '¿Dónde guardarías la contraseña de la base de datos?',
      opciones: ['En un ConfigMap', 'En un Secret', 'Dentro de la imagen'],
      correcta: 1,
      porque: [
        'El ConfigMap es para configuración que no pasa nada si se ve.',
        'Eso es. Y además se limita quién puede leer los Secrets.',
        'Quien tenga la imagen tendría la contraseña, y cambiarla obligaría a reconstruirla.',
      ],
    },
    guiado: {
      enunciado: 'Completa: el ConfigMap **taller-config** guarda **ZONA: norte**, el Secret **taller-claves** guarda **PIN**, y el contenedor lee los dos.',
      codigo: `kind: ConfigMap
metadata:
  name: taller-config
___:
  ZONA: norte
___
kind: Secret
metadata:
  name: taller-claves
___:
  PIN: "4321"
---
env:
  - name: ZONA
    valueFrom:
      ___:
        name: taller-config
        key: ZONA
  - name: PIN
    valueFrom:
      ___:
        name: taller-claves
        ___: PIN`,
      huecos: [
        { ok: ['data'], pista: 'La sección de datos de un ConfigMap.' },
        { ok: ['---'], pista: 'El separador entre dos objetos: tres signos iguales entre sí.' },
        { ok: ['stringData'], pista: 'La sección del Secret para escribir texto normal: string y Data.' },
        { ok: ['configMapKeyRef'], pista: 'Referencia a una clave de un ConfigMap: configMap, Key, Ref.' },
        { ok: ['secretKeyRef'], pista: 'Igual que la anterior, pero para un Secret.' },
        { ok: ['key'], pista: 'La palabra que dice qué clave coger.' },
      ],
    },
  },

  'k8s-6': {
    corto: 'Salud y recursos',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: el chequeo médico',
        codigo: `# Dos preguntas distintas:

# readiness:  "¿puedes atender ya?"
#   no  ->  no le mandes clientes

# liveness:   "¿sigues vivo?"
#   no  ->  reinícialo`,
        subtitulos: [
          'Un programa puede estar arrancado y aun así no servir: está cargando o se ha quedado colgado.',
          'readinessProbe decide si el Pod recibe tráfico.',
          'livenessProbe decide si hay que reiniciar el contenedor.',
        ],
      },
      {
        titulo: 'Escribir las probes',
        codigo: `containers:
  - name: plancha
    image: menu:2.1
    readinessProbe:
      httpGet:
        path: /listo
        port: 3000
    livenessProbe:
      httpGet:
        path: /vivo
        port: 3000
      initialDelaySeconds: 15`,
        subtitulos: [
          'httpGet hace una visita web al contenedor: una ruta y un puerto.',
          'Si responde bien, aprueba el chequeo. Si falla varias veces seguidas, actúa.',
          'initialDelaySeconds espera unos segundos antes del primer chequeo.',
          'Las dos van dentro del contenedor, al mismo nivel que image.',
        ],
      },
      {
        titulo: 'Cuánta máquina puede usar',
        codigo: `    resources:
      requests:        # lo que le reservan
        cpu: 50m
        memory: 64Mi
      limits:          # su tope
        cpu: 200m
        memory: 128Mi`,
        subtitulos: [
          'requests es la reserva: con ella Kubernetes elige en qué máquina cabe el Pod.',
          'limits es el tope que no puede pasar.',
          '50m de cpu son 50 milésimas de un procesador. Mi son megas.',
          'Si se pasa de cpu, va más lento. Si se pasa de memoria, lo matan y se reinicia.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `    resources:
    requests:          # mal: fuera de resources
      cpu: 50m

    resources:
      requests:        # bien: dentro
        cpu: 50m`,
        subtitulos: [
          'El error más común: la sangría. requests y limits van dentro de resources.',
          'En el trabajo: una livenessProbe sin margen reinicia sin parar a un programa lento al arrancar.',
          'Sin requests, el clúster reparte a ciegas.',
        ],
      },
    ],
    traza: {
      codigo: `containers:
  - name: plancha
    image: menu:2.1
    readinessProbe:
      httpGet: { path: /listo, port: 3000 }
    livenessProbe:
      httpGet: { path: /vivo, port: 3000 }
    resources:
      requests: { cpu: 50m, memory: 64Mi }
      limits: { cpu: 200m, memory: 128Mi }`,
      titulo: 'La vida de un contenedor vigilado',
      ayuda: 'Aquí las llaves { } son una forma corta de escribir lo mismo en una línea.',
      pasos: [
        { l: 9, m: [['reservado', '50m y 64Mi']], nota: 'Kubernetes busca una máquina con ese hueco libre y coloca el Pod.' },
        { l: 5, m: [['listo', 'no'], ['tráfico', 'ninguno']], nota: 'El programa aún está cargando: /listo falla y no le llegan clientes.' },
        { l: 5, m: [['listo', 'sí'], ['tráfico', 'entrando']], nota: 'Ya responde bien: el Service empieza a mandarle peticiones.' },
        { l: 7, m: [['vivo', 'no'], ['acción', 'reinicio']], nota: 'Un día se cuelga: /vivo falla varias veces y Kubernetes reinicia el contenedor.' },
        { l: 10, m: [['tope de memoria', '128Mi']], nota: 'Y en todo momento, si pide más memoria que el tope, lo matan y vuelve a arrancar.' },
      ],
    },
    quiz: {
      pregunta: 'Falla la readinessProbe de un Pod. ¿Qué hace Kubernetes?',
      opciones: ['Lo reinicia', 'Deja de mandarle tráfico', 'Borra el Deployment'],
      correcta: 1,
      porque: [
        'Reiniciar es lo que hace cuando falla la livenessProbe.',
        'Eso es. El Pod sigue ahí, pero el Service no le manda peticiones hasta que vuelva a responder.',
        'Una prueba fallida nunca borra el Deployment.',
      ],
    },
    guiado: {
      enunciado: 'Completa el contenedor **taller** (puerto **4000**, ruta **/estado**): reserva 200m y 100Mi, con tope de 400m y 200Mi.',
      codigo: `containers:
  - name: taller
    image: mecanico:3.2
    ___:
      httpGet:
        path: /estado
        port: 4000
    ___:
      httpGet:
        ___: /estado
        port: 4000
    ___:
      ___:
        cpu: 200m
        memory: 100Mi
      ___:
        cpu: 400m
        memory: 200Mi`,
      huecos: [
        { ok: ['readinessProbe', 'livenessProbe'], pista: 'La prueba de "¿puedes atender ya?": readiness y Probe.' },
        { ok: ['livenessProbe', 'readinessProbe'], pista: 'La prueba de "¿sigues vivo?": liveness y Probe.' },
        { ok: ['path'], pista: 'La palabra para la ruta de la visita web.' },
        { ok: ['resources'], pista: 'El bloque que agrupa la reserva y el tope: "recursos" en inglés.' },
        { ok: ['requests'], pista: 'Lo que se reserva.' },
        { ok: ['limits'], pista: 'El tope.' },
      ],
    },
  },

  'k8s-7': {
    corto: 'Escalar y actualizar',
    min: 7,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: cambiar ruedas en marcha',
        codigo: `# versión vieja:  A  A  A

#                 B  A  A
#                 B  B  A
# versión nueva:  B  B  B`,
        subtitulos: [
          'Un Deployment actualiza poco a poco: entran Pods nuevos y salen los viejos.',
          'Así la aplicación no se corta. Se llama rolling update.',
          'Y si la versión nueva falla, se puede volver a la anterior.',
        ],
      },
      {
        titulo: 'Más copias y nueva imagen',
        codigo: `# Deployment "pagos", contenedor "api"

kubectl scale deployment pagos --replicas=2

kubectl set image deployment/pagos api=pagos:3.0
#                            contenedor=imagen`,
        subtitulos: [
          'scale cambia cuántas copias hay.',
          'set image cambia la imagen y empieza la actualización.',
          'Antes del signo igual va el nombre del contenedor, no el del Deployment.',
        ],
      },
      {
        titulo: 'Vigilar, volver atrás y mirar todo',
        codigo: `kubectl rollout status deployment/pagos
kubectl rollout undo deployment/pagos

kubectl get deployments -A`,
        subtitulos: [
          'rollout es la familia de comandos de las actualizaciones.',
          'status se queda esperando y te cuenta cómo avanza.',
          'undo devuelve el Deployment a la versión anterior.',
          'Un namespace es como una carpeta del clúster. Con -A miras en todas a la vez.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# mal: repite el nombre del Deployment
kubectl set image deployment/pagos pagos=pagos:3.0

# bien: nombre del contenedor
kubectl set image deployment/pagos api=pagos:3.0`,
        subtitulos: [
          'El error más común: no usar el nombre del contenedor antes del igual.',
          'Muchas veces se llama igual que el Deployment y por eso se confunden.',
          'En el trabajo, cambia también el archivo YAML en Git: si no, el próximo apply deshace tu cambio.',
        ],
      },
    ],
    traza: {
      codigo: `kubectl scale deployment pagos --replicas=2
kubectl set image deployment/pagos api=pagos:3.0
kubectl rollout status deployment/pagos
kubectl rollout undo deployment/pagos
kubectl get pods -A`,
      titulo: 'Una actualización que sale mal',
      pasos: [
        { l: 1, m: [['copias', '2'], ['imagen', 'pagos:2.9']], s: 'deployment.apps/pagos scaled', nota: 'Ahora hay 2 Pods con la versión que ya corría.' },
        { l: 2, m: [['copias', '2'], ['imagen', 'pagos:3.0']], s: 'deployment.apps/pagos image updated', nota: 'Pides la versión nueva. Empiezan a entrar Pods nuevos.' },
        { l: 3, m: [['actualización', 'atascada']], s: 'Waiting for deployment "pagos" rollout to finish...', nota: 'El comando sigue esperando: los Pods nuevos no llegan a estar listos. Lo cortas con Ctrl+C.' },
        { l: 4, m: [['imagen', 'pagos:2.9']], s: 'deployment.apps/pagos rolled back', nota: 'Vuelves a la versión que funcionaba.' },
        { l: 5, m: [['namespaces', 'todos']], nota: 'Revisas los Pods de todo el clúster para confirmar que están bien.' },
      ],
    },
    quiz: {
      pregunta: 'La versión nueva falla en producción. ¿Qué comando vuelve a la anterior?',
      opciones: ['kubectl rollout undo', 'kubectl rollout status', 'kubectl scale'],
      correcta: 0,
      porque: [
        'Eso es. undo recupera la versión anterior del Deployment.',
        'status solo informa de cómo va; no cambia nada.',
        'scale cambia el número de copias, no la versión.',
      ],
    },
    guiado: {
      enunciado: 'El Deployment **correo** tiene un contenedor llamado **envios**. Súbelo a **4** copias, ponle la imagen **envios:5.2**, vigila, vuelve atrás y mira los Pods de todos los namespaces.',
      codigo: `kubectl ___ deployment correo --replicas=4
kubectl set image deployment/correo ___=envios:5.2
kubectl ___ status deployment/correo
kubectl rollout ___ deployment/correo
kubectl get pods ___`,
      huecos: [
        { ok: ['scale'], pista: 'El verbo "escalar" en inglés.' },
        { ok: ['envios'], pista: 'Antes del igual va el nombre del contenedor.' },
        { ok: ['rollout'], pista: 'La familia de comandos de las actualizaciones.' },
        { ok: ['undo'], pista: 'La palabra "deshacer" en inglés.' },
        { ok: ['-A', '--all-namespaces'], pista: 'Un guion y una A mayúscula.' },
      ],
    },
  },

  'k8s-8': {
    corto: 'Ingress: la puerta web',
    min: 7,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: el recepcionista',
        codigo: `# Internet
#    |
#  Ingress     "¿por quién preguntas?"
#    |-- blog.local    ->  Service blog
#    |-- tienda.local  ->  Service tienda`,
        subtitulos: [
          'Un Ingress es la puerta de entrada web al clúster.',
          'Mira el nombre de la web y la ruta, y envía la petición al Service que toca.',
          'Necesita un programa que lo atienda, llamado controlador de Ingress.',
        ],
      },
      {
        titulo: 'Escribir una regla',
        codigo: `apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: blog
spec:
  rules:
    - host: blog.local        # qué web
      http:
        paths:
          - path: /           # qué ruta
            pathType: Prefix`,
        subtitulos: [
          'rules es una lista de reglas. Cada una empieza con un guion.',
          'host es el nombre que se escribe en el navegador.',
          'paths es otra lista: las rutas dentro de esa web.',
          'Prefix significa: todo lo que empiece por esa ruta. Con / entra todo.',
        ],
      },
      {
        titulo: 'A dónde mandarlo',
        codigo: `            backend:
              service:
                name: blog
                port:
                  number: 8000`,
        subtitulos: [
          'backend dice quién atiende esa ruta.',
          'Siempre es un Service, nunca un Pod.',
          'number es el puerto del Service, no el del contenedor.',
          'backend va a la misma altura que path y pathType.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `backend:
  service: blog        # mal
  port: 8000           # mal

backend:
  service:
    name: blog         # bien
    port:
      number: 8000     # bien`,
        subtitulos: [
          'El error más común: acortar la estructura. service y port llevan cosas dentro.',
          'El nombre y el puerto deben ser los del Service que ya existe.',
          'Si no hay controlador de Ingress instalado, el archivo se guarda pero nada atiende.',
        ],
      },
    ],
    traza: {
      codigo: `rules:
  - host: blog.local
    http:
      paths:
        - path: /
          pathType: Prefix
          backend:
            service:
              name: blog
              port:
                number: 8000`,
      titulo: 'El camino de una visita',
      ayuda: 'Alguien abre http://blog.local/noticias. Avanza y mira cómo decide.',
      pasos: [
        { l: 2, m: [['web pedida', 'blog.local']], nota: 'El nombre coincide con esta regla.' },
        { l: 5, m: [['web pedida', 'blog.local'], ['ruta', '/noticias']], nota: 'La ruta /noticias empieza por /, así que entra.' },
        { l: 6, m: [['coincide', 'sí']], nota: 'Prefix compara el principio de la ruta.' },
        { l: 9, m: [['destino', 'Service blog']], nota: 'Elige el Service que atenderá.' },
        { l: 11, m: [['destino', 'blog:8000']], nota: 'Envía la petición al puerto 8000 del Service, y este a uno de sus Pods.' },
      ],
    },
    quiz: {
      pregunta: '¿A qué apunta el backend de un Ingress?',
      opciones: ['A un Pod', 'A un Service', 'A un ConfigMap'],
      correcta: 1,
      porque: [
        'Los Pods cambian de dirección; por eso nunca se apunta a ellos directamente.',
        'Eso es. El Ingress manda al Service, y el Service reparte entre los Pods.',
        'Un ConfigMap guarda configuración, no atiende visitas.',
      ],
    },
    guiado: {
      enunciado: 'Completa el Ingress **fotos**: las visitas a **fotos.local** van al Service **galeria** en el puerto **5000**.',
      codigo: `apiVersion: networking.k8s.io/v1
kind: ___
metadata:
  name: fotos
spec:
  ___:
    - ___: fotos.local
      http:
        paths:
          - path: /
            pathType: ___
            ___:
              service:
                name: galeria
                port:
                  ___: 5000`,
      huecos: [
        { ok: ['Ingress'], pista: 'El tipo de objeto que es la puerta de entrada web.' },
        { ok: ['rules'], pista: '"Reglas" en inglés.' },
        { ok: ['host'], pista: 'La palabra para el nombre de la web.' },
        { ok: ['Prefix'], pista: 'El tipo que compara el principio de la ruta. Con mayúscula.' },
        { ok: ['backend'], pista: 'La parte que dice quién atiende.' },
        { ok: ['number'], pista: 'Dentro de port, la palabra para el número de puerto.' },
      ],
    },
  },
};
