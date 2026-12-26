---
id: l-term-tuberias
grupo: terminal
min: 13
titulo: Unir comandos, guardar resultados y dar permisos
resumen: Redirecciones con > y >>, tuberías con |, encadenar con && y los permisos de Linux con chmod.
practica: term-7, term-8, term-9
objetivos:
- Guardar la salida de una orden en un archivo sin perder lo que había.
- Unir varias órdenes pequeñas con tuberías para responder una pregunta.
- Leer los permisos de un archivo y cambiarlos con chmod.
clave:
- Con > se reemplaza el archivo entero y con >> se añade al final.
- La tubería | pasa la salida de una orden a la entrada de la siguiente.
- uniq solo junta líneas repetidas que están seguidas, por eso antes va sort.
- Un script necesita permiso de ejecución (chmod +x) para lanzarlo con ./
---
## Guardar lo que sale: > y >>
~~~
echo "Lunes: gimnasio" > plan.txt     # crea el archivo o lo REEMPLAZA
echo "Martes: inglés" >> plan.txt     # AÑADE al final
cat norte.txt sur.txt > todo.txt      # junta dos archivos en uno
~~~

> El error que todo el mundo comete una vez: escribir `>` queriendo decir `>>`. El contenido anterior desaparece.

Las órdenes tienen dos salidas: la normal y la de **errores**. `>` guarda solo la normal. Para los errores se usa `2>`, y `/dev/null` es un agujero que se lo traga todo:

~~~
grep -r "clave" . 2> errores.txt     # los errores, a un archivo
ls carpeta 2> /dev/null              # los errores, a la basura
~~~

## Tuberías: |
Cada orden de Linux hace **una sola cosa**. La gracia está en unirlas: la salida de una entra en la siguiente, como en una cadena de montaje.

¿Qué ciudades aparecen más en `visitas.txt`, que tiene una por línea?

~~~
sort visitas.txt | uniq -c | sort -nr | head -n 2
~~~

1. `sort` ordena, y así las iguales quedan juntas.
2. `uniq -c` junta las repetidas y **cuenta** cuántas había.
3. `sort -nr` ordena por número (`-n`), de mayor a menor (`-r`).
4. `head -n 2` se queda con las dos primeras.

~~~
      9 Quito
      6 Lima
~~~

`uniq` solo ve las repetidas que están **seguidas**. Sin el primer `sort`, la cuenta sale mal y nadie te avisa.

Si cada línea tiene varias columnas, `cut` se queda con una: `cut -d ";" -f 3` parte por el punto y coma y coge la tercera.

Construye las tuberías **poco a poco**: ejecuta la primera orden, mira, añade la siguiente y vuelve a mirar.

## Encadenar: && y ||
~~~
mkdir salida && cp datos.csv salida/     # copia solo si la carpeta se creó
ls informe.txt || echo "No está"         # avisa solo si lo primero falló
~~~

`;` ejecuta lo siguiente pase lo que pase. `&&` es más seguro.

## Permisos
~~~
$ ls -l
-rwxr-xr-- 1 ana equipo 210 ene 15 09:00 copia.sh
~~~

Quita la primera letra y lee el resto **de tres en tres**:

| Trozo | Para quién | Qué puede hacer |
| --- | --- | --- |
| `rwx` | El dueño (`u`) | Leer (r), escribir (w) y ejecutar (x) |
| `r-x` | Su grupo (`g`) | Leer y ejecutar |
| `r--` | Los demás (`o`) | Solo leer |

Se cambian con `chmod`, de dos formas:

~~~
chmod +x copia.sh       # con letras: añade el permiso de ejecutar
chmod 640 datos.txt     # con números: dueño 6, grupo 4, demás 0
~~~

Los números son sumas: leer vale **4**, escribir **2** y ejecutar **1**. Así, 6 es leer y escribir, 7 es todo y 0 es nada.

- `755` es lo normal en un script: todos lo ejecutan y solo tú lo cambias.
- `600` es lo normal en un archivo con contraseñas o claves: solo tú lo lees.

Si algo da `Permission denied`, no pongas `chmod 777`. Le da permiso de todo a todo el mundo. Averigua qué permiso falta y da solo ese.

Para lanzar un script que está en tu carpeta se escribe `./copia.sh`. El `./` dice "el de aquí": la shell no busca programas en la carpeta actual por seguridad.

En Windows los permisos funcionan de otra manera: Git Bash muestra estas letras, pero `chmod` casi no tiene efecto. Donde importan es en Mac, Linux y los servidores.
