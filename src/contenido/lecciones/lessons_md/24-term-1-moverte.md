---
id: l-term-moverte
grupo: terminal
min: 11
titulo: Qué es la terminal y cómo moverte por las carpetas
resumen: Abrir una terminal en Windows, Mac o Linux, entender dónde estás y moverte con pwd, ls y cd sin perderte.
practica: term-1
objetivos:
- Abrir una terminal en tu ordenador y saber qué shell estás usando.
- Leer una orden y distinguir su nombre, sus opciones y sus argumentos.
- Moverte con pwd, ls y cd, con rutas absolutas y relativas.
clave:
- La terminal siempre está dentro de una carpeta: pwd dice cuál, ls dice qué hay y cd cambia de sitio.
- Una ruta absoluta empieza por / y vale desde cualquier lugar; una relativa empieza donde estás.
- El punto es la carpeta actual, dos puntos son la de arriba y ~ es tu carpeta personal.
- ls -la enseña los detalles y también los archivos ocultos, que empiezan por punto.
---
## Hablar con el ordenador por escrito
Normalmente abres carpetas con el ratón. En la **terminal** haces lo mismo escribiendo: pides algo, pulsas Enter y lees la respuesta.

Al principio parece más lento. Pero lo que se escribe se puede **repetir, guardar y automatizar**, y la mayoría de los servidores no tienen ventanas ni ratón. Por eso la verás en Git, en Docker, en la nube y en cualquier trabajo de programación.

El programa que entiende lo que escribes se llama **shell**. Los más comunes son **bash** (Linux y Git Bash), **zsh** (Mac) y **PowerShell** (Windows). Las órdenes de esta ruta funcionan igual en bash y en zsh.

## Abre la tuya
| Sistema | Cómo se abre |
| --- | --- |
| Windows, para esta ruta | **Git Bash**: viene con Git para Windows (git-scm.com) |
| Windows, lo que ya trae | Menú Inicio, escribe **PowerShell** o **Terminal** (tiene su propia lección) |
| Mac | Cmd + Espacio y escribe **Terminal** |
| Linux | Busca **Terminal** en tus aplicaciones |

Los retos de esta ruta usan una terminal de práctica dentro de Forja. No toca los archivos de tu ordenador: puedes equivocarte sin miedo.

## Las partes de una orden
~~~
ls   -la   proyectos
|    |     |
|    |     argumento: sobre qué actúa
|    opciones: cómo lo hace
orden: qué hace
~~~

- Entre cada parte va un **espacio**. Por eso un nombre con espacios necesita comillas: `cd "Mis fotos"`.
- Las opciones cortas se pueden juntar: `ls -l -a` es lo mismo que `ls -la`.
- Linux distingue **mayúsculas y minúsculas**: `Fotos` y `fotos` son carpetas distintas.

## ¿Dónde estoy? pwd
La terminal siempre está dentro de una carpeta. `pwd` te dice cuál:

~~~
$ pwd
/home/ana
~~~

El `$` lo pone la terminal para decir que está lista. **No se escribe**.

## ¿Qué hay aquí? ls
~~~
$ ls
fotos  notas.txt  proyectos

$ ls -la
total 20
drwxr-xr-x 1 ana ana  4096 ene 15 09:00 .
drwxr-xr-x 1 ana ana  4096 ene 15 09:00 ..
-rw-r--r-- 1 ana ana    58 ene 15 09:00 .gitconfig
drwxr-xr-x 1 ana ana  4096 ene 15 09:00 fotos
-rw-r--r-- 1 ana ana   120 ene 15 09:00 notas.txt
~~~

- `-l` añade los detalles: permisos, dueño, tamaño y fecha. La primera letra es `d` si es una carpeta.
- `-a` enseña también los **ocultos**: los que empiezan por punto, como `.gitconfig` o `.env`.

## Ir a otro sitio: cd
~~~
cd proyectos        # entra en una carpeta que está aquí
cd proyectos/web    # entra dos niveles de golpe
cd ..               # sube a la carpeta de arriba
cd ~                # vuelve a tu carpeta personal (cd solo hace lo mismo)
cd -                # vuelve a la carpeta donde estabas antes
~~~

`cd` no imprime nada cuando sale bien. En la terminal, **el silencio suele ser buena señal**.

## Ruta absoluta o relativa
- **Absoluta**: empieza por `/` y es la dirección completa: `/home/ana/proyectos`. Vale desde cualquier sitio.
- **Relativa**: empieza donde estás. Si estás en `/home/ana`, basta con `proyectos`.

Es como dar una dirección: la completa con ciudad y calle, o "la segunda puerta a la derecha", que solo sirve si sabes dónde está la otra persona.

## Atajos que ahorran mucho tiempo
- **Tab** completa el nombre que estás escribiendo. Úsalo siempre: además evita erratas.
- **Flecha arriba** recupera la orden anterior.
- **Ctrl + C** para lo que se está ejecutando.
- `clear` limpia la pantalla.

## Error típico
~~~
$ cd fotos
bash: cd: fotos: No such file or directory
~~~

No significa que la carpeta no exista: significa que **no está aquí**. Escribe `pwd` y `ls`, y verás si estás en otro sitio o si el nombre es distinto.
