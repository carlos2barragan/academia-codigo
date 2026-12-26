---
id: l-term-buscar
grupo: terminal
min: 12
titulo: Leer archivos y encontrar cualquier cosa
resumen: cat, less, head, tail y wc para leer; grep para buscar dentro de los archivos y find para buscarlos por su nombre.
practica: term-4, term-5, term-6
objetivos:
- Leer el principio o el final de un archivo grande sin abrirlo entero.
- Buscar texto con grep dentro de un archivo o de un proyecto completo.
- Encontrar archivos por nombre o tipo con find.
clave:
- head enseña el principio, tail el final y wc -l cuenta las líneas.
- grep busca dentro de los archivos; find busca los archivos.
- En grep, -i ignora mayúsculas, -n da el número de línea, -c cuenta y -r entra en las carpetas.
- El patrón de find va entre comillas para que la shell no lo cambie antes de tiempo.
---
## Leer sin abrir un editor
~~~
cat nota.txt           # todo el contenido
head -n 5 datos.csv    # las 5 primeras líneas
tail -n 20 app.log     # las 20 últimas
wc -l datos.csv        # cuántas líneas tiene
~~~

Sin `-n`, `head` y `tail` enseñan 10 líneas.

`cat` está bien para archivos cortos. Con uno de un millón de líneas te llena la pantalla. Para leerlo con calma usa `less archivo` en tu terminal: te mueves con las flechas y sales con la tecla **q**.

En el trabajo, `tail` es lo primero que se mira cuando algo falla: en un registro (log) lo más nuevo está **al final**. Con `tail -f app.log` se queda abierto y va enseñando las líneas nuevas. Se sale con Ctrl + C.

## Buscar dentro de los archivos: grep
~~~
grep "Lima" clientes.txt
~~~

Enseña las líneas que contienen "Lima". Estas son las opciones que más se usan:

| Opción | Qué hace |
| --- | --- |
| `-i` | Ignora mayúsculas y minúsculas |
| `-n` | Pone el número de línea delante |
| `-c` | Solo dice cuántas líneas coinciden |
| `-v` | Al revés: las líneas que **no** coinciden |
| `-r` | Busca en todos los archivos de una carpeta |
| `-l` | Solo los nombres de los archivos donde aparece |

~~~
grep -in "lima" clientes.txt     # sin importar mayúsculas, con número de línea
grep -rl "precioTotal" src       # ¿en qué archivos se usa precioTotal?
~~~

La segunda es oro cuando llegas a un proyecto que no conoces.

El patrón puede ser una **expresión regular**. Con tres símbolos ya haces mucho: `^` es el principio de la línea, `$` es el final y `.` es cualquier carácter. `grep "^2026" app.log` da las líneas que **empiezan** por 2026.

## Buscar los archivos: find
~~~
find . -name "*.pdf"           # los .pdf de aquí y de todas las carpetas de dentro
find . -type d -name "copias"  # solo carpetas (d) con ese nombre
find . -type f -name "*.log"   # solo archivos (f)
~~~

- El primer dato es **desde dónde** busca. El punto es la carpeta actual.
- Pon el patrón **entre comillas**. Sin ellas, la shell cambia `*.pdf` por los nombres que haya aquí, y `find` recibe algo distinto de lo que querías.

`find` también puede borrar lo que encuentra con `-delete`, siempre **al final**. Ejecútalo primero sin `-delete`, lee la lista y solo entonces añádelo.

~~~
find . -name "*.bak"            # 1. miro
find . -name "*.bak" -delete    # 2. borro
~~~

## ¿grep o find?
- ¿Sabes **algo que hay escrito dentro**? `grep`.
- ¿Sabes **cómo se llama** el archivo? `find`.
