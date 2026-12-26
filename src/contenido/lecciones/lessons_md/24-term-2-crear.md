---
id: l-term-crear
grupo: terminal
min: 11
titulo: Crear, copiar, mover y borrar sin sustos
resumen: mkdir, touch, cp, mv y rm, los comodines para trabajar con muchos archivos a la vez y cómo no borrar lo que no querías.
practica: term-2, term-3
objetivos:
- Crear carpetas anidadas y archivos vacíos.
- Copiar, mover y renombrar archivos y carpetas.
- Usar comodines y borrar con un método seguro.
clave:
- mkdir -p crea toda la ruta de carpetas de una vez y no se queja si ya existe.
- mv sirve para mover y para renombrar; cp deja el original donde estaba.
- Para copiar o borrar una carpeta entera hace falta -r.
- rm no tiene papelera: mira primero con ls lo que vas a borrar.
---
## Crear
~~~
mkdir recetas                 # una carpeta
mkdir -p recetas/postres/frio # la ruta entera, aunque falten carpetas por el camino
touch recetas/lista.txt       # un archivo vacío
~~~

Sin `-p`, `mkdir recetas/postres/frio` falla si `recetas/postres` todavía no existe. Puedes crear varias cosas a la vez separándolas con espacios: `mkdir dulces salados`.

Si el archivo ya existe, `touch` no borra su contenido: solo le pone la fecha de ahora.

## Copiar: cp
~~~
cp lista.txt lista-copia.txt   # copia con otro nombre
cp lista.txt copias/           # copia dentro de una carpeta
cp -r recetas copias/          # copia una carpeta con todo lo que tiene
~~~

El orden siempre es **qué** y luego **adónde**.

## Mover y renombrar: mv
~~~
mv lista.txt recetas/          # mueve el archivo a esa carpeta
mv lista.txt compra.txt        # lo renombra
~~~

No hay una orden aparte para renombrar. Mover un archivo a la misma carpeta con otro nombre **es** renombrarlo.

> Cuidado: si el destino ya existe, `cp` y `mv` lo **reemplazan sin preguntar**. En tu terminal puedes añadir `-i` para que pregunten antes.

## Comodines: muchos archivos a la vez
- `*` vale por cualquier texto: `*.jpg` son todos los que terminan en .jpg.
- `?` vale por un solo carácter: `foto?.jpg` es foto1.jpg, pero no foto10.jpg.

~~~
cp *.jpg copias/
mv informe-*.pdf informes/
~~~

La shell cambia el comodín por la lista de nombres **antes** de ejecutar la orden. `cp` recibe los nombres ya escritos.

## Borrar: rm
~~~
rm viejo.txt          # borra un archivo
rm -r carpeta         # borra una carpeta y todo lo de dentro
rmdir vacia           # borra una carpeta solo si está vacía
~~~

**No hay papelera.** Lo que borra `rm` no se recupera con un clic. Sigue siempre este método:

1. Comprueba dónde estás con `pwd`.
2. Mira la lista con `ls` y el mismo patrón: `ls *.tmp`.
3. Si es lo que querías, cambia `ls` por `rm`: `rm *.tmp`.

~~~
rm *.tmp      # borra los .tmp
rm * .tmp     # ¡un espacio de más! borra TODO y luego busca un archivo llamado .tmp
~~~

Desconfía de cualquier `rm -rf` que encuentres en internet: `-r` borra carpetas enteras y `-f` evita que pregunte. Léelo dos veces antes de pulsar Enter.

## Nombres que no dan problemas
Usa minúsculas, sin espacios ni acentos, con guiones: `informe-enero.txt`. Si un nombre ya trae espacios, ponlo entre comillas: `mv "Informe final.txt" informe-final.txt`.
