// Pruebas ejecutables de la ruta Python paso a paso.
const py = (code) => ({ lang: 'python', code });

module.exports = {
  'pb-1': py(`
check('saludo("Ana") devuelve "Hola, Ana"', lambda: saludo("Ana") == "Hola, Ana")
check('saludo("Luis") devuelve "Hola, Luis"', lambda: saludo("Luis") == "Hola, Luis")
check("devuelve un texto (no None: ¿usaste return?)", lambda: isinstance(saludo("Zoe"), str))
`),
  'pb-2': py(`
check("doble(4) es 8", lambda: doble(4) == 8)
check("doble(-3) es -6", lambda: doble(-3) == -6)
check("doble(0) es 0", lambda: doble(0) == 0)
check("devuelve un número (no None: ¿usaste return?)", lambda: doble(1) is not None)
`),
  'pb-3': py(`
check("area_rectangulo(3, 4) es 12", lambda: area_rectangulo(3, 4) == 12)
check("area_rectangulo(10, 0) es 0", lambda: area_rectangulo(10, 0) == 0)
check("area_rectangulo(2.5, 2) es 5", lambda: area_rectangulo(2.5, 2) == 5)
`),
  'pb-4': py(`
check("precio_final(100, 20) es 80", lambda: abs(precio_final(100, 20) - 80) < 1e-9)
check("precio_final(50, 10) es 45", lambda: abs(precio_final(50, 10) - 45) < 1e-9)
check("sin descuento: precio_final(30, 0) es 30", lambda: abs(precio_final(30, 0) - 30) < 1e-9)
check("descuento total: precio_final(80, 100) es 0", lambda: abs(precio_final(80, 100)) < 1e-9)
`),
  'pb-5': py(`
check("es_par(4) es True", lambda: es_par(4) is True)
check("es_par(7) es False", lambda: es_par(7) is False)
check("es_par(0) es True", lambda: es_par(0) is True)
check("es_par(-2) es True", lambda: es_par(-2) is True)
`),
  'pb-6': py(`
check('signo(5) es "positivo"', lambda: signo(5) == "positivo")
check('signo(-2) es "negativo"', lambda: signo(-2) == "negativo")
check('signo(0) es "cero"', lambda: signo(0) == "cero")
`),
  'pb-7': py(`
check('nota_texto(4) es "suspenso"', lambda: nota_texto(4) == "suspenso")
check('nota_texto(5) es "aprobado"', lambda: nota_texto(5) == "aprobado")
check('nota_texto(6.9) es "aprobado"', lambda: nota_texto(6.9) == "aprobado")
check('nota_texto(7) es "notable"', lambda: nota_texto(7) == "notable")
check('nota_texto(8.5) es "notable"', lambda: nota_texto(8.5) == "notable")
check('nota_texto(9) es "sobresaliente"', lambda: nota_texto(9) == "sobresaliente")
check('nota_texto(0) es "suspenso"', lambda: nota_texto(0) == "suspenso")
`),
  'pb-8': py(`
check("20 años con entrada puede entrar", lambda: puede_entrar(20, True) is True)
check("20 años sin entrada no puede", lambda: puede_entrar(20, False) is False)
check("16 años con entrada no puede", lambda: puede_entrar(16, True) is False)
check("justo 18 años con entrada puede", lambda: puede_entrar(18, True) is True)
`),
  'pb-9': py(`
check("mayor_de_dos(3, 8) es 8", lambda: mayor_de_dos(3, 8) == 8)
check("mayor_de_dos(10, 2) es 10", lambda: mayor_de_dos(10, 2) == 10)
check("iguales: mayor_de_dos(5, 5) es 5", lambda: mayor_de_dos(5, 5) == 5)
check("negativos: mayor_de_dos(-1, -7) es -1", lambda: mayor_de_dos(-1, -7) == -1)
`),
  'pb-10': py(`
check("suma_hasta(3) es 6", lambda: suma_hasta(3) == 6)
check("suma_hasta(5) es 15", lambda: suma_hasta(5) == 15)
check("suma_hasta(1) es 1", lambda: suma_hasta(1) == 1)
check("suma_hasta(0) es 0", lambda: suma_hasta(0) == 0)
check("suma_hasta(100) es 5050 (¿el return está fuera del bucle?)", lambda: suma_hasta(100) == 5050)
`),
  'pb-11': py(`
check("suma_lista([1, 2, 3]) es 6", lambda: suma_lista([1, 2, 3]) == 6)
check("lista vacía da 0", lambda: suma_lista([]) == 0)
check("con negativos: [-4, 4, 10] da 10", lambda: suma_lista([-4, 4, 10]) == 10)
check("un solo número", lambda: suma_lista([7]) == 7)
`),
  'pb-12': py(`
check("[3, -1, 0, 8] tiene 2 positivos", lambda: contar_positivos([3, -1, 0, 8]) == 2)
check("lista vacía da 0", lambda: contar_positivos([]) == 0)
check("solo negativos da 0", lambda: contar_positivos([-5, -2]) == 0)
check("cuenta, no suma: [10, 20] da 2", lambda: contar_positivos([10, 20]) == 2)
`),
  'pb-13': py(`
check("solo_pares([1, 2, 3, 4]) es [2, 4]", lambda: solo_pares([1, 2, 3, 4]) == [2, 4])
check("sin pares da []", lambda: solo_pares([7, 9]) == [])
check("lista vacía da []", lambda: solo_pares([]) == [])
check("conserva el orden", lambda: solo_pares([8, 3, 2, 6]) == [8, 2, 6])
check("no cambia la lista original", lambda: (lambda l: (solo_pares(l), l)[1])([1, 2]) == [1, 2])
`),
  'pb-14': py(`
check("tabla(3) va de 3 a 30", lambda: tabla(3) == [3, 6, 9, 12, 15, 18, 21, 24, 27, 30])
check("tiene 10 elementos", lambda: len(tabla(7)) == 10)
check("tabla(0) son diez ceros", lambda: tabla(0) == [0] * 10)
`),
  'pb-15': py(`
check('"banana" tiene 3 "a"', lambda: contar_letra("banana", "a") == 3)
check('"hola" no tiene "z"', lambda: contar_letra("hola", "z") == 0)
check("texto vacío da 0", lambda: contar_letra("", "a") == 0)
check('distingue mayúsculas: "Ana" tiene 1 "a"', lambda: contar_letra("Ana", "a") == 1)
`),
  'pb-16': py(`
check('invertir("hola") es "aloh"', lambda: invertir("hola") == "aloh")
check('una letra se queda igual', lambda: invertir("a") == "a")
check("texto vacío da texto vacío", lambda: invertir("") == "")
check('con espacios: "ab c" da "c ba"', lambda: invertir("ab c") == "c ba")
`),
  'pb-17': py(`
check('limpiar("Hola, Mundo!") es "holamundo"', lambda: limpiar("Hola, Mundo!") == "holamundo")
check('limpiar("A 1 b 2") es "a1b2"', lambda: limpiar("A 1 b 2") == "a1b2")
check("solo signos da texto vacío", lambda: limpiar("¿¡?!") == "")
check("conserva las tildes", lambda: limpiar("Canción") == "canción")
`),
  'pb-18': py(`
check('iniciales("ana maría lópez") es "AML"', lambda: iniciales("ana maría lópez") == "AML")
check('una palabra: "Luis" da "L"', lambda: iniciales("Luis") == "L")
check("texto vacío da texto vacío", lambda: iniciales("") == "")
check("espacios de más no molestan", lambda: iniciales("  zoe   ruiz ") == "ZR")
`),
  'pb-19': py(`
check("cuenta palabras repetidas", lambda: contar_palabras("el gato y el perro") == {"el": 2, "gato": 1, "y": 1, "perro": 1})
check("ignora mayúsculas", lambda: contar_palabras("Hola hola") == {"hola": 2})
check("texto vacío da {}", lambda: contar_palabras("") == {})
`),
  'pb-20': py(`
check("Luis tiene la nota más alta", lambda: mejor_alumno({"Ana": 7, "Luis": 9, "Zoe": 8}) == "Luis")
check("un solo alumno", lambda: mejor_alumno({"Ana": 5}) == "Ana")
check("diccionario vacío da None", lambda: mejor_alumno({}) is None)
check("el mejor puede ir al principio", lambda: mejor_alumno({"Eva": 10, "Leo": 3}) == "Eva")
check("funciona con notas bajas", lambda: mejor_alumno({"A": 1, "B": 2}) == "B")
`),
  'pb-m1': py(`
check("100 con 10 % entre 2 es 55", lambda: abs(pago_por_persona(100, 10, 2) - 55) < 1e-9)
check("sin propina: 60 entre 3 es 20", lambda: abs(pago_por_persona(60, 0, 3) - 20) < 1e-9)
check("una sola persona paga todo: 80 con 25 % es 100", lambda: abs(pago_por_persona(80, 25, 1) - 100) < 1e-9)
`),
  'pb-m2': py(`
check("adulto un martes paga 9", lambda: precio_entrada(30, False) == 9)
check("niño un miércoles paga 3", lambda: precio_entrada(8, True) == 3)
check("con 12 ya no es precio de niño", lambda: precio_entrada(12, False) == 9)
check("con 65 paga 6", lambda: precio_entrada(65, False) == 6)
check("mayor un miércoles paga 4", lambda: precio_entrada(70, True) == 4)
`),
  'pb-m3': py(`
check("resumen([4, 6, 8]) es [6, 2, 8]", lambda: resumen([4, 6, 8]) == [6, 2, 8])
check("lista vacía: [0, 0, 0]", lambda: resumen([]) == [0, 0, 0])
check("el 5 aprueba", lambda: resumen([5]) == [5, 1, 5])
check("todos suspensos", lambda: resumen([1, 2]) == [1.5, 0, 2])
`),
  'pb-m4': py(`
check('mas_repetida("sol mar sol") es "sol"', lambda: mas_repetida("sol mar sol") == "sol")
check("no distingue mayúsculas", lambda: mas_repetida("Pan pan vino") == "pan")
check("en empate gana la primera", lambda: mas_repetida("b a b a") == "b")
check("texto vacío: None", lambda: mas_repetida("") is None)
`),
};
