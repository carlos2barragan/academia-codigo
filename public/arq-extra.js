const estilosExtra = [
  {
    id: 'mvc', nombre: 'MVC',
    uso: 'Modelo, vista y controlador reparten el trabajo de una interfaz. Aquí Spring MVC recibe un formulario y devuelve una página de confirmación.',
    motivo: 'Diseño quiere cambiar el recibo y cocina quiere limitar el pedido. Cada equipo puede trabajar en un archivo distinto.',
    alternativa: 'Si la tienda solo ofrece una API a otras aplicaciones, puedes devolver datos y dejar que cada cliente dibuje su propia pantalla.',
    limite: 'MVC organiza la interacción. Todavía debes decidir cómo almacenar el pedido y dónde viven las transacciones.',
    pasos: [
      ['Formulario', 'El cliente elige dos cafés. El navegador envía cantidad=2 a POST /pedidos.', 180, 34, 'Incluye el token contra solicitudes falsificadas cuando usas sesiones con cookies.'],
      ['Controlador', 'Spring convierte la cantidad a entero. El controlador solicita la compra y entrega el recibo a la plantilla.', 180, 120, 'Obtén el usuario de la sesión autenticada. No aceptes un campo cliente que permita suplantarlo.'],
      ['Modelo', 'La operación comprueba la cantidad y guarda el pedido por $8.000. Devuelve un recibo con los datos que necesita la página.', 86, 248, 'Calcula el importe con precios del catálogo, incluso si alguien envía otro precio en el formulario.'],
      ['Vista', 'Thymeleaf reemplaza los campos de la plantilla en el servidor. El navegador recibe el HTML del recibo.', 274, 248, 'Usa texto escapado para los valores dinámicos y evita insertar HTML enviado por clientes.']
    ],
    conexiones: [[0,1],[1,2],[2,1,3],[1,3]],
    incidente: ['Alguien cambia el límite del formulario a 100. ¿Qué ocurre?', 'El modelo rechaza la cantidad antes de guardar. El navegador solo anticipa el error.', 'La línea discontinua devuelve el recibo al controlador.'],
    reto: '¿Dónde añadirías un botón para imprimir el recibo?', respuesta: 'En la vista del recibo. Imprimir una compra existente no debe crear otra.',
    lab: {
      files: [
        ['src/main/resources/templates/menu.html', 'Spring busca aquí las plantillas. El formulario conoce la ruta y los nombres de los campos. Si cambias cantidad en el controlador, revisa este contrato.',
          `<form th:action="@{/pedidos}" method="post">
  <input name="cantidad" type="number"
         min="1" max="10" value="2" required>
  <button>Pedir café</button>
</form>`, 2],
        ['src/main/java/cafe/web/PedidoController.java', 'En web se traduce HTTP al lenguaje de la tienda. El controlador depende de la operación de compra. El Model de Spring solo transporta datos a la vista.',
          `@PostMapping("/pedidos")
String pedir(@RequestParam int cantidad,
             Principal usuario, Model vista) {
  var recibo = pedidos.crear(usuario.getName(), cantidad);
  vista.addAttribute("recibo", recibo);
  return "recibo";
}`, 4],
        ['src/main/java/cafe/pedidos/Pedidos.java', 'El paquete pedidos reúne el modelo de negocio. Usa catálogo y almacenamiento, sin depender de plantillas. Una segunda interfaz puede reutilizar la operación.',
          `@Transactional
public Recibo crear(String cliente, int cantidad) {
  if (cantidad < 1 || cantidad > 10)
    throw new CantidadInvalida();
  long total = catalogo.precio("cafe") * cantidad;
  return registro.guardar(cliente, cantidad, total);
}`, 5],
        ['src/main/resources/templates/recibo.html', 'El nombre recibo que devuelve el controlador selecciona esta plantilla. Solo necesita los campos del recibo. Si los renombras, debes actualizar la vista.',
          `<h1>Pedido recibido</h1>
<p>Cafés: <span th:text="\${recibo.cantidad}"></span></p>
<p>Total en COP: <span th:text="\${recibo.total}"></span></p>`, 3]
      ],
      question: 'La tienda quiere mostrar el total en negrita después de comprar. ¿Qué archivo cambiarías?',
      target: 3, explanation: 'La plantilla del recibo ya recibe el total. Envuelve el valor en strong sin modificar el cálculo.',
      error: 'La vista vuelve a multiplicar cantidad por precio y muestra un total distinto al guardado cuando hay descuentos.',
      fix: 'Entrega el total definitivo en el recibo y limita la plantilla a darle formato.'
    }
  },
  {
    id: 'clean', nombre: 'Clean Architecture',
    uso: 'Organiza las dependencias hacia las reglas de negocio. Las capas externas conocen a las internas. El núcleo puede ejecutarse sin Spring ni SQL.',
    motivo: 'La caja y la web comparten límites de compra. Quieres comprobarlos con una prueba de Java aunque la base de datos esté apagada.',
    alternativa: 'Si solo necesitas editar unas pocas filas sin reglas, una aplicación por capas puede requerir menos conversiones.',
    limite: 'Adaptar los datos en cada frontera cuesta trabajo. Su valor aparece cuando las interfaces y el negocio cambian por motivos distintos.',
    pasos: [
      ['Entrada web', 'El controlador recibe dos unidades y llama a la operación con valores simples.', 180, 34, 'Exige una sesión válida antes de llamar al caso de uso. La identidad procede del servidor.'],
      ['Caso de uso', 'Coordina una compra. Consulta el precio, crea la entidad y llama al contrato de guardado.', 180, 122, 'Comprueba el permiso de compra también para clientes que lleguen por una entrada distinta de la web.'],
      ['Entidad', 'Pedido exige entre uno y diez cafés y calcula dos por $4.000. La entidad desconoce el destino de los datos.', 86, 252, 'Rechaza cantidades y precios inválidos antes de que exista un pedido listo para persistir.'],
      ['Adaptador', 'El caso de uso llama a Registro.guardar. En producción el objeto conectado a ese contrato ejecuta SQL.', 274, 252, 'Usa parámetros para separar datos de instrucciones y una cuenta con permisos mínimos.']
    ],
    conexiones: [[0,1],[1,2],[2,1,3],[1,3]],
    incidente: ['La caja intenta crear un pedido de cero cafés. ¿Debe depender del controlador web?', 'La entidad rechaza cero aunque la llamada venga de la caja. Ningún adaptador recibe ese pedido.', 'La ejecución llega al adaptador. En el código, el adaptador importa el contrato interno.'],
    reto: '¿Cómo probarías crear un pedido sin SQL?', respuesta: 'Inyecta un Registro de prueba que capture el pedido. Comprueba que se guardan dos unidades con total de $8.000.',
    lab: {
      files: [
        ['src/main/java/cafe/adapters/web/PedidosApi.java', 'El adaptador web importa el caso de uso. Convierte la petición en valores simples para evitar que las anotaciones HTTP se propaguen al núcleo.',
          `@PostMapping("/pedidos")
@ResponseStatus(HttpStatus.CREATED)
void crear(Principal usuario, @RequestBody Solicitud datos) {
  crearPedido.ejecutar(usuario.getName(), datos.cantidad());
}`, 4],
        ['src/main/java/cafe/application/CrearPedido.java', 'application define qué necesita de afuera. Registro es un contrato interno. La configuración de arranque inyecta su implementación mediante el constructor.',
          `public record CrearPedido(Registro registro, Menu menu, Permisos permisos) {
  public interface Registro { void guardar(Pedido pedido); }

  public void ejecutar(String cliente, int cantidad) {
    permisos.exigirCompra(cliente);
    var pedido = new Pedido(cliente, cantidad, menu.precioCafe());
    registro.guardar(pedido);
  }
}`, 7],
        ['src/main/java/cafe/domain/Pedido.java', 'domain mantiene las reglas comunes a cualquier canal. Solo usa Java. Esto permite comprobar el precio sin iniciar el servidor.',
          `public record Pedido(String cliente, int cantidad, long precio) {
  public Pedido {
    if (cantidad < 1 || cantidad > 10 || precio <= 0)
      throw new IllegalArgumentException();
  }
  public long total() { return Math.multiplyExact(precio, cantidad); }
}`, 3],
        ['src/main/java/cafe/adapters/sql/RegistroSql.java', 'sql traduce la entidad a columnas. Este archivo importa CrearPedido.Registro y conoce el esquema. Si cambia la tabla, el contrato puede seguir igual.',
          `public record RegistroSql(JdbcTemplate db)
    implements CrearPedido.Registro {
  public void guardar(Pedido p) {
    db.update("insert into pedidos(cliente,cantidad,total) values(?,?,?)",
              p.cliente(), p.cantidad(), p.total());
  }
}`, 2]
      ],
      question: 'La cafetería baja el máximo a ocho en todos los canales. ¿Dónde impones la regla compartida?',
      target: 2, explanation: 'El constructor de Pedido decide si la entidad es válida. Prueba los límites con ocho y nueve unidades.',
      error: 'CrearPedido instancia RegistroSql y obliga a abrir una conexión en cada prueba del negocio.',
      fix: 'Inyecta Registro en el constructor. El arranque de producción elige SQL y las pruebas eligen memoria.'
    }
  },
  {
    id: 'serverless', nombre: 'Serverless',
    uso: 'Un proveedor gestiona los servidores y activa una función por solicitud. Aquí una API invoca una función de JavaScript que escribe en DynamoDB.',
    motivo: 'La cafetería recibe muchos pedidos al abrir y casi ninguno de madrugada. El equipo prefiere pagar por ejecución y delegar el escalado.',
    alternativa: 'Con tráfico continuo, compara el coste y la latencia con una aplicación que permanezca en ejecución.',
    limite: 'El primer arranque puede tardar. Una función puede terminar en cualquier momento y la base de datos tiene sus propios límites.',
    pasos: [
      ['Ruta HTTP', 'La puerta de entrada recibe POST /pedidos y comprueba el token antes de invocar la función.', 180, 34, 'Configura el autorizador de la API y limita las solicitudes por cliente para controlar abuso y costes.'],
      ['Función', 'La función toma la identidad verificada, lee las dos unidades y calcula $8.000 para el café de precio fijo.', 180, 112, 'Valida la cantidad y el identificador de operación. Nunca confíes en un importe recibido del navegador.'],
      ['Escritura', 'Una escritura condicional guarda la compra solo si la clave de operación todavía no existe.', 180, 190, 'Construye la clave con el usuario verificado y el identificador de operación para aislar compras de clientes distintos.'],
      ['Tabla', 'Los pedidos sobreviven al cierre de la función. Cada clave identifica una compra de un cliente.', 180, 268, 'Restringe el rol de la función a las operaciones que necesita en esta tabla. Evita permisos globales.']
    ],
    conexiones: [[0,1],[1,2],[2,3]],
    incidente: ['Se pierde la respuesta y el cliente reintenta. ¿Se crean dos compras?', 'Con la misma clave, la condición impide la segunda escritura. Gestiona el conflicto devolviendo el resultado previo si los datos coinciden.', 'La ruta y la tabla se definen en infraestructura. La función y el acceso a datos son código ejecutable.'],
    reto: '¿Por qué no guardar los pedidos en una lista global?', respuesta: 'Dos invocaciones pueden usar instancias diferentes. Al terminar una instancia se pierde su memoria.',
    lab: {
      files: [
        ['infra/api.yaml', 'En infra se versionan recursos de despliegue. Este fragmento de AWS SAM enlaza una ruta con una función. La API referenciada debe tener configurada la autorización JWT.',
          `Pedidos:
  Type: AWS::Serverless::Function
  Properties:
    Handler: src/handlers/pedir.handler
    Events:
      Crear:
        Type: HttpApi
        Properties:
          ApiId: !Ref ApiPrivada
          Path: /pedidos
          Method: POST`, 10],
        ['src/handlers/pedir.js', 'handlers adapta el evento del proveedor. Llama al módulo de datos. Para una carta cambiante, extrae el precio fijo a un catálogo del servidor.',
          `export async function handler(event) {
  const cliente = event.requestContext.authorizer.jwt.claims.sub;
  const { cantidad, id } = JSON.parse(event.body);
  if (!Number.isInteger(cantidad) || cantidad < 1 || cantidad > 10
      || typeof id !== "string" || !/^[a-z0-9-]{8,64}$/i.test(id))
    return { statusCode: 400 };
  await guardar(cliente, id, cantidad, cantidad * 4000);
  return { statusCode: 201 };
}`, 7],
        ['src/data/pedidos.js', 'data encapsula el SDK de DynamoDB. El cliente de documentos se puede reutilizar entre llamadas, pero los datos de la compra se reciben como argumentos.',
          `export function guardar(cliente, id, cantidad, total) {
  return db.send(new PutCommand({
    TableName: process.env.TABLA,
    Item: { clave: cliente + "#" + id, cantidad, total },
    ConditionExpression: "attribute_not_exists(clave)"
  }));
}`, 5],
        ['infra/tabla.yaml', 'La infraestructura declara la clave que usa el código de datos. Conecta el nombre físico a la variable TABLA al desplegar. Cambiar la clave exige planificar una migración.',
          `Compras:
  Type: AWS::DynamoDB::Table
  Properties:
    BillingMode: PAY_PER_REQUEST
    AttributeDefinitions:
      - { AttributeName: clave, AttributeType: S }
    KeySchema:
      - { AttributeName: clave, KeyType: HASH }`, 8]
      ],
      question: '¿En qué archivo cambiarías la ruta pública a POST /compras conservando la misma función?',
      target: 0, explanation: 'La propiedad Path conecta la URL con el manejador. Coordina el cambio con los clientes de la API.',
      error: 'El manejador genera una clave nueva por invocación. Un reintento parece otra compra.',
      fix: 'Genera el identificador una vez por compra en el cliente. Reutilízalo y aplica la condición en la tabla, incluso si dos llamadas llegan juntas.'
    }
  },
  {
    id: 'cqrs', nombre: 'CQRS',
    uso: 'Separa las operaciones que cambian datos de las que responden preguntas. Aquí ambas usan la misma base y una vista SQL calcula el resumen al leer.',
    motivo: 'La caja necesita reglas de compra y cocina necesita una lista compacta de cafés por preparar. Cada pantalla usa una representación diferente.',
    alternativa: 'Si todos los usuarios leen y editan los mismos campos, un servicio sencillo con operaciones CRUD puede bastar.',
    limite: 'Mantienes dos modelos. Si después copias datos a otra base de forma asíncrona, el panel puede mostrar información atrasada.',
    pasos: [
      ['Comando', 'La caja envía CrearPedido con dos unidades. El comando expresa una intención de cambio.', 86, 42, 'Construye el comando con la identidad autenticada. Un cliente no decide en qué tienda tiene permiso para comprar.'],
      ['Escritura', 'El manejador valida y guarda dos cafés por $8.000. Al confirmar la transacción termina esta petición.', 86, 232, 'Comprueba el acceso a la tienda antes de modificar sus pedidos. Las consultas de pantalla no sustituyen esta validación.'],
      ['Consulta', 'Más tarde cocina solicita su lista. Esta segunda petición lee un resumen y no modifica pedidos.', 274, 42, 'Comprueba que el usuario de cocina pertenece a la tienda solicitada antes de devolver su lista.'],
      ['Vista SQL', 'La base filtra pedidos pendientes y devuelve la cantidad para cocina. La vista normal lee las filas confirmadas sin mantener otra copia.', 274, 232, 'Expón solo los campos de preparación y limita la lectura a la tienda autorizada en la consulta.']
    ],
    conexiones: [[0,1],[2,3]],
    incidente: ['Un empleado cambia la tienda en la URL. ¿Basta con ocultar el selector?', 'La consulta comprueba el permiso sobre la tienda elegida antes de leer. La URL es una entrada manipulable.', 'Cada columna representa una petición independiente. Comparten la tabla pedidos.'],
    reto: '¿Hace falta un bus de eventos para separar lecturas y escrituras?', respuesta: 'No. Puedes separar los manejadores dentro de una sola aplicación y leer de la misma base.',
    lab: {
      files: [
        ['src/main/java/cafe/commands/CrearPedido.java', 'commands expresa cambios solicitados. El comando transporta datos simples al manejador. Excluye total y estado para que solo el servidor los determine.',
          `public record CrearPedido(
    String cliente,
    long tienda,
    int cantidad
) {}`, 4],
        ['src/main/java/cafe/commands/CrearPedidoHandler.java', 'El manejador de escritura conoce las reglas y el almacenamiento. No necesita conocer el orden de columnas del panel de cocina.',
          `@Transactional
public void ejecutar(CrearPedido c) {
  permisos.exigirCompra(c.cliente(), c.tienda());
  if (c.cantidad() < 1 || c.cantidad() > 10)
    throw new CantidadInvalida();
  long total = menu.precioCafe(c.tienda()) * c.cantidad();
  pedidos.guardarPendiente(c, total);
}`, 7],
        ['src/main/java/cafe/queries/ColaCocina.java', 'queries devuelve una forma útil para la pantalla. Leer directamente la vista evita reconstruir entidades, pero crea una dependencia de sus columnas.',
          `public List<Turno> listar(String usuario, long tienda) {
  permisos.exigirCocina(usuario, tienda);
  return db.query(
    "select id, cantidad from cola_cocina where tienda = ? order by id",
    (fila, n) -> new Turno(fila.getLong("id"), fila.getInt("cantidad")),
    tienda);
}`, 4],
        ['src/main/resources/db/migration/V2__cola_cocina.sql', 'Las migraciones versionan el esquema. Esta vista depende de pedidos y calcula la lista al leer. Si ya aplicaste V2, introduce los cambios en otra migración.',
          `create view cola_cocina as
select tienda, id, cantidad
from pedidos
where estado = 'PENDIENTE';`, 4]
      ],
      question: 'Cocina quiere ordenar primero los pedidos con más cafés. ¿Dónde ajustarías el orden sin cambiar qué filas están pendientes?',
      target: 2, explanation: 'Cambia el ORDER BY de la consulta a cantidad DESC, id para desempatar por identificador. El comando sigue igual.',
      error: 'Al abrir la cola, listar marca automáticamente todos los pedidos como preparados. Recargar la pantalla cambia el negocio.',
      fix: 'Crea un comando MarcarPreparado con autorización y validación de estado. La consulta debe limitarse a devolver el resumen.'
    }
  }
];

if (typeof module !== 'undefined') module.exports = estilosExtra;
