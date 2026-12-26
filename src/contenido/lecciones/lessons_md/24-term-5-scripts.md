---
id: l-term-scripts
grupo: terminal
min: 13
titulo: Variables y tus primeros scripts de bash
resumen: Guardar valores, usar el resultado de una orden dentro de otra, repetir con for, decidir con if y convertirlo todo en un script.
practica: term-10, term-11
objetivos:
- Crear variables y usarlas entre comillas.
- Meter el resultado de una orden dentro de otra con $( ).
- Escribir un script con for e if que trabaje sobre muchos archivos.
clave:
- Al crear una variable no van espacios alrededor del =, y para usarla se pone $ delante.
- Escribe siempre "$variable" entre comillas dobles, porque un espacio en el nombre rompe la orden.
- $(orden) se cambia por lo que imprime esa orden.
- Un script es un archivo con órdenes; la primera línea dice con qué programa se ejecuta.
---
## Variables
~~~
ciudad="Buenos Aires"
echo "Vivo en $ciudad"      # Vivo en Buenos Aires
~~~

- **Sin espacios** alrededor del `=`. Con `ciudad = "Lima"`, la shell cree que `ciudad` es una orden.
- Al crearla no lleva `$`. Al usarla, sí.
- Entre comillas **dobles**, las variables se cambian por su valor. Entre comillas **simples**, no: `'$ciudad'` es ese texto tal cual.

## Las comillas te salvan
~~~
carpeta="fotos de verano"
mkdir $carpeta        # crea TRES carpetas: fotos, de y verano
mkdir "$carpeta"      # crea una: fotos de verano
~~~

La shell parte por los espacios lo que no está entre comillas. Acostúmbrate a escribir siempre `"$variable"`.

## Usar el resultado de una orden: $( )
~~~
total=$(ls fotos | wc -l)
echo "Tienes $total fotos"
echo "Copia del $(date +%Y-%m-%d)"
~~~

La shell ejecuta lo que hay dentro de `$( )` y pone su resultado en ese sitio.

Un detalle útil: `wc -l lista.txt` imprime el número **y el nombre**. Con `wc -l < lista.txt`, el archivo entra por la entrada y sale solo el número.

## Repetir: for
~~~
for foto in *.jpg; do
  echo "Procesando $foto"
  cp "$foto" "copias/$foto"
done
~~~

En cada vuelta, `foto` vale un nombre distinto. Lo que va entre `do` y `done` se repite.

## Decidir: if
~~~
if [ -f config.txt ]; then
  echo "Hay configuración"
else
  echo "Falta config.txt"
fi
~~~

Los corchetes necesitan **espacios por dentro**. Estas son las comprobaciones más usadas:

| Escribes | Es verdad si |
| --- | --- |
| `[ -f "$x" ]` | Es un archivo que existe |
| `[ -d "$x" ]` | Es una carpeta que existe |
| `[ -s "$x" ]` | Existe y no está vacío |
| `[ "$a" = "$b" ]` | Los dos textos son iguales |
| `[ "$n" -gt 5 ]` | El número es mayor que 5 |

## Guardarlo en un script
Un script es un archivo de texto con las mismas órdenes que escribirías a mano. Crea `saludo.sh`:

~~~
#!/usr/bin/env bash
echo "Hola, $1"
echo "Estás en $(pwd)"
~~~

- La primera línea, el **shebang**, dice qué programa lo ejecuta.
- `$1` es el primer dato que le pases. `$2` es el segundo, y así.

~~~
chmod +x saludo.sh
./saludo.sh Marta
~~~

## Así sí y así no
- **Sí** prueba cada orden suelta antes de meterla en el script.
- **Sí** pon un `echo` delante de las órdenes peligrosas la primera vez: `echo rm "$archivo"` enseña lo que haría.
- **Sí** añade `set -e` al principio de tus scripts reales: el script se para en el primer error en lugar de seguir como si nada. La terminal de práctica ya se para sola.
- **No** escribas contraseñas dentro de un script.
- **No** hagas un script de 200 líneas. A partir de ahí, Python se lee mejor.
