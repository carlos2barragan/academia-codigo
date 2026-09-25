// El recorrido de los proyectos para GitHub (pr-1 a pr-9). Cada entrega es un README, así que cada recorrido
// enseña a hacer el proyecto y a documentarlo, siempre con un proyecto PARECIDO (otro tema, otros nombres).
// El formato está en FORMATO.md. Los pasos de "Míralo funcionar" recorren un README o un archivo línea a línea.

module.exports = {
  'pr-1': {
    corto: 'Tu primer proyecto con README',
    min: 9,
    video: [
      {
        titulo: 'La idea: un programa en piezas',
        codigo: `# gastos.py (un proyecto parecido al tuyo)

def pedir_gastos():      # 1. preguntar
    ...

def calcular(gastos):    # 2. hacer las cuentas
    ...

def main():              # 3. juntar y enseñar
    ...`,
        subtitulos: [
          'Un proyecto es un programa completo: pregunta, calcula y enseña.',
          'Antes de escribir, pártelo en piezas pequeñas: una función por tarea.',
          'Haz una pieza, pruébala y guarda un commit. Luego la siguiente.',
        ],
      },
      {
        titulo: 'Pedir y calcular',
        codigo: `def pedir_gastos():
    cuantos = int(input("¿Cuántos gastos? "))
    gastos = []
    for i in range(cuantos):
        gastos.append(float(input(f"Gasto {i + 1}: ")))
    return gastos

gastos = pedir_gastos()
print("Total:", sum(gastos))
print("El mayor:", max(gastos))
print("El menor:", min(gastos))`,
        subtitulos: [
          'input siempre entrega texto: float lo convierte en un número.',
          'El bucle pide los datos uno a uno y los guarda en una lista.',
          'sum suma la lista, len cuenta cuántos hay, max y min sacan los extremos.',
          'Un promedio es la suma dividida entre la cantidad.',
        ],
      },
      {
        titulo: 'Súbelo y cuéntalo',
        codigo: `git init
git add .
git commit -m "Pide los gastos"
git branch -M main
git remote add origin https://github.com/lucia/gastos.git
git push -u origin main
# después, por cada paso nuevo:
git add .
git commit -m "Calcula el total y los extremos"
git push`,
        subtitulos: [
          'Primero crea en GitHub un repositorio vacío y público.',
          'Un commit por cada paso que funciona, con un mensaje que diga qué cambió.',
          'El README es la portada: enlace, título, cómo ejecutarlo, ejemplo y qué aprendiste.',
          'Nombra en el README cada cosa que hace tu programa, y enséñala en el ejemplo.',
        ],
      },
      {
        titulo: 'El error más común',
        codigo: `# <Nombre del proyecto>        <- mal: la plantilla sin rellenar
<Lo que se ve al usarlo.>

# Control de gastos             <- bien: tus palabras
    Total: 15.5`,
        subtitulos: [
          'El error más común: entregar la plantilla con los huecos entre < y > sin rellenar.',
          'Sustituye todo lo que va entre < y >, incluido tu usuario en el enlace.',
          'En Ejemplo pega la salida real de tu programa, no una descripción.',
        ],
      },
    ],
    traza: {
      codigo: `Repositorio: https://github.com/lucia/gastos

# Control de gastos

Pide los gastos de la semana y muestra el total, el mayor y el menor.

## Cómo ejecutarlo

    python gastos.py

## Ejemplo

    ¿Cuántos gastos? 2
    Gasto 1: 12
    Gasto 2: 3.5
    Total: 15.5 (semana tranquila)
    El mayor: 12.0
    El menor: 3.5

## Qué aprendí

- Que input devuelve texto y hay que convertirlo con float.`,
      titulo: 'Un README, línea a línea',
      ayuda: 'Avanza y mira para qué sirve cada parte.',
      pasos: [
        { l: 1, m: [['parte', 'enlace']], nota: 'La primera línea lleva la dirección del repositorio, para que quien lea vaya al código.' },
        { l: 3, m: [['parte', 'título']], nota: 'Un solo # y un espacio: ese es el nombre del proyecto.' },
        { l: 5, m: [['parte', 'qué hace']], nota: 'Una o dos frases. Nombra todo lo que calcula: aquí total, mayor y menor.' },
        { l: 9, m: [['parte', 'cómo ejecutarlo']], nota: 'El comando exacto, con el nombre real de tu archivo. Con 4 espacios delante se ve como código.' },
        { l: 16, m: [['parte', 'ejemplo']], nota: 'La salida real. Si tu programa también dice un resultado en palabras, aquí se tiene que ver.' },
        { l: 22, m: [['parte', 'qué aprendí']], nota: 'Una lista con guion. Escribe algo tuyo: es lo que contarás en una entrevista.' },
      ],
    },
    quiz: {
      pregunta: 'Escribes n = input("Número: ") y la persona teclea 7. ¿Qué guarda n?',
      opciones: ['El número 7', 'El texto "7"', 'Nada, hasta que uses print'],
      correcta: 1,
      porque: [
        'No todavía: input no adivina que es un número. Hay que convertirlo con int o float.',
        'Eso es. input siempre entrega texto, aunque se tecleen cifras.',
        'input ya guarda lo tecleado en n; print solo sirve para enseñarlo.',
      ],
    },
    guiado: {
      enunciado: 'Completa el README de otro proyecto: una calculadora de propinas.',
      codigo: `Repositorio: https://___/ana/propinas

___ Calculadora de propinas

Pide la cuenta y dice cuánta propina dejar.

## Cómo ejecutarlo

    ___ propinas.py

## ___

    Cuenta: 40
    Propina: 4.0

## Qué aprendí

___ A usar float para leer precios con decimales.`,
      huecos: [
        { ok: ['github.com'], pista: 'La web donde subes el código.' },
        { ok: ['#'], pista: 'El símbolo que marca el título principal.' },
        { ok: ['python', 'python3'], pista: 'El programa que ejecuta un archivo .py.' },
        { ok: ['Ejemplo'], pista: 'La sección que enseña lo que se ve al usarlo.' },
        { ok: ['-', '*'], pista: 'El símbolo con el que empieza cada punto de una lista.' },
      ],
    },
  },
};
