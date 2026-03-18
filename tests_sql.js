// Pruebas de SQL. `r` es el resultado de ejecutar la consulta del estudiante en SQLite.
const sql = (code) => ({ lang: 'sql', code });

module.exports = {
  'sql-1': sql(`
r = consulta()
check("devuelve nombre y sueldo (2 columnas)", lambda: len(r) > 0 and all(len(f) == 2 for f in r))
check("solo sueldos mayores a 3000", lambda: sorted(f[0] for f in r) == ["Ana", "Luis", "Pedro", "Tomás"])
check("ordenado de mayor a menor sueldo", lambda: [f[0] for f in r] == ["Ana", "Tomás", "Luis", "Pedro"])
`),
  'sql-2': sql(`
r = consulta()
check("devuelve una sola fila", lambda: len(r) == 1)
check("cuenta 6 empleados", lambda: r[0][0] == 6)
check("promedio 3800", lambda: abs(r[0][1] - 3800) < 0.01)
`),
  'sql-3': sql(`
r = consulta()
check("una fila por empleado (6)", lambda: len(r) == 6)
check("une empleado con su departamento", lambda: sorted(r) == sorted([("Ana", "Ingeniería"), ("Luis", "Ingeniería"), ("Eva", "Ventas"), ("Pedro", "Ventas"), ("Sara", "RRHH"), ("Tomás", "Ingeniería")]))
check("ordenado por nombre de empleado", lambda: [f[0] for f in r] == sorted(f[0] for f in r))
`),
  'sql-4': sql(`
r = consulta()
check("solo departamentos con más de un empleado", lambda: sorted(f[0] for f in r) == ["Ingeniería", "Ventas"])
check("totales correctos", lambda: dict(r) == {"Ingeniería": 13500, "Ventas": 6500})
check("ordenado por total descendente", lambda: [f[0] for f in r] == ["Ingeniería", "Ventas"])
`),
  'sql-5': sql(`
r = consulta()
check("incluye los 4 departamentos", lambda: len(r) == 4)
check("Legal aparece con 0 empleados", lambda: dict(r).get("Legal") == 0)
check("conteos correctos", lambda: dict(r) == {"Ventas": 2, "Ingeniería": 3, "RRHH": 1, "Legal": 0})
check("ordenado por departamento", lambda: [f[0] for f in r] == sorted(f[0] for f in r))
`),
  'sql-6': sql(`
r = consulta()
check("devuelve solo Ana y Pedro", lambda: sorted(f[0] for f in r) == ["Ana", "Pedro"])
check("una sola columna", lambda: len(r) > 0 and all(len(f) == 1 for f in r))
`),
};
