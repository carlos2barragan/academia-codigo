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
  'sql-7': sql(`
_db.executescript("CREATE TABLE clientes(id INTEGER PRIMARY KEY, nombre TEXT, email TEXT, ciudad TEXT);")
_db.executemany("INSERT INTO clientes(nombre, email, ciudad) VALUES (?, ?, ?)", [("n%d" % i, "c%d@correo.com" % i, "Cali") for i in range(20000)])
_db.commit()
script()
def _rechaza():
    try:
        _db.execute("INSERT INTO clientes(nombre, email, ciudad) VALUES ('Otra', 'c5@correo.com', 'Cali')")
    except sqlite3.IntegrityError:
        return True
    return False
_plan = " ".join(f[3] for f in _db.execute("EXPLAIN QUERY PLAN SELECT nombre FROM clientes WHERE email = 'c5@correo.com'"))
check("la consulta va directa (SEARCH con tu índice)", lambda: "SEARCH" in _plan and "INDEX" in _plan)
check("la tabla conserva sus 20000 clientes", lambda: _db.execute("SELECT COUNT(*) FROM clientes").fetchone()[0] == 20000)
check("basta con un índice", lambda: _db.execute("SELECT COUNT(*) FROM sqlite_master WHERE type = 'index' AND tbl_name = 'clientes'").fetchone()[0] == 1)
check("rechaza un email repetido", _rechaza)
`),
  'sql-8': sql(`
_db.executescript("CREATE TABLE pedidos(id INTEGER PRIMARY KEY, cliente TEXT, fecha TEXT, total REAL); CREATE INDEX idx_pedidos_fecha ON pedidos(fecha);")
_db.executemany("INSERT INTO pedidos(cliente, fecha, total) VALUES (?, ?, ?)", [("c%d" % (i % 90), "2025-%02d-%02d %02d:30" % (1 + i % 12, 1 + i % 31 if i % 12 in (0, 2, 4, 6, 7, 9, 11) else 1 + i % 28, i % 24), i % 97) for i in range(12000)])
_db.commit()
_bien = sorted(_db.execute("SELECT id, total FROM pedidos WHERE strftime('%Y-%m', fecha) = '2025-03'").fetchall())
r = consulta()
_plan = " ".join(f[3] for f in _db.execute("EXPLAIN QUERY PLAN\\n" + _sql))
check("devuelve id y total de los pedidos de marzo", lambda: len(r) > 0 and all(len(f) == 2 for f in r) and set(r) <= set(_bien))
check("no falta ninguno, tampoco los del día 31", lambda: sorted(r) == _bien)
check("usa el índice de fecha (SEARCH, no SCAN)", lambda: "SEARCH" in _plan and "SCAN" not in _plan)
check("no crea índices nuevos", lambda: _db.execute("SELECT COUNT(*) FROM sqlite_master WHERE type = 'index'").fetchone()[0] == 1)
`),
};
