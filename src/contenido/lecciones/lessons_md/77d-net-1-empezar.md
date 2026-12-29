---
id: l-net-empezar
grupo: dotnet
min: 14
titulo: Qué es .NET y tu primer programa en C#
resumen: Qué son C#, .NET, el SDK y el runtime, cómo instalarlo en Windows, los comandos dotnet, qué hay en cada archivo del proyecto y dónde se usa C# en el trabajo.
practica: net-1
objetivos:
- Explicar la diferencia entre C#, .NET, el SDK y el runtime.
- Instalar .NET 10 y ejecutar un programa en tu PC.
- Usar los comandos dotnet del día a día y entender los archivos de un proyecto.
- Escribir variables, un método y un texto con interpolación.
clave:
- C# es el lenguaje; .NET es la plataforma que lo compila y lo ejecuta.
- El SDK sirve para programar e incluye el runtime; el runtime solo ejecuta.
- Para empezar, elige una versión LTS: .NET 10 tiene soporte hasta noviembre de 2028.
- dotnet new crea, dotnet run ejecuta, dotnet test prueba y dotnet publish prepara la entrega.
---
## C# y .NET no son lo mismo
**C#** (se dice "si sharp") es un lenguaje de programación: las palabras y reglas con las que escribes. **.NET** es la plataforma que convierte ese código en un programa que funciona. Los dos los creó Microsoft, son gratis, de código abierto, y funcionan en Windows, Linux y Mac.

Piensa en una receta: C# es el idioma en que está escrita, y .NET es la cocina con todos sus aparatos.

| Pieza | Qué es |
| --- | --- |
| SDK | El paquete para programar: compilador, plantillas y el comando `dotnet`. Incluye el runtime. |
| Runtime | Lo justo para **ejecutar** programas ya hechos. Es lo que necesita un servidor. |
| CLR | El motor dentro del runtime. Ejecuta el código y limpia la memoria que ya no usas. |
| Biblioteca estándar | Miles de clases listas para usar: textos, fechas, archivos, internet. |
| NuGet | La tienda de paquetes de otros programadores, como npm o pip. |

Cuando compilas, tu C# se traduce a un código intermedio llamado **IL**. Al ejecutar, el CLR lo convierte en instrucciones para tu procesador.

## .NET y .NET Framework
Verás dos nombres parecidos en las ofertas de trabajo:

- **.NET** (antes ".NET Core"): el moderno, para todos los sistemas. Es el que aprendes aquí.
- **.NET Framework**: el antiguo, solo para Windows. Su última versión es la 4.8.1. Sigue vivo en muchas empresas, pero no se usa para proyectos nuevos.

Cada noviembre sale una versión de .NET. Las pares son **LTS** (soporte largo): reciben arreglos durante tres años. Las impares se mantienen dos.

| Versión | Tipo | Soporte |
| --- | --- | --- |
| .NET 8 | LTS | Terminó en noviembre de 2026 |
| .NET 10 | LTS | Hasta noviembre de 2028 |
| .NET 11 | Soporte corto | Salió en noviembre de 2026 |

Usa **.NET 10** salvo que tu empresa pida otra cosa.

## Instalarlo en Windows
Abre PowerShell y escribe:

~~~
winget install Microsoft.DotNet.SDK.10
~~~

También puedes bajar el instalador de `dotnet.microsoft.com`: elige **SDK**, no "Runtime". Cierra la terminal, abre otra y comprueba:

~~~
dotnet --version
~~~

Si sale un número que empieza por 10, está listo. Para escribir código tienes dos opciones:

- **Visual Studio Code** con la extensión **C# Dev Kit**. Es ligero y sirve para otros lenguajes. Es buena opción para empezar.
- **Visual Studio Community**. Es un programa grande solo para desarrollo, muy usado en empresas con .NET. Al instalarlo, marca "Desarrollo de ASP.NET y web". Ojo: no es lo mismo que Visual Studio Code.

## Cómo ejecutar los retos de esta ruta
**Forja compila y ejecuta tus retos de C#** si tienes instalado el SDK de .NET. Hazlo también a mano en tu PC, que es como se trabaja:

~~~
dotnet new console -n Practica -f net10.0
cd Practica
code .
dotnet run
~~~

1. La primera línea crea la carpeta Practica con un programa de consola.
2. Con `code .` la abres en Visual Studio Code.
3. Borra lo que hay en `Program.cs`, pega tu solución y guarda.
4. `dotnet run` compila y ejecuta. Si hay un error, te dice el archivo y la línea.

