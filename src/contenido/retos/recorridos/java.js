// El recorrido "Mira → Entiende → Practica guiado" de los retos de Java (java-1 a java-6).
// Todo usa un ejemplo PARECIDO al reto, nunca su solución. En Java los pasos de "Míralo funcionar" van a mano.

module.exports = {
  'java-1': {
    corto: 'Clase, método y main',
    min: 7,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: una caja de herramientas',
        codigo: `public class Marcador {
    // aquí dentro van sus herramientas
}`,
        subtitulos: [
          'En Java todo el código vive dentro de una clase.',
          'La clase es como una caja de herramientas con nombre.',
          'Lo que va entre las llaves { } pertenece a esa clase.',
        ],
      },
      {
        titulo: 'Un método que calcula',
        codigo: `public class Marcador {
    public static int producto(int x, int y) {
        return x * y;
    }
}`,
        subtitulos: [
          'Un método es una herramienta de la caja: recibe datos y entrega un resultado.',
          'El int de antes del nombre dice qué entrega; los de los paréntesis, qué recibe.',
          'static significa que se puede usar sin crear un objeto.',
          'return entrega el resultado a quien llamó al método.',
        ],
      },
      {
        titulo: 'main: la puerta de entrada',
        codigo: `public class Marcador {
    public static int producto(int x, int y) {
        return x * y;
    }

    public static void main(String[] args) {
        System.out.println(producto(4, 5));   // 20
    }
}`,
        subtitulos: [
          'Java empieza a ejecutar el programa en main.',
          'void significa que main no entrega ningún valor.',
          'System.out.println enseña en pantalla lo que le pases.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `static int producto(int x, int y) {
    System.out.println(x * y);   // mal: imprime, pero no devuelve
}

static int producto(int x, int y) {
    return x * y;                // bien
}`,
        subtitulos: [
          'El error más común: imprimir cuando el método tiene que devolver.',
          'Si promete un int y no hace return, Java ni siquiera compila.',
          'Otro clásico: olvidar el punto y coma al final de una instrucción.',
        ],
      },
    ],
    traza: {
      codigo: `public class Reloj {
    public static int enMinutos(int horas, int sueltos) {
        return horas * 60 + sueltos;
    }

    public static void main(String[] args) {
        int total = enMinutos(2, 15);
        System.out.println(total);
    }
}`,
      titulo: 'Sigue el camino que hace Java',
      rotulo: 'Lo que se va sabiendo',
      pasos: [
        { l: 6, m: [], nota: 'Java empieza por main, aunque esté escrito debajo del otro método.' },
        { l: 7, m: [], nota: 'main llama a enMinutos y le pasa 2 y 15.' },
        { l: 2, m: [['horas', '2'], ['sueltos', '15']], nota: 'Cada número entra en su parámetro, en el mismo orden.' },
        { l: 3, m: [['horas', '2'], ['sueltos', '15'], ['devuelve', '135']], nota: 'Hace la cuenta y la entrega con return.' },
        { l: 7, m: [['total', '135']], nota: 'El valor devuelto se guarda en total.' },
        { l: 8, m: [['total', '135']], s: '135', nota: 'println enseña lo que hay en total.' },
        { l: null, m: [['total', '135']], s: '135', nota: 'Fin del programa.' },
      ],
    },
    quiz: {
      pregunta: 'En "static int producto(int x, int y)", ¿qué dice el int que va antes del nombre?',
      opciones: ['Que el método recibe un solo número', 'Que el método devuelve un número entero', 'Que el método imprime un número'],
      correcta: 1,
      porque: [
        'Lo que recibe va entre paréntesis, y ahí hay dos: x e y.',
        'Eso es. Es el tipo del valor que entrega con return.',
        'Para imprimir se usa System.out.println. El tipo de delante habla de lo que se devuelve.',
      ],
    },
    guiado: {
      enunciado: 'Completa la clase **Caja**: el método **vuelto** devuelve cuánto cambio hay que dar, y main lo imprime.',
      codigo: `public class Caja {
    public ___ int vuelto(int pago, int precio) {
        ___ pago - precio;
    }

    public static ___ main(String[] args) {
        System.out.___(vuelto(50, 35));
    }
}`,
      huecos: [
        { ok: ['static'], pista: 'La palabra que permite usar el método sin crear un objeto.' },
        { ok: ['return'], pista: 'La palabra que entrega el resultado.' },
        { ok: ['void'], pista: 'main no entrega nada: se dice con esta palabra.' },
        { ok: ['println', 'print'], pista: 'El método que enseña algo en pantalla.' },
      ],
    },
  },

  'java-2': {
    corto: 'Listas y condiciones',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: una lista que crece',
        codigo: `List<String> compras = new ArrayList<>();
compras.add("pan");
compras.add("leche");

compras.size();   // 2
compras.get(0);   // "pan"`,
        subtitulos: [
          'Una lista es una hoja donde apuntas cosas en orden.',
          'new ArrayList<>() te da la hoja en blanco; <String> dice que guardará textos.',
          'add escribe al final. get(0) lee la primera: las posiciones empiezan en 0.',
        ],
      },
      {
        titulo: 'Una vuelta por cada número',
        codigo: `List<String> pisos = new ArrayList<>();
for (int p = 1; p <= 4; p++) {
    pisos.add(String.valueOf(p));
}
// ["1", "2", "3", "4"]`,
        subtitulos: [
          'El for empieza en 1 y da vueltas mientras p <= 4: el 4 también entra.',
          'p++ suma 1 al terminar cada vuelta.',
          'La lista es de textos: String.valueOf(p) convierte el número en texto.',
        ],
      },
      {
        titulo: 'El resto: ¿es múltiplo?',
        codigo: `10 % 2    // 0: 10 es múltiplo de 2
10 % 3    // 1: sobra 1

if (d % 2 == 0 && d % 7 == 0) {
    // d es múltiplo de 2 Y de 7
}`,
        subtitulos: [
          '% da lo que sobra al dividir.',
          'Si no sobra nada (0), el número es múltiplo.',
          '&& significa "y": se tienen que cumplir las dos.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `// mal: el 14 es par y nunca llega a la segunda pregunta
if (d % 2 == 0)        plan.add("Regar");
else if (d % 14 == 0)  plan.add("Regar y abonar");

// bien: lo más exigente, primero
if (d % 14 == 0)       plan.add("Regar y abonar");
else if (d % 2 == 0)   plan.add("Regar");`,
        subtitulos: [
          'En una cadena if / else if solo se ejecuta la primera que se cumple.',
          'Si la pregunta general va antes, tapa a la especial.',
          'Regla: pregunta primero por el caso más exigente.',
        ],
      },
    ],
    traza: {
      codigo: `List<String> plan = new ArrayList<>();
for (int dia = 1; dia <= 4; dia++) {
    if (dia % 4 == 0)      plan.add("abonar");
    else if (dia % 2 == 0) plan.add("regar");
    else                   plan.add(String.valueOf(dia));
}
System.out.println(plan);`,
      titulo: 'El calendario de una planta',
      rotulo: 'Lo que lleva la lista',
      pasos: [
        { l: 1, m: [['plan', '[]']], nota: 'Se crea la lista vacía, antes del bucle.' },
        { l: 2, m: [['dia', '1'], ['plan', '[]']], nota: 'Primera vuelta: dia vale 1.' },
        { l: 5, m: [['dia', '1'], ['plan', '[1]']], nota: 'No es múltiplo de 4 ni de 2: se apunta el número como texto.' },
        { l: 4, m: [['dia', '2'], ['plan', '[1, regar]']], nota: 'El 2 no es múltiplo de 4, pero sí de 2.' },
        { l: 5, m: [['dia', '3'], ['plan', '[1, regar, 3]']], nota: 'El 3 no cumple nada: va como texto.' },
        { l: 3, m: [['dia', '4'], ['plan', '[1, regar, 3, abonar]']], nota: 'El 4 cumple la primera pregunta. Las otras ya no se miran, aunque también es par.' },
        { l: 7, m: [['plan', '[1, regar, 3, abonar]']], s: '[1, regar, 3, abonar]', nota: 'Se imprime la lista completa.' },
      ],
    },
    quiz: {
      pregunta: 'Preguntas primero d % 2 == 0 y después, con else if, d % 14 == 0. ¿Qué pasa con el día 14?',
      opciones: ['Entra en la primera, porque es par, y no llega a la segunda', 'Entra en las dos', 'Java elige la de 14 porque es más concreta'],
      correcta: 0,
      porque: [
        'Eso es. Gana la primera que se cumple: por eso la más exigente va arriba.',
        'Con else if solo se ejecuta una rama.',
        'Java no elige: lee de arriba abajo y se queda con la primera que se cumple.',
      ],
    },
    guiado: {
      enunciado: 'Completa **agenda(dias)**: cada 4 días hay gimnasio, cada 6 piscina, y si coinciden, "los dos". Los demás días va el número.',
      codigo: `static List<String> agenda(int dias) {
    List<String> plan = ___;
    for (int d = 1; d ___ dias; d++) {
        if (d ___ 12 == 0)     plan.add("los dos");
        else if (d % 4 == 0)   plan.add("gimnasio");
        else if (d % 6 == 0)   plan.add("piscina");
        else                   plan.add(String.___(d));
    }
    ___ plan;
}`,
      huecos: [
        { ok: ['new ArrayList<>()', 'new ArrayList<String>()'], pista: 'Crea una lista vacía: empieza por new.' },
        { ok: ['<='], pista: 'El último día también tiene que entrar.' },
        { ok: ['%'], pista: 'El símbolo que da el resto de una división.' },
        { ok: ['valueOf'], pista: 'String.algo(d) convierte el número en texto.' },
        { ok: ['return'], pista: 'La palabra que entrega la lista.' },
      ],
    },
  },

  'java-3': {
    corto: 'Encapsulación y excepciones',
    min: 8,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: una máquina con botones',
        codigo: `public class Tanque {
    private double litros;   // guardado dentro

    // desde fuera solo se usan los botones:
    // los métodos public
}`,
        subtitulos: [
          'Un objeto es como una máquina: los datos van dentro y los botones fuera.',
          'private impide que otros toquen litros directamente.',
          'Así nadie puede escribir que hay -300 litros.',
          'Un double sin valor empieza en 0.0.',
        ],
      },
      {
        titulo: 'Botones para cambiar y para mirar',
        codigo: `public void llenar(double cantidad) {
    litros += cantidad;      // litros = litros + cantidad
}

public double getLitros() {
    return litros;           // solo mirar
}

Tanque t = new Tanque();
t.llenar(20);
t.getLitros();               // 20.0`,
        subtitulos: [
          'new Tanque() fabrica un tanque con sus propios litros.',
          'void: llenar hace algo, pero no entrega nada.',
          'El método que solo deja leer un dato se suele llamar get + el nombre.',
          '+= suma al dato; -= le resta.',
        ],
      },
      {
        titulo: 'Decir que no: throw',
        codigo: `public void llenar(double cantidad) {
    if (cantidad <= 0) {
        throw new IllegalArgumentException("Cantidad no válida");
    }
    if (litros + cantidad > 50) {
        throw new IllegalArgumentException("No cabe");
    }
    litros += cantidad;
}`,
        subtitulos: [
          'throw lanza un error y el método se corta en esa línea.',
          'IllegalArgumentException significa: "me pasaste un valor que no sirve".',
          'Primero se comprueba todo; solo al final se cambia el dato.',
          'Cada botón que cambia el dato lleva sus reglas: tampoco se puede sacar más de lo que hay.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `public double litros;   // mal: cualquiera escribe -300

// mal: cambia primero y comprueba después
litros += cantidad;
if (cantidad <= 0) {
    throw new IllegalArgumentException("No válida");
}`,
        subtitulos: [
          'El error más común: dejar el dato public.',
          'Otro: comprobar tarde. El error salta, pero el dato ya cambió.',
          'Y olvidar que el cero tampoco vale: se usa <= 0, no solo < 0.',
        ],
      },
    ],
    traza: {
      codigo: `public class Mochila {
    private int libros;

    public void meter(int cuantos) {
        if (cuantos <= 0) {
            throw new IllegalArgumentException("Cantidad no válida");
        }
        libros += cuantos;
    }

    public int getLibros() { return libros; }
}

Mochila m = new Mochila();
m.meter(3);
m.meter(-2);`,
      titulo: 'Una orden buena y una mala',
      rotulo: 'Estado de la mochila',
      pasos: [
        { l: 14, m: [['libros', '0']], nota: 'Se crea la mochila. libros empieza en 0.' },
        { l: 15, m: [['libros', '0']], nota: 'Pides meter 3 libros.' },
        { l: 5, m: [['cuantos', '3'], ['libros', '0']], nota: '3 no es menor ni igual que 0: la regla se cumple y sigue.' },
        { l: 8, m: [['cuantos', '3'], ['libros', '3']], nota: 'Ahora sí cambia el dato.' },
        { l: 16, m: [['libros', '3']], nota: 'Ahora pides meter -2 libros.' },
        { l: 5, m: [['cuantos', '-2'], ['libros', '3']], nota: '-2 es menor que 0: entra en el if.' },
        { l: 6, m: [['libros', '3']], s: 'IllegalArgumentException: Cantidad no válida', nota: 'Lanza el error y se corta. libros sigue en 3.' },
      ],
    },
    quiz: {
      pregunta: 'Después de que meter(-2) lance el error, ¿cuánto vale libros?',
      opciones: ['1', '3', '0'],
      correcta: 1,
      porque: [
        'No llegó a restar nada: el throw corta antes de la suma.',
        'Eso es. Como se comprueba antes de cambiar, el objeto queda intacto.',
        'El error no borra el objeto: conserva lo que tenía.',
      ],
    },
    guiado: {
      enunciado: 'Completa la clase **Parking**: de un aparcamiento solo pueden salir coches que de verdad están dentro.',
      codigo: `public class Parking {
    ___ int coches = 5;

    public void salir(int cuantos) {
        if (cuantos <= 0 || cuantos ___ coches) {
            ___ new ___("No se puede");
        }
        coches ___ cuantos;
    }

    public int getCoches() { return ___; }
}`,
      huecos: [
        { ok: ['private'], pista: 'Para que el dato no se toque desde fuera.' },
        { ok: ['>'], pista: 'No se puede si piden más de los que hay.' },
        { ok: ['throw'], pista: 'La palabra que lanza un error.' },
        { ok: ['IllegalArgumentException'], pista: 'El error que significa "ese argumento no vale".' },
        { ok: ['-='], pista: 'Resta y guarda en la misma variable.' },
        { ok: ['coches', 'this.coches'], pista: 'El método de mirar entrega el dato.' },
      ],
    },
  },

  'java-4': {
    corto: 'Contar con un Map',
    min: 9,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: una libreta de dos columnas',
        codigo: `Map<String, Integer> votos = new HashMap<>();
votos.put("rojo", 1);
votos.put("azul", 4);

votos.get("azul");   // 4`,
        subtitulos: [
          'Un Map apunta parejas: una clave y su valor.',
          'Aquí la clave es un texto y el valor un número entero.',
          'HashMap es la libreta concreta que se crea.',
          'Buscar por la clave es muy rápido: no hay que recorrerlo todo.',
        ],
      },
      {
        titulo: 'Sumar una marca: merge',
        codigo: `votos.merge("rojo", 1, Integer::sum);    // ya estaba: 1 + 1
votos.merge("verde", 1, Integer::sum);   // no estaba: queda 1

// rojo=2, azul=4, verde=1`,
        subtitulos: [
          'merge recibe la clave, lo que quieres añadir y cómo combinarlo.',
          'Integer::sum quiere decir "súmalos".',
          'Si la clave no existe, guarda el 1 tal cual. Sin ningún if.',
          'HashMap no promete ningún orden al mostrarlo.',
        ],
      },
      {
        titulo: 'Partir un texto en trozos',
        codigo: `String linea = "Kiwi;PERA, kiwi";
String minus = linea.toLowerCase();        // "kiwi;pera, kiwi"
String[] trozos = minus.split("[^a-z]+");  // kiwi, pera, kiwi

for (String t : trozos) {
    System.out.println(t);
}`,
        subtitulos: [
          'toLowerCase iguala mayúsculas y minúsculas.',
          'split corta el texto y entrega un array de trozos.',
          '[^a-z]+ significa: corta donde haya uno o varios caracteres que NO sean letras de la a a la z.',
          'En español, añade dentro de los corchetes: á é í ó ú ñ.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `"".split("[^a-z]+");        // un trozo vacío:  [""]
"¿kiwi?".split("[^a-z]+");  // ["", "kiwi"]

for (String t : trozos) {
    if (t.isEmpty()) continue;   // salta los vacíos
    System.out.println(t);
}`,
        subtitulos: [
          'El error más común: contar el trozo vacío como si fuera una palabra.',
          'Aparece con un texto vacío o que empieza por un signo.',
          'continue salta a la siguiente vuelta sin hacer el resto.',
        ],
      },
    ],
    traza: {
      codigo: `Map<String, Integer> conteo = new HashMap<>();
String[] votos = {"si", "NO", "Si"};
for (String v : votos) {
    String limpio = v.toLowerCase();
    conteo.merge(limpio, 1, Integer::sum);
}
System.out.println(conteo.get("si"));`,
      titulo: 'Contar votos',
      rotulo: 'La libreta',
      pasos: [
        { l: 1, m: [['conteo', '{}']], nota: 'La libreta empieza vacía.' },
        { l: 2, m: [['votos', 'si, NO, Si']], nota: 'Tres votos, escritos cada uno a su manera.' },
        { l: 4, m: [['v', 'si'], ['limpio', 'si']], nota: 'Primera vuelta: se pasa a minúsculas.' },
        { l: 5, m: [['conteo', '{si=1}']], nota: '"si" no estaba: se apunta con 1.' },
        { l: 5, m: [['v', 'NO'], ['conteo', '{si=1, no=1}']], nota: '"NO" se convierte en "no" y se apunta con 1.' },
        { l: 5, m: [['v', 'Si'], ['conteo', '{si=2, no=1}']], nota: '"Si" es "si", que ya estaba: 1 + 1.' },
        { l: 7, m: [['conteo', '{si=2, no=1}']], s: '2', nota: 'get lee cuántos votos tiene "si".' },
      ],
    },
    quiz: {
      pregunta: 'conteo tiene mar=2. ¿Qué hace conteo.merge("mar", 1, Integer::sum)?',
      opciones: ['Deja mar=1', 'Deja mar=3', 'Crea una segunda clave "mar"'],
      correcta: 1,
      porque: [
        'Eso haría put("mar", 1), que pisa el valor anterior.',
        'Eso es. Como ya existe, combina el valor viejo (2) con el nuevo (1) sumándolos.',
        'En un Map cada clave aparece una sola vez.',
      ],
    },
    guiado: {
      enunciado: 'Completa **porInicial**: cuenta cuántos nombres empiezan por cada letra. "Ana, alba, Luis" da a=2 y l=1. (substring(0, 1) saca la primera letra).',
      codigo: `static Map<String, Integer> porInicial(String nombres) {
    Map<String, Integer> conteo = new ___<>();
    for (String n : nombres.___().___(",")) {
        String limpio = n.trim();
        if (limpio.___()) continue;
        conteo.___(limpio.substring(0, 1), 1, Integer::sum);
    }
    return conteo;
}`,
      huecos: [
        { ok: ['HashMap', 'TreeMap', 'LinkedHashMap'], pista: 'La clase de Map más usada empieza por Hash.' },
        { ok: ['toLowerCase'], pista: 'Pasa el texto a minúsculas.' },
        { ok: ['split'], pista: 'El método que corta un texto en trozos.' },
        { ok: ['isEmpty'], pista: 'Pregunta si el texto está vacío.' },
        { ok: ['merge'], pista: 'El método que suma si ya existe y apunta si no.' },
      ],
    },
  },

  'java-5': {
    corto: 'Interfaces y polimorfismo',
    min: 9,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: una promesa común',
        codigo: `interface Envio {
    double costo();   // qué sabe hacer, sin decir cómo
}`,
        subtitulos: [
          'Una interfaz es un contrato: dice qué se puede pedir.',
          'No dice cómo se hace: el método termina en punto y coma, sin cuerpo.',
          'Como el botón de encender: muchos aparatos lo tienen y cada uno hace lo suyo.',
        ],
      },
      {
        titulo: 'Cada clase cumple a su manera',
        codigo: `class Carta implements Envio {
    @Override
    public double costo() { return 1.5; }
}

class Paquete implements Envio {
    private final double kilos;
    Paquete(double kilos) { this.kilos = kilos; }

    @Override
    public double costo() { return 3 + kilos * 2; }
}`,
        subtitulos: [
          'implements significa "cumplo ese contrato".',
          'Paquete(...) es el constructor: recibe los datos al hacer new Paquete(4).',
          'this.kilos es el dato del objeto; kilos a secas es lo que llega.',
          '@Override avisa a Java de que estás cumpliendo un método del contrato.',
        ],
      },
      {
        titulo: 'Sumar sin preguntar quién es quién',
        codigo: `class Reparto {
    static double costoTotal(List<Envio> envios) {
        double total = 0;
        for (Envio e : envios) {
            total += e.costo();
        }
        return total;
    }
}
// Math.PI es el número pi:
// la vuelta de una rueda es 2 * Math.PI * radio`,
        subtitulos: [
          'Una lista de Envio puede mezclar cartas y paquetes.',
          'Al llamar a costo(), cada objeto usa su propia cuenta: eso es polimorfismo.',
          'Varias clases e interfaces pueden ir en un mismo archivo si no llevan public delante.',
          'Si una cuenta necesita pi, Java ya lo trae en Math.PI.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `// mal: preguntar el tipo uno por uno
if (e instanceof Carta)        total += 1.5;
else if (e instanceof Paquete) total += 11;

// mal: al implementar falta public
double costo() { return 1.5; }`,
        subtitulos: [
          'El error más común: preguntar de qué clase es cada objeto.',
          'Cada tipo nuevo te obligaría a tocar ese código.',
          'Y los métodos que cumplen una interfaz deben ser public, o no compila.',
        ],
      },
    ],
    traza: {
      codigo: `interface Mascota { String voz(); }
class Pato implements Mascota { public String voz() { return "cuac"; } }
class Rana implements Mascota { public String voz() { return "croac"; } }

List<Mascota> lista = List.of(new Pato(), new Rana());
for (Mascota m : lista) {
    System.out.println(m.voz());
}`,
      titulo: 'La misma llamada, respuestas distintas',
      rotulo: 'Lo que se va sabiendo',
      pasos: [
        { l: 5, m: [['lista', 'Pato, Rana']], nota: 'Una sola lista guarda dos clases distintas, porque las dos son Mascota.' },
        { l: 6, m: [['m', 'el Pato']], nota: 'Primera vuelta: m es el pato.' },
        { l: 7, m: [['m', 'el Pato']], s: 'cuac', nota: 'voz() ejecuta la versión de Pato.' },
        { l: 6, m: [['m', 'la Rana']], s: 'cuac', nota: 'Segunda vuelta: m es la rana.' },
        { l: 7, m: [['m', 'la Rana']], s: 'cuac\ncroac', nota: 'La misma línea ahora ejecuta la versión de Rana.' },
        { l: null, m: [], s: 'cuac\ncroac', nota: 'Fin, y no hizo falta ningún if.' },
      ],
    },
    quiz: {
      pregunta: 'Añades class Gallo implements Mascota y lo metes en la lista. ¿Qué cambias en el bucle for?',
      opciones: ['Añado un if para el Gallo', 'Nada', 'Escribo un segundo bucle solo para gallos'],
      correcta: 1,
      porque: [
        'El bucle no pregunta por el tipo, así que no necesita ningún if.',
        'Eso es. El bucle solo pide voz(), y Gallo promete tenerla.',
        'El mismo bucle sirve para cualquier Mascota.',
      ],
    },
    guiado: {
      enunciado: 'Completa el código de una orquesta: cada instrumento sabe cuántas cuerdas tiene y **total** las suma todas.',
      codigo: `___ Instrumento {
    int cuerdas();
}

class Violin ___ Instrumento {
    @___
    public int cuerdas() { return 4; }
}

class Orquesta {
    static int total(List<___> grupo) {
        int suma = 0;
        for (Instrumento i : grupo) {
            suma ___ i.cuerdas();
        }
        return suma;
    }
}`,
      huecos: [
        { ok: ['interface'], pista: 'La palabra que declara un contrato sin cuerpo.' },
        { ok: ['implements'], pista: 'La palabra que dice "cumplo ese contrato".' },
        { ok: ['Override'], pista: 'La marca que avisa de que cumples un método del contrato.' },
        { ok: ['Instrumento'], pista: 'La lista debe aceptar cualquier instrumento, no solo violines.' },
        { ok: ['+='], pista: 'Suma y guarda en la misma variable.' },
      ],
    },
  },

  'java-6': {
    corto: 'Hilos sin perder cuentas',
    min: 9,
    ejemplos: [],
    video: [
      {
        titulo: 'La idea: dos personas, una pizarra',
        codigo: `total++;     // parece un paso, pero son tres:
             // 1. leer total   (vale 5)
             // 2. sumarle 1    (6)
             // 3. escribirlo   (6)`,
        subtitulos: [
          'Un hilo es un trabajador que ejecuta código a la vez que otros.',
          'Imagina dos personas anotando en la misma pizarra.',
          'Si las dos leen 5 antes de que alguien escriba, las dos ponen 6: se pierde una suma.',
          'Eso se llama condición de carrera.',
        ],
      },
      {
        titulo: 'AtomicInteger: todo de una vez',
        codigo: `AtomicInteger ventas = new AtomicInteger();   // empieza en 0

ventas.incrementAndGet();   // 1
ventas.incrementAndGet();   // 2
ventas.get();               // 2`,
        subtitulos: [
          'Un AtomicInteger es un número preparado para varios hilos.',
          'incrementAndGet lee, suma y escribe sin que nadie se cuele en medio.',
          'get() te da el valor actual como un int normal.',
        ],
      },
      {
        titulo: 'Un equipo de hilos',
        codigo: `ExecutorService equipo = Executors.newFixedThreadPool(2);
equipo.submit(() -> {
    for (int i = 0; i < 50; i++) ventas.incrementAndGet();
});
equipo.shutdown();                              // no admite más tareas
equipo.awaitTermination(5, TimeUnit.SECONDS);   // espera a que acaben`,
        subtitulos: [
          'Un pool es un equipo fijo de hilos; este tiene 2.',
          'submit deja una tarea. () -> { ... } es "este trabajo".',
          'Cada submit es una tarea: para repartir varias, se llama varias veces (por ejemplo en un for).',
          'Esperar puede lanzar errores: por eso el método declara throws Exception.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `int ventas = 0;          // mal: con varios hilos se pierden sumas

equipo.submit(tarea);
return ventas.get();     // mal: la tarea aún no ha terminado`,
        subtitulos: [
          'El error más común: usar un int normal compartido.',
          'Otro: leer el resultado sin esperar; saldrá menos de lo que toca.',
          'Y olvidar shutdown(): el programa puede quedarse sin terminar.',
        ],
      },
    ],
    traza: {
      codigo: `int total = 5;
int leeA = total;     // hilo A lee
int leeB = total;     // hilo B lee
total = leeA + 1;     // hilo A escribe
total = leeB + 1;     // hilo B escribe
System.out.println(total);`,
      titulo: 'Así se pierde una suma',
      ayuda: 'Los dos hilos quieren sumar 1. Mira en qué orden les toca.',
      rotulo: 'Valores',
      pasos: [
        { l: 1, m: [['total', '5']], nota: 'Dos hilos van a sumar 1 cada uno: debería acabar en 7.' },
        { l: 2, m: [['total', '5'], ['leeA', '5']], nota: 'El hilo A lee un 5.' },
        { l: 3, m: [['total', '5'], ['leeA', '5'], ['leeB', '5']], nota: 'Antes de que A escriba, B lee también un 5.' },
        { l: 4, m: [['total', '6'], ['leeA', '5'], ['leeB', '5']], nota: 'A escribe 6.' },
        { l: 5, m: [['total', '6'], ['leeA', '5'], ['leeB', '5']], nota: 'B escribe 6 encima: la suma de A desaparece.' },
        { l: 6, m: [['total', '6']], s: '6', nota: 'Salen 6 y no 7. incrementAndGet junta los tres pasos y lo impide.' },
      ],
    },
    quiz: {
      pregunta: '¿Por qué hay que llamar a awaitTermination antes de leer el contador?',
      opciones: ['Para que los hilos trabajen más rápido', 'Porque submit deja la tarea y sigue sin esperar a que termine', 'Porque get() no funciona sin un pool'],
      correcta: 1,
      porque: [
        'Esperar no acelera a nadie: solo detiene a quien va a leer.',
        'Eso es. Si lees enseguida, los hilos pueden ir a medias y verás menos.',
        'get() funciona siempre; el problema es leer demasiado pronto.',
      ],
    },
    guiado: {
      enunciado: 'Completa el marcador de un juego: 3 jugadores a la vez, cada uno anota 5 puntos 10 veces.',
      codigo: `AtomicInteger puntos = new ___();
ExecutorService mesa = Executors.newFixedThreadPool(3);
for (int j = 0; j < 3; j++) {
    mesa.___(() -> {
        for (int i = 0; i < 10; i++) puntos.___(5);
    });
}
mesa.___();
mesa.___(5, TimeUnit.SECONDS);
System.out.println(puntos.___());`,
      huecos: [
        { ok: ['AtomicInteger'], pista: 'El número seguro entre hilos.' },
        { ok: ['submit', 'execute'], pista: 'El método que entrega una tarea al equipo.' },
        { ok: ['addAndGet', 'getAndAdd'], pista: 'Como incrementAndGet, pero suma la cantidad que le digas: add...' },
        { ok: ['shutdown'], pista: 'Avisa de que ya no habrá más tareas.' },
        { ok: ['awaitTermination'], pista: 'Espera a que terminen las tareas.' },
        { ok: ['get', 'intValue'], pista: 'El método que lee el valor.' },
      ],
    },
  },
};
