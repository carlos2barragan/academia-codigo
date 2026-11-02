---
id: l-arq-capas
grupo: arqapi
min: 20
titulo: Por dentro del código: capas, MVC, repositorio, hexagonal y clean
resumen: Quién llama a quién dentro de tu programa, qué es un repositorio, cómo funcionan los puertos y adaptadores y en qué se parecen MVC, hexagonal y clean.
practica: arq-1, arq-2, arq-3
objetivos:
- Separar presentación, reglas de negocio y acceso a datos.
- Escribir un repositorio y cambiar su implementación sin tocar las reglas.
- Aislar las reglas de las librerías externas con puertos y adaptadores.
- Reconocer MVC y clean architecture cuando te los encuentres en un proyecto.
clave:
- La capa de reglas no sabe si la llaman desde la web, desde la consola o desde una prueba.
- Un repositorio es la única puerta a los datos; quien lo usa no sabe dónde se guardan.
- Un puerto es lo que tu programa necesita; un adaptador es cómo se consigue con una tecnología concreta.
- Las dependencias apuntan hacia las reglas de negocio, nunca desde ellas hacia fuera.
---
## El problema: todo en la misma función
~~~
def crear_cita(peticion):
    if not peticion.json.get("paciente"):          # web
        return {"error": "falta"}, 400
    db = sqlite3.connect("clinica.db")             # base de datos
    if db.execute("SELECT ...").fetchone():        # regla de negocio
        return {"error": "ocupado"}, 400
    smtplib.SMTP("mail").sendmail(...)             # correo
~~~

Para probar la regla "no se puede reservar una hora ocupada" necesitas un servidor web, una base de datos y un correo. Y cambiar cualquiera de los tres obliga a tocar la regla.

## Tres capas
~~~
┌──────────────────────────────────────────┐
│ PRESENTACIÓN    entiende HTTP            │  lee la petición, elige el código 201 o 400
├──────────────────────────────────────────┤
│ NEGOCIO         entiende las reglas      │  "no se reserva una hora ocupada"
├──────────────────────────────────────────┤
│ DATOS           entiende dónde se guarda │  SQL, archivos, memoria
└──────────────────────────────────────────┘
        las llamadas solo bajan
~~~

~~~
class ServicioCitas:                       # NEGOCIO
    def __init__(self, repo):
        self.repo = repo                   # le DAN el repositorio: no lo crea él

    def reservar(self, hora):
        if self.repo.ocupada(hora):
            raise ValueError("Hora ocupada")
        return self.repo.guardar(hora)

def manejar_reserva(servicio, cuerpo):     # PRESENTACIÓN
    try:
        cita = servicio.reservar(cuerpo.get("hora", ""))
    except ValueError as error:
        return 400, {"error": str(error)}
    return 201, cita
~~~

Fíjate en dos detalles:

- El negocio avisa de los errores con **excepciones** (`ValueError`), no con códigos HTTP. Los códigos son cosa de la presentación.
- El servicio **recibe** el repositorio al construirse. A eso se le llama **inyección de dependencias**: en las pruebas le pasas uno falso y listo.

## El patrón repositorio
Un **repositorio** esconde dónde viven los datos detrás de métodos con nombre de negocio: `guardar`, `buscar`, `listar`. Puede haber varias implementaciones con **los mismos métodos**:

~~~
                  ┌──────────────────────┐
   Servicio ────▶ │ guardar / buscar /   │
                  │ listar               │   (lo que el servicio necesita)
                  └──────────┬───────────┘
              ┌──────────────┼──────────────┐
              ▼              ▼              ▼
        RepoMemoria      RepoSQLite     RepoPostgres
        (pruebas)        (tu PC)        (producción)
~~~

Dos trampas habituales:

- **Devolver el original.** Si `buscar` entrega el mismo diccionario que está guardado, quien lo reciba puede cambiar "la base de datos" sin llamar a `guardar`. Devuelve una copia: `dict(producto)`.
- **Convertir a medias.** Si guardas en texto (un archivo JSON), tienes que convertir al escribir (`json.dumps`) y al leer (`json.loads`).

