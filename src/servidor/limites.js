// Límites contra el abuso: intentos de contraseña, registros y correcciones simultáneas.

// Tras 5 contraseñas mal seguidas, ese usuario espera 30 segundos.
const fallos = new Map();
const bloqueado = (usuario) => (fallos.get(usuario)?.hasta || 0) > Date.now();
function anotarFallo(usuario) {
  const f = fallos.get(usuario) || { n: 0, hasta: 0 };
  f.n += 1;
  if (f.n >= 5) { f.n = 0; f.hasta = Date.now() + 30_000; }
  fallos.set(usuario, f);
}
const olvidarFallos = (usuario) => fallos.delete(usuario);

// Límite global (todos los usuarios juntos): como mucho `max` veces por ventana de tiempo. `devolver` deshace un uso.
function limitador(max, ventanaMs) {
  let marcas = [];
  const usar = () => {
    const ahora = Date.now();
    marcas = marcas.filter((t) => ahora - t < ventanaMs);
    if (marcas.length >= max) return false;
    marcas.push(ahora);
    return true;
  };
  usar.devolver = () => { marcas.pop(); };
  return usar;
}

// Un límite por clave (una cuenta o una dirección): `max` usos por ventana. Las que ya caducaron se olvidan.
function limitadorPor(max, ventanaMs, reloj = Date.now) {
  const cuentas = new Map();
  let limpieza = 0;
  return (clave) => {
    const ahora = reloj();
    if (ahora >= limpieza) {
      for (const [k, c] of cuentas) if (ahora >= c.hasta) cuentas.delete(k);
      limpieza = ahora + ventanaMs;
    }
    let c = cuentas.get(clave);
    if (!c || ahora >= c.hasta) cuentas.set(clave, c = { n: 0, hasta: ahora + ventanaMs });
    c.n += 1;
    return c.n <= max;
  };
}

// Cada corrección puede lanzar un proceso de hasta 15 segundos y 512 MB: se limita cuántas van a la vez,
// en total y por usuario. `tomar` devuelve false si no hay sitio; cada `tomar` correcto lleva su `soltar`.
function crearCupos(maxTotal, maxUsuario) {
  const enUso = new Map();
  let total = 0;
  return {
    tomar(usuario) {
      const suyos = enUso.get(usuario) || 0;
      if (total >= maxTotal || suyos >= maxUsuario) return false;
      enUso.set(usuario, suyos + 1);
      total += 1;
      return true;
    },
    soltar(usuario) {
      const suyos = (enUso.get(usuario) || 0) - 1;
      if (suyos > 0) enUso.set(usuario, suyos); else enUso.delete(usuario);
      total = Math.max(0, total - 1);
    },
  };
}

module.exports = { bloqueado, anotarFallo, olvidarFallos, limitador, limitadorPor, crearCupos };
