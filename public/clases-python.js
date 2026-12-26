(() => {
  const cap = (titulo, codigo, ...subtitulos) => ({ titulo, codigo, subtitulos });
  const clases = {
    'l-cafe-total': [
      cap('Lee el pedido', 'precios = {"café": 4000, "té": 3000}\nprint(precios["café"])',
        'El menú relaciona cada bebida con su precio en pesos.', 'Busca la clave café. Obtienes cuatro mil, el precio de una unidad.'),
      cap('Calcula una línea', 'precio = 4000\ncantidad = 2\nprint(precio * cantidad)',
        'Dos cafés cuestan dos veces el precio de uno.', 'Antes de continuar, calcula cuánto pagarías si agregas un té.'),
      cap('Acumula', 'total = 0\nfor importe in [8000, 3000]:\n    total += importe\nprint(total)',
        'El total empieza en cero. Primero suma ocho mil y después tres mil.', 'El resultado es once mil. Si reinicias el total dentro del bucle, pierdes los cafés.'),
      cap('Comprueba tu cuenta', 'precios = {"café": 4000, "té": 3000}\npedido = [("café", 2), ("té", 1)]\ntotal = 0\nfor bebida, n in pedido:\n    total += precios[bebida] * n\nprint(total)',
        'Cada pareja contiene la bebida y la cantidad. Busca el precio y suma el importe de esa línea.', 'Cambia un té por dos. ¿Cuánto aumenta la cuenta?')
    ],
    'l-cafe-conteo': [
      cap('Recibe las bebidas', 'cola = ["té", "café", "té"]\nprint(len(cola))',
        'Hay tres bebidas pendientes, pero solo dos sabores.', 'Para organizar la preparación, necesitamos una cantidad por sabor.'),
      cap('Busca el contador', 'cuenta = {}\nprint(cuenta.get("té", 0))\nprint(cuenta)',
        'Al empezar, el diccionario está vacío. La búsqueda devuelve cero si falta la clave.', 'Leer con get no añade la clave. El diccionario sigue vacío.'),
      cap('Actualiza el valor', 'cuenta = {"té": 1}\ncuenta["té"] = cuenta.get("té", 0) + 1\nprint(cuenta)',
        'Ya hay un té. Recupera ese uno y súmale otro.', 'Guardar dos en la misma clave actualiza el contador.'),
      cap('Prepara la comanda', 'cuenta = {}\nfor bebida in ["té", "café", "té"]:\n    cuenta[bebida] = cuenta.get(bebida, 0) + 1\nprint(cuenta)',
        'Sigue el recorrido. Un té, un café y finalmente un segundo té.', 'Suma los contadores para comprobar que sigues teniendo tres bebidas.')
    ],
    'l-cafe-pruebas': [
      cap('Define la regla', 'def acepta(n):\n    return 1 <= n < 10',
        'El local acepta entre una y diez bebidas, ambas incluidas.', 'Esta función contiene un error. ¿Qué pasará con diez?'),
      cap('Reproduce el fallo', 'def acepta(n):\n    return 1 <= n < 10\n\nprint(acepta(10))  # False',
        'Diez no es menor que diez. La función rechaza una compra válida.', 'Si solo pruebas con dos bebidas, el fallo queda oculto.'),
      cap('Corrige el límite', 'def acepta(n):\n    return 1 <= n <= 10\n\nprint(acepta(10))  # True',
        'Incluye la igualdad en el extremo superior.', 'Ahora comprueba que once siga estando fuera.'),
      cap('Prueba ambos bordes', 'def acepta(n):\n    return 1 <= n <= 10\n\nfor n in [0, 1, 10, 11]:\n    print(n, acepta(n))',
        'Prueba los dos extremos y el entero que queda justo fuera de cada uno.', 'Los resultados deben ser falso, verdadero, verdadero y falso.')
    ]
  };
  if (typeof module !== 'undefined') module.exports = clases;
  else window.clasesPython = clases;
})();
