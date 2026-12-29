// Ocupa el lugar de System.Net.Quic (HTTP/3) al ejecutar los retos. ASP.NET pregunta al arrancar si hay HTTP/3, y solo por
// preguntar Windows abre la red, que en la jaula está cerrada. La alternativa era dejarle leer el registro del usuario.
[assembly: System.Reflection.AssemblyVersion("99.0.0.0")]
[assembly: System.Reflection.AssemblyFileVersion("99.0.0.0")]

namespace System.Net.Quic;

public sealed class QuicListener { public static bool IsSupported => false; }
public sealed class QuicConnection { public static bool IsSupported => false; }