## MVC: modelo, vista, controlador
Es el reparto clásico de las aplicaciones web (Django, Rails, Spring MVC, Laravel):

~~~
petición ──▶ CONTROLADOR ──▶ MODELO (datos y reglas) ──▶ base de datos
                  │
                  ▼
                VISTA (lo que se enseña: HTML) ──▶ respuesta
~~~

- **Modelo**: los datos y sus reglas.
- **Vista**: cómo se enseñan.
- **Controlador**: recibe la petición, habla con el modelo y elige la vista.

En una API sin pantallas, la "vista" es el JSON. Django llama a lo mismo MTV (*model, template, view*). El peligro de MVC es el **controlador gordo**: reglas metidas en el controlador. Por eso muchos equipos añaden una capa de **servicios** entre controlador y modelo.

## Hexagonal: puertos y adaptadores
En tres capas, el negocio todavía depende de la capa de datos de debajo. La **arquitectura hexagonal** (Alistair Cockburn) le da la vuelta: el negocio está en el centro y **dice qué necesita**; lo de fuera se adapta a él.

~~~
   QUIEN LLAMA (entrada)                          A QUIEN LLAMAS (salida)

   adaptador web ───┐        ┌──────────────┐        ┌── adaptador banco ──▶ Banco S.A.
   adaptador CLI ───┼──────▶ │   NÚCLEO     │ ──────▶├── adaptador correo ─▶ SMTP
   pruebas ─────────┘ puerto │  (reglas)    │ puerto └── adaptador falso (pruebas)
                             └──────────────┘
~~~

- **Puerto**: lo que el núcleo necesita, dicho en su idioma: "alguien con un método `cobrar(cliente, importe)` que diga si se pudo".
- **Adaptador**: la traducción entre ese puerto y una tecnología concreta.

La librería de un banco no habla como tú. El adaptador traduce:

~~~
class AdaptadorSMS:
    def __init__(self, proveedor):
        self.proveedor = proveedor

    def enviar(self, telefono, texto):          # mi idioma
        r = self.proveedor.send_message({"to": telefono, "body": texto})   # el suyo
        return r["code"] == 0                   # y traduzco la respuesta
~~~

Si cambias de proveedor, escribes otro adaptador. El núcleo ni se entera. Dinero: muchas pasarelas piden **céntimos en entero**, así que se convierte con `round(importe * 100)`, no con `int()`, porque `19.99 * 100` da `1998.9999999999998`.

## Clean architecture
Es la misma idea dibujada en círculos (Robert C. Martin):

~~~
┌────────────────────────────────────────────────┐
│ Frameworks y herramientas (web, base de datos) │
│  ┌──────────────────────────────────────────┐  │
│  │ Adaptadores (controladores, repositorios)│  │
│  │  ┌────────────────────────────────────┐  │  │
│  │  │ Casos de uso ("reservar cita")     │  │  │
│  │  │  ┌──────────────────────────────┐  │  │  │
│  │  │  │ Entidades (Cita, Paciente)   │  │  │  │
│  │  │  └──────────────────────────────┘  │  │  │
│  │  └────────────────────────────────────┘  │  │
│  └──────────────────────────────────────────┘  │
└────────────────────────────────────────────────┘
          las dependencias apuntan HACIA DENTRO
~~~

**La regla de dependencia**: un círculo interior no importa nada de uno exterior. Las entidades no saben que existe la base de datos.

## Cuál usar
| Estilo | Úsalo cuando | Cuidado con |
| --- | --- | --- |
| Todo junto | Un script de usar y tirar | Que el script se quede para siempre |
| Tres capas | La mayoría de aplicaciones | Servicios que solo reenvían sin reglas |
| MVC | Tu framework ya lo trae | Controladores gordos |
| Hexagonal o clean | Reglas importantes, varias integraciones, vida larga | Demasiadas interfaces para un CRUD simple |

En el trabajo lo normal es **seguir lo que ya usa el proyecto**. Mezclar tres estilos en un mismo repositorio es peor que cualquiera de ellos.
