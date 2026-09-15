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
};
