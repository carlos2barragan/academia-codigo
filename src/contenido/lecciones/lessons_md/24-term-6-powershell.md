---
id: l-term-powershell
grupo: terminal
min: 11
titulo: PowerShell: la terminal de Windows
resumen: Las mismas tareas en PowerShell, qué órdenes de Linux también funcionan, y la gran diferencia: por la tubería viajan objetos.
practica: term-12
objetivos:
- Hacer en PowerShell lo que ya sabes hacer en bash.
- Entender los nombres Verbo-Sustantivo y pedir ayuda.
- Probar una orden peligrosa sin ejecutarla con -WhatIf.
clave:
- Las órdenes de PowerShell se llaman Verbo-Sustantivo, como Get-ChildItem o Copy-Item.
- Por la tubería de PowerShell viajan objetos con propiedades, no solo texto.
- Con -WhatIf ves lo que haría una orden sin que haga nada.
- ls, cd, cat, cp, mv y rm existen como alias, pero sus opciones no son las de Linux.
---
## Dos terminales en el mismo Windows
En Windows puedes usar **Git Bash**, con las órdenes de Linux, o **PowerShell**, que ya viene instalado. Muchas empresas usan Windows, así que conviene defenderse en los dos.

Mira el principio de la línea para saber en cuál estás. PowerShell empieza por `PS`:

~~~
PS C:\Users\ana>
~~~

## Los nombres se adivinan
Cada orden se llama **Verbo-Sustantivo**: `Get-Content` es "obtener contenido", `Remove-Item` es "quitar elemento". No distingue mayúsculas, y **Tab** completa los nombres.

| Quiero | bash | PowerShell | Alias |
| --- | --- | --- | --- |
| Saber dónde estoy | `pwd` | `Get-Location` | `pwd` |
| Listar | `ls` | `Get-ChildItem` | `ls`, `dir` |
| Cambiar de carpeta | `cd web` | `Set-Location web` | `cd` |
| Crear una carpeta | `mkdir web` | `New-Item -ItemType Directory web` | `mkdir` |
| Crear un archivo | `touch a.txt` | `New-Item a.txt` | `ni` |
| Leer | `cat a.txt` | `Get-Content a.txt` | `cat` |
| Copiar una carpeta | `cp -r web copia` | `Copy-Item -Recurse web copia` | `cp` |
| Mover o renombrar | `mv a.txt b.txt` | `Move-Item a.txt b.txt` | `mv` |
| Borrar | `rm a.txt` | `Remove-Item a.txt` | `rm` |
| Buscar texto | `grep "error" app.log` | `Select-String "error" app.log` | `sls` |
| Buscar archivos | `find . -name "*.log"` | `Get-ChildItem -Recurse -Filter *.log` | |

Los alias engañan un poco: `ls` funciona, pero `ls -la` da error, porque por debajo es `Get-ChildItem`. Para ver también los ocultos se usa `Get-ChildItem -Force`.

## La gran diferencia: objetos
En bash, por la tubería viaja **texto**. En PowerShell viajan **objetos** con propiedades: cada archivo tiene su `Name`, su `Length` (tamaño en bytes) y su `LastWriteTime`. No hace falta cortar columnas:

~~~
Get-ChildItem *.jpg | Where-Object { $_.Length -gt 1MB } | Sort-Object Length -Descending
~~~

- `Where-Object` filtra. `$_` es el objeto que está pasando en ese momento.
- `Sort-Object` ordena por la propiedad que le digas.
- `Select-Object -First 5` se queda con los cinco primeros, como `head`.
- `Measure-Object` cuenta, como `wc`.

Para comparar se usan palabras, igual que en los corchetes de bash: `-eq`, `-ne`, `-gt`, `-lt`. Con `-like "*.txt"` admite comodines.

## Red de seguridad: -WhatIf
~~~
Remove-Item *.tmp -WhatIf
~~~

Te dice qué borraría **sin borrar nada**. Cuando la lista sea la que quieres, quita `-WhatIf`. Funciona también con `Copy-Item` y `Move-Item`.

## Variables y ayuda
~~~
$ciudad = "Lima"               # aquí sí lleva $ al crearla, y admite espacios
Write-Output "Vivo en $ciudad"
Get-Help Copy-Item -Examples   # ejemplos de uso
Get-Command *Item*             # órdenes que contienen esa palabra
~~~

## Error típico: los scripts no arrancan
Al ejecutar un archivo `.ps1` puede salir "la ejecución de scripts está deshabilitada en este sistema". Es una protección de Windows. Para tu usuario se cambia así:

~~~
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
~~~

Permite tus propios scripts y exige firma a los que vienen de internet. Aun así, no ejecutes un script que no hayas leído. Si el ordenador es de tu empresa, pregunta antes de cambiarlo.