Los retos del nivel 3 necesitan un proyecto web (`dotnet new web`) y los del nivel 4 otro de pruebas (`dotnet new xunit`). Sus lecciones lo explican.

Con .NET 10 también puedes ejecutar un solo archivo sin crear proyecto: `dotnet run prueba.cs`. Es cómodo para probar ideas cortas.

## Los comandos que usarás
| Comando | Para qué |
| --- | --- |
| `dotnet new console -n Nombre` | Crear un proyecto. `dotnet new list` enseña todas las plantillas. |
| `dotnet run` | Compilar y ejecutar. |
| `dotnet watch` | Ejecutar y aplicar los cambios cada vez que guardas. |
| `dotnet build` | Solo compilar, para ver errores y avisos. |
| `dotnet test` | Lanzar las pruebas. |
| `dotnet add package Nombre` | Instalar un paquete de NuGet. |
| `dotnet new gitignore` | Crear un .gitignore preparado para .NET. |
| `dotnet publish` | Preparar la versión que va al servidor. |

## Qué hay en la carpeta
| Archivo o carpeta | Qué es | ¿A git? |
| --- | --- | --- |
| `Program.cs` | Donde empieza el programa. | Sí |
| `Practica.csproj` | La ficha del proyecto: versión de .NET y paquetes. | Sí |
| `bin/` | El programa compilado. | No |
| `obj/` | Archivos de trabajo del compilador. | No |

Cuando hay varios proyectos (la aplicación y sus pruebas, por ejemplo), se agrupan en una **solución**: un archivo `.slnx`, o `.sln` en los proyectos de antes.

## Tu primer código
~~~
string producto = "café";
int tazas = 2;
decimal precio = 1.50m;
bool conAzucar = false;

Console.WriteLine($"{tazas} de {producto}: {tazas * precio} euros");
Console.WriteLine($"¿Con azúcar? {conAzucar}");
~~~

- Cada variable lleva su **tipo** delante: texto (`string`), entero (`int`), dinero (`decimal`), sí o no (`bool`).
- Los decimales de tipo decimal llevan una **m** al final.
- Cada instrucción acaba en **punto y coma**.
- El **$** activa la interpolación: lo que va entre llaves se cambia por su valor.

Un **método** agrupa instrucciones con un nombre. Se escribe el tipo de lo que devuelve, el nombre y, entre paréntesis, lo que recibe:

~~~
string Recordatorio(string tarea, int hora)
{
    return $"A las {hora}: {tarea}";
}

string nota = Recordatorio("llamar al banco", 11);
Console.WriteLine(nota);   // A las 11: llamar al banco
~~~

Por costumbre, los métodos, las clases y las propiedades empiezan por **mayúscula** (`Recordatorio`) y las variables por minúscula (`nota`). C# distingue mayúsculas: `console` no es `Console`.

## Dónde se usa C#
- **APIs y webs** con ASP.NET Core. Es donde hay más trabajo: banca, seguros, tiendas, administración pública.
- **Blazor**: páginas web interactivas escritas en C# en lugar de JavaScript.
- **.NET MAUI**: aplicaciones para Android, iOS, Windows y Mac con el mismo código.
- **Unity**: uno de los motores de videojuegos más usados. Se programa en C#, con su propia versión del runtime.
- **Programas de escritorio** para Windows con WPF o Windows Forms.

## Comparado con Java y Python
| | C# | Java | Python |
| --- | --- | --- | --- |
| Tipos | Se comprueban al compilar | Se comprueban al compilar | Se comprueban al ejecutar |
| Bloques | Llaves | Llaves | Sangría |
| Mostrar algo | `Console.WriteLine(x);` | `System.out.println(x);` | `print(x)` |
| Consultar listas | LINQ | Streams | Comprensiones |
| Framework web | ASP.NET Core | Spring Boot | Django, FastAPI |
| Destaca en | Empresa, web y juegos | Empresa y Android | Datos, IA y automatización |

Si ya sabes Java, C# te resultará muy familiar. Si vienes de Python, lo nuevo son los tipos y las llaves. A cambio, el compilador encuentra muchos errores antes de ejecutar nada.

## Leer un error sin asustarse
~~~
Program.cs(3,14): error CS0029: No se puede convertir implícitamente el tipo 'string' en 'int'
~~~

Se lee por partes: archivo `Program.cs`, línea 3, columna 14, código del error y explicación. Empieza siempre por el **primer** error: a menudo los demás son consecuencia de ese. Si no lo entiendes, busca el código (CS0029) en la documentación de Microsoft.
