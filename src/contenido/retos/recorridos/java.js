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
};
