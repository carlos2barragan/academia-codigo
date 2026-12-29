// Lo justo de xUnit para el reto net-12: xUnit no viene con el SDK y la jaula no puede descargarlo.
// Mismos nombres y mismo comportamiento en lo que enseña la lección. Se compila junto al código del estudiante.
using System.Collections;

namespace Xunit
{
    [AttributeUsage(AttributeTargets.Method)] public class FactAttribute : Attribute { }
    public class TheoryAttribute : FactAttribute { }
    [AttributeUsage(AttributeTargets.Method, AllowMultiple = true)]
    public class InlineDataAttribute(params object?[] datos) : Attribute { public object?[] Datos => datos; }

    public class FalloDePrueba(string m) : Exception(m);

    public static class Assert
    {
        static void Que(bool ok, string m) { if (!ok) throw new FalloDePrueba(m); }
        static bool Iguales(object? a, object? b) => a is IEnumerable x and not string && b is IEnumerable y and not string
            ? x.Cast<object?>().SequenceEqual(y.Cast<object?>()) : Equals(a, b);

        public static void Equal<T>(T esperado, T real) => Que(Iguales(esperado, real), $"Esperaba {esperado} y salió {real}");
        public static void NotEqual<T>(T esperado, T real) => Que(!Iguales(esperado, real), $"No esperaba {real}");
        public static void True(bool v) => Que(v, "Esperaba true");
        public static void False(bool v) => Que(!v, "Esperaba false");
        public static void Null(object? v) => Que(v is null, "Esperaba null");
        public static void NotNull(object? v) => Que(v is not null, "No esperaba null");

        // Como en xUnit, Throws exige el tipo exacto y ThrowsAny acepta los que heredan de él.
        public static T Throws<T>(Action f) where T : Exception => Caza<T>(f, exacta: true);
        public static T Throws<T>(Func<object?> f) where T : Exception => Caza<T>(() => f(), exacta: true);
        public static T Throws<T>(string? parametro, Action f) where T : ArgumentException
        {
            var e = Caza<T>(f, exacta: true);
            Que(e.ParamName == parametro, $"El parámetro era {e.ParamName}");
            return e;
        }
        public static T ThrowsAny<T>(Action f) where T : Exception => Caza<T>(f, exacta: false);

        static T Caza<T>(Action f, bool exacta) where T : Exception
        {
            try { f(); }
            catch (T e) when (!exacta || e.GetType() == typeof(T)) { return e; }
            catch (Exception e) { throw new FalloDePrueba($"Esperaba {typeof(T).Name} y lanzó {e.GetType().Name}"); }
            throw new FalloDePrueba($"Esperaba {typeof(T).Name} y no lanzó nada");
        }
    }
}
