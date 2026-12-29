// Cada archivo corresponde a un nodo del diagrama, en su mismo orden.
const casosForja = {
  modular: {
    files: [
      ['web/carrito/enviar.js',
        'Carrito reúne las acciones de compra del navegador. Solo conoce la ruta pública. Puede cambiar el botón sin recompilar las reglas de Pedidos, pero necesita una respuesta del servidor para mostrar el total definitivo.',
        `const pedido = { codigo: "CAFE", cantidad: 2 };
const respuesta = await fetch("/pedidos", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(pedido)
});
if (!respuesta.ok) throw Error("Pedido rechazado");`, 2],
      ['tienda/pedidos/CrearPedido.java',
        'Agrupa por negocio. Pedidos coordina la compra y llama a la API pública de Menú en el mismo proceso. Esta llamada es barata, aunque ambos módulos se publican juntos. El cliente procede de la sesión.',
        `@Transactional
public long crear(Cliente cliente, String codigo, int n) {
    cliente.exigirPermisoDeCompra();
    if (n < 1 || n > 10) throw new CantidadInvalida();
    int precio = menu.precioDisponible(codigo);
    return registro.guardar(cliente.id(), codigo, n, precio * n);
}`, 5],
      ['tienda/menu/api/Menu.java',
        'La carpeta api contiene lo que otros módulos pueden pedirle a Menú. El catálogo interno decide si el producto está disponible. Puedes cambiar su tabla sin avisar a Pedidos, siempre que conserves el contrato de precio en pesos.',
        `public int precioDisponible(String codigo) {
    Producto cafe = catalogo.buscarDisponible(codigo)
        .orElseThrow(ProductoAgotado::new);
    return cafe.precioEnPesos(); // 4000
}`, 2],
      ['tienda/pedidos/datos/Registro.java',
        'El acceso a las tablas de pedidos queda dentro de su módulo. Registro utiliza la transacción abierta por crear. Si falla la línea, el error debe propagarse para revertir también la cabecera. Compartir base simplifica esto, pero exige respetar quién escribe cada tabla.',
        `long guardar(long cliente, String codigo, int n, int total) {
    long id = cabeceras.insertar(cliente, total); // 8000
    lineas.insertar(id, codigo, n);
    return id;
}`, 3]
    ],
    question: 'El catálogo agrega una fecha de retiro. ¿Dónde aplicarías el nuevo filtro de disponibilidad para todas las compras?',
    target: 2,
    explanation: 'Menú conoce el catálogo. Su consulta puede excluir los cafés retirados sin cambiar la firma de precioDisponible ni la multiplicación en Pedidos.',
    error: 'Pedidos consulta directamente la tabla de productos. Al renombrar una columna de Menú, comprar deja de funcionar.',
    fix: 'Haz que Pedidos consulte la API de Menú. Prueba que un café retirado detenga la compra antes de escribir la cabecera.'
  },
  capas: {
    files: [
      ['tienda/web/PedidoController.java',
        'En web se traducen HTTP y JSON a datos de Java. El controlador llama al servicio y elige el estado HTTP. Así puedes añadir otro canal de venta, a cambio de mantener una traducción por canal.',
        `@PostMapping("/pedidos")
@ResponseStatus(HttpStatus.CREATED)
public long crear(Principal usuario, @RequestBody Compra dto) {
    int n = Integer.parseInt(dto.cantidad());
    return servicio.crear(usuario.getName(), dto, n);
}`, 5],
      ['tienda/servicio/PedidoService.java',
        'Servicio reúne las reglas que deben cumplirse desde cualquier canal. Consulta el catálogo y usa el repositorio para guardar. Recibe datos de compra sin objetos HTTP. Si mezclas todas las operaciones en esta clase, se vuelve difícil probarlas por separado.',
        `public long crear(String cliente, Compra compra, int n) {
    direcciones.exigirPropietario(cliente, compra.direccion());
    if (n < 1 || n > 10) throw new CantidadInvalida();
    int total = menu.precio(compra.codigo()) * n;
    return pedidos.guardar(new Pedido(cliente, total));
}`, 3],
      ['tienda/datos/PedidoRepository.java',
        'La carpeta datos concentra el SQL. El servicio pide guardar un pedido y recibe su identificador. RETURNING permite obtenerlo en una sola consulta, aunque este SQL depende del motor utilizado, aquí PostgreSQL.',
        `public long guardar(Pedido pedido) {
    return jdbc.queryForObject(
        "INSERT INTO pedidos(cliente, total) VALUES (?, ?) RETURNING id",
        Long.class, pedido.cliente(), pedido.total());
}`, 3],
      ['db/migration/V1__pedidos.sql',
        'Las migraciones preparan la base antes de atender pedidos. Aquí se ve la tabla que recibe el INSERT. El motor protege sus restricciones incluso si escribe otro programa. Una base instalada necesita una nueva migración para cambiar el esquema.',
        `CREATE TABLE pedidos (
    id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    cliente text NOT NULL,
    total integer NOT NULL CHECK (total > 0)
);`, 2]
    ],
    question: 'La cafetería sube el máximo de diez a doce unidades también para pedidos telefónicos. ¿Qué archivo debe imponer el límite común?',
    target: 1,
    explanation: 'Ambos canales llaman al servicio. Prueba que acepte doce y rechace trece antes de invocar al repositorio.',
    error: 'La caja del local puede pedir veinte cafés porque el límite solo existe en el formulario web.',
    fix: 'Centraliza el límite en el servicio. El formulario puede anticipar el aviso. Traduce los errores de formato a HTTP 400 en la capa web.'
  },
  hexagonal: {
    files: [
      ['adaptadores/entrada/web/PedidoController.java',
        'Entrada agrupa las formas de iniciar una compra. Web depende del puerto de entrada CrearPedido y convierte la sesión en un comprador. Cada interfaz requiere esta traducción, pero añadir una consola deja intacto el cálculo.',
        `private final CrearPedido crearPedido;

@PostMapping("/pedidos")
public void pedir(Principal sesion, @RequestBody Compra compra) {
    Comprador quien = usuarios.verificado(sesion.getName());
    crearPedido.ejecutar(quien, compra.codigo(), compra.cantidad());
}`, 6],
      ['nucleo/aplicacion/Comprar.java',
        'El caso de uso vive dentro del núcleo. Implementa la entrada CrearPedido y recibe el puerto de salida GuardarPedido. En producción se le entrega un adaptador SQL y en una prueba, uno en memoria. Hay que elegirlos al construir la aplicación.',
        `public record Comprar(Menu menu, GuardarPedido salida) implements CrearPedido {
    public void ejecutar(Comprador quien, String codigo, int n) {
        quien.exigirPermisoDeCompra();
        if (n < 1 || n > 10) throw new CantidadInvalida();
        int total = menu.precio(codigo) * n;
        salida.guardar(new Pedido(quien.id(), codigo, n, total));
    }
}`, 6],
      ['nucleo/puertos/salida/GuardarPedido.java',
        'Salida declara una necesidad del núcleo en su propio vocabulario. Al ejecutar guardar, Java llama al adaptador elegido. Al compilar, es el adaptador quien importa esta interfaz. Cambiar la firma obliga a actualizar cada implementación.',
        `public interface GuardarPedido {
    void guardar(Pedido pedido);
}`, 2],
      ['adaptadores/salida/sql/PedidoSql.java',
        'El adaptador convierte el pedido a columnas. Puede importar el puerto y JDBC. Si cambia el esquema, ajusta aquí el mapeo y compruébalo con la base real. Una lista en memoria nunca detectará una columna mal escrita.',
        `public record PedidoSql(JdbcTemplate jdbc) implements GuardarPedido {
    public void guardar(Pedido p) {
        jdbc.update("INSERT INTO pedidos(cliente, codigo, n, total) VALUES (?, ?, ?, ?)",
            p.cliente(), p.codigo(), p.cantidad(), p.total());
    }
}`, 3],
      ['test/adaptadores/PedidoEnMemoria.java',
        'Esta alternativa solo vive en las pruebas. Pasa una instancia nueva a Comprar y revisa que reciba un pedido por 8.000 pesos. Pruebas las reglas sin conexión, aunque aún necesitas verificar el SQL por separado.',
        `final class PedidoEnMemoria implements GuardarPedido {
    final List<Pedido> recibidos = new ArrayList<>();
    public void guardar(Pedido pedido) {
        recibidos.add(pedido);
    }
}`, 4]
    ],
    question: 'La base renombró la columna n a unidades. El pedido conserva su significado. ¿Qué archivo de Java adaptas?',
    target: 3,
    explanation: 'PedidoSql traduce cantidad a una columna. Ajusta el INSERT y prueba contra el esquema nuevo. El puerto sigue recibiendo un Pedido.',
    error: 'Comprar crea un PedidoSql con new. Las pruebas empiezan a pedir una conexión a la base.',
    fix: 'Recibe GuardarPedido en el constructor. Conecta la implementación fuera del núcleo. Verifica que una compra sin permiso deje vacía la lista de prueba.'
  },
  servicios: {
    files: [
      ['entrada/web/CompraController.java',
        'Entrada es la puerta pública. Tras validar la sesión llama por red a Pedidos con una referencia estable para los reintentos. Centralizar el acceso simplifica al navegador, pero suma una llamada y requiere límites de espera.',
        `@PostMapping("/pedidos")
public Estado comprar(Principal usuario, @RequestBody Compra compra,
        @RequestHeader("Idempotency-Key") UUID referencia) {
    return pedidos.crear(usuario.getName(), referencia, compra);
}`, 4],
      ['pedidos/aplicacion/CrearPedido.java',
        'Pedidos tiene su propio despliegue. Guarda el importe calculado antes de contactar con Pagos mediante su API. El registro pendiente sobrevive a un corte de red, a cambio de tener que consultar después los cobros sin respuesta.',
        `Pedido p = ventas.crearORecuperar(cliente, referencia, compra);
if (p.confirmado()) return Estado.CONFIRMADO;
Resultado pago = pagos.cobrar(p.id(), p.total(), "COP");
if (pago.aprobado() && p.coincideCon(pago)) {
    ventas.confirmar(p.id());
}
return ventas.estado(p.id());`, 3],
      ['pagos/aplicacion/Cobrar.java',
        'Pagos concentra las reglas del proveedor externo. Reserva la referencia y verifica que el importe y la moneda coincidan en cada intento. Incluso si el proceso cae después del cargo, el proveedor debe reconocer esa misma clave al reintentar.',
        `Cobro c = cobros.reservarOValidar(id, total, moneda);
if (c.resuelto()) return c.resultado();
Resultado r = proveedor.cobrar(id, total, moneda);
cobros.registrar(id, r);
return r;`, 3],
      ['pagos/db/V1__cobros.sql',
        'Esta migración pertenece a Pagos. Su tabla permite consultar el resultado por pedido sin almacenar tarjetas. Una clave única evita filas duplicadas, pero por sí sola no evita dos cargos externos.',
        `CREATE TABLE cobros (
    pedido uuid PRIMARY KEY,
    total integer NOT NULL,
    moneda char(3) NOT NULL,
    estado text NOT NULL,
    referencia_proveedor text
);`, 2],
      ['pedidos/datos/Ventas.java',
        'Solo Pedidos modifica ventas. Tras comprobar referencia, importe y moneda, limita el cambio a una venta pendiente. El estado puede quedar atrasado respecto a Pagos hasta la siguiente conciliación.',
        `void confirmar(UUID id) {
    jdbc.update("UPDATE ventas SET estado = 'CONFIRMADO' " +
        "WHERE id = ? AND estado = 'PENDIENTE'", id);
}`, 3]
    ],
    question: 'Cambia el proveedor de cobro. ¿Dónde ajustarías la llamada externa manteniendo la misma API para Pedidos?',
    target: 2,
    explanation: 'Pagos traduce el cobro al proveedor. Verifica que un reintento con la misma referencia devuelva el resultado original y no vuelva a cobrar.',
    error: 'Pedidos interpreta un tiempo de espera agotado como rechazo y crea otro cobro con un identificador nuevo.',
    fix: 'Conserva la venta pendiente y consulta Pagos con la referencia original. Solo confirma al verificar el resultado y su importe.'
  },
  eventos: {
    files: [
      ['pedidos/aplicacion/Confirmar.java',
        'Pedidos guarda el hecho y el mensaje pendiente en la misma base. Esta bandeja de salida permite recuperar un aviso tras un reinicio. Exige una tabla y un proceso que la revise.',
        `@Transactional
public void confirmar(Pedido p) {
    pedidos.guardarConfirmado(p);
    bandeja.agregar(new PedidoCreado(p.id()));
}`, 4],
      ['pedidos/mensajeria/Publicador.java',
        'Mensajería depende del cliente del distribuidor. Solo marca la salida después de recibir confirmación de entrega al canal. Si el proceso cae entre ambas operaciones, puede volver a publicar el mismo identificador.',
        `for (Mensaje m : bandeja.pendientes()) {
    canal.publicarYEsperarConfirmacion("pedidos", "creado", m);
    bandeja.marcarEnviado(m.id());
}`, 2],
      ['infra/rabbit/Canales.java',
        'La configuración del distribuidor conecta un intercambio directo con dos colas. Ambas reciben la misma clave de ruta. Cada consumidor puede retrasarse de forma independiente y hay que vigilar dos colas.',
        `@Bean
Declarables rutas() {
    var bus = new DirectExchange("pedidos");
    var cocina = new Queue("cocina");
    var correo = new Queue("correo");
    return new Declarables(bus, cocina, correo,
        BindingBuilder.bind(cocina).to(bus).with("creado"),
        BindingBuilder.bind(correo).to(bus).with("creado"));
}`, 7],
      ['cocina/entrada/CrearComanda.java',
        'Cocina escucha su propia cola y escribe en su tabla de comandas. PostgreSQL necesita una restricción única sobre pedido. Esa restricción protege incluso si dos trabajadores reciben el mismo aviso simultáneamente.',
        `@RabbitListener(queues = "cocina")
public void recibir(PedidoCreado aviso) {
    jdbc.update("INSERT INTO comandas(pedido) VALUES (?) " +
        "ON CONFLICT (pedido) DO NOTHING", aviso.pedidoId());
}`, 4],
      ['correo/entrada/EnviarRecibo.java',
        'Correo consume una copia independiente. Consulta el destinatario verificado y usa la referencia como clave de envío único. Si el proveedor tarda, el recibo se retrasa mientras Cocina puede continuar.',
        `@RabbitListener(queues = "correo")
public void recibir(PedidoCreado aviso) {
    UUID id = aviso.pedidoId();
    Recibo recibo = compras.reciboVerificado(id);
    proveedor.enviarUnaVez(id, recibo);
}`, 5]
    ],
    question: 'Cocina y Correo compiten por una misma cola. A veces llega el recibo sin que se prepare café. ¿Dónde separarías las entregas?',
    target: 2,
    explanation: 'Declara dos colas con la misma ruta en Canales. Conecta cada consumidor a la suya y verifica que ambos reciban el mismo identificador.',
    error: 'El publicador marca el mensaje como enviado antes de que el distribuidor lo acepte. Una caída deja un pago aprobado sin comanda.',
    fix: 'Espera la confirmación de publicación y comprueba que el mensaje tenga ruta. Permite reintentos y prueba que dos entregas de la misma referencia produzcan una sola comanda.'
  }
};

if (typeof module !== 'undefined') module.exports = casosForja;
