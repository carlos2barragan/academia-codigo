---
id: l-plan-4-semanas
grupo: empezar
min: 7
titulo: Tu plan de 4 semanas: de cero a Python, Git y Docker
resumen: Qué leer y qué retos hacer cada día durante un mes, con una hora al día, y cómo saber si vas bien.
practica: pb-1, pb-2
objetivos:
- Saber exactamente qué hacer cada día del mes.
- Terminar la ruta Python paso a paso, los primeros retos de lógica y Python, lo básico de Git y Docker desde cero.
- Acabar con un mini proyecto propio empaquetado con Docker.
clave:
- Una hora al día, seis días a la semana; el séptimo, repaso.
- Si un día no te sale todo, no pasa nada: sigue al día siguiente donde lo dejaste.
- Un reto se ha aprendido cuando lo puedes reescribir sin mirar, no cuando lo superas una vez.
- En un mes no se aprende "todo": se aprende lo básico bien hecho, que es lo que permite seguir solo.
---
Primero, la verdad: **en un mes no se aprende a programar "completamente"**. Nadie lo hace, ni con cursos carísimos. Lo que sí se puede hacer en un mes, con una hora al día, es esto:

- escribir funciones de Python con if, bucles, listas, texto y diccionarios sin mirar la chuleta;
- resolver los primeros retos de lógica y de Python;
- guardar tu código con Git;
- empaquetar un programa con Docker;
- y tener un mini proyecto tuyo funcionando.

Con eso ya puedes seguir avanzando por tu cuenta. Este es el plan.

## Cómo es cada día
1. **Lee la lección del día** (10 a 15 minutos). Sin memorizar.
2. **Haz los retos** (30 a 45 minutos). Intenta sin pistas primero; si en 10 minutos no avanzas, abre una pista.
3. **Cuando superes un reto, mira la solución** y compárala con la tuya.
4. **Al final del día**, reescribe de memoria el reto que más te costó.

Las **Misiones de hoy** de la pantalla de inicio te proponen el siguiente reto de **Python paso a paso** mientras no lo termines. Puedes seguir las misiones o seguir esta tabla: van en el mismo orden.

## Semana 1: lo básico de Python
| Día | Lee | Haz | Al terminar sabrás… |
| --- | --- | --- | --- |
| 1 | Tu primer código: variables, tipos y print | pb-1, pb-2 | crear variables y devolver un resultado con return |
| 2 | Funciones, return y cómo resolver un reto | pb-3, pb-4 | escribir funciones con varios datos |
| 3 | Bloques de código, sangría y decisiones con if | pb-5, pb-6 | decidir con if, elif y else |
| 4 | (repasa la de bloques) | pb-7, pb-8, pb-9 | encadenar condiciones y usar and |
| 5 | Listas y bucles | pb-10, pb-11 | repetir con for y acumular |
| 6 | (repasa la de bucles) | pb-12, pb-13, pb-14 | contar, filtrar y crear listas nuevas |
| 7 | Repaso | Reescribe sin mirar pb-7, pb-10 y pb-13 | si te salen solos, la semana ha funcionado |

## Semana 2: texto, diccionarios y pensar como programador
| Día | Lee | Haz | Al terminar sabrás… |
| --- | --- | --- | --- |
| 8 | Recetas de texto y listas | pb-15, pb-16 | recorrer y construir textos |
| 9 | (repasa las recetas) | pb-17, pb-18 | limpiar texto y partirlo en palabras |
| 10 | Texto, diccionarios y cómo leer un error | pb-19, pb-20 | contar con diccionarios y leer errores |
| 11 | El método de 5 pasos (en Pensar como programador) | log-1, log-2 | atacar un problema antes de teclear |
| 12 | Condiciones y lógica booleana | log-3, py-1 | ordenar excepciones y juntar recetas |
| 13 | Casos borde | py-2, log-4 | pensar en la lista vacía y los casos raros |
| 14 | Repaso | Reescribe sin mirar pb-19, log-2 y py-1 | ya puedes con los retos fáciles de Python |

## Semana 3: Git y un poco más de Python
| Día | Lee | Haz | Al terminar sabrás… |
| --- | --- | --- | --- |
| 15 | Git desde cero | git-1, git-2, git-3 | guardar tu trabajo con commits |
| 16 | Ver el historial e ignorar archivos | git-4, git-5 | deshacer un add y usar .gitignore |
| 17 | Bucles, acumuladores e invariantes | log-5, log-6 | combinar dos listas y buscar parejas |
| 18 | Python para texto y datos | py-3 | agrupar y ordenar datos |
| 19 | Ramas, merge y conflictos | git-6, git-7 | trabajar en una rama y fusionarla |
| 20 | Hacer una petición HTTP desde tu código | bk-1, bk-2 | pedir datos a una API |
| 21 | Repaso | Reescribe sin mirar log-5 y py-3 | ya manejas listas, texto, diccionarios y Git |

## Semana 4: Docker y tu mini proyecto
| Día | Lee | Haz | Al terminar sabrás… |
| --- | --- | --- | --- |
| 22 | Qué es Docker y tus primeros comandos | dk-1, dk-2 | construir y arrancar un contenedor |
| 23 | El Dockerfile línea a línea | dk-3, dk-4, dk-7 | escribir un Dockerfile bien ordenado |
| 24 | Puertos, variables, volúmenes y Compose | dk-5, dk-6 | abrir puertos y configurar sin reconstruir |
| 25 | (repasa la de Compose) | dk-8, dk-9 | levantar app y base de datos juntas |
| 26 | Docker y Docker Compose (en Infraestructura) | inf-1 | el Dockerfile "de producción" |
| 27 | Mini proyecto, parte 1 | Ver abajo | escribir un programa tuyo desde cero |
| 28 | Mini proyecto, parte 2 | Ver abajo | empaquetarlo con Docker y subirlo a GitHub |

## El mini proyecto (días 27 y 28)
Un programa pequeño, pero tuyo de principio a fin:

1. **Día 27.** Escribe `tiempo.py`: pide el tiempo de una ciudad a una API pública (la lección de peticiones explica cómo), saca la temperatura del JSON y la imprime con una f-string. Separa el código en funciones pequeñas.
2. **Día 28.** Escribe su `Dockerfile`, constrúyelo con `docker build -t tiempo .` y ejecútalo con `docker run --rm tiempo`. Después crea un repositorio con `git init`, haz commit y súbelo a GitHub.

Si lo consigues, has usado en un solo proyecto todo lo del mes: funciones, diccionarios, peticiones, Git y Docker.

## Proyectos para tu GitHub
Además de los retos, al final de cada etapa hay un **proyecto pequeño** para subir a GitHub (grupo **Proyectos para tu GitHub** en Aprender). En este mes caben los tres primeros:

- **Proyecto 1, calculadora de notas**: el día 7, en lugar del repaso, o el fin de semana de la semana 1.
- **Proyecto 2, analizador de texto**: el día 14.
- **Proyecto 3, tareas en la terminal**: el día 21, con ramas y pull requests.

El mini proyecto de los días 27 y 28 es un primer contacto con el **Proyecto 4, API del tiempo en Docker**. Si lo terminas, ya tienes cuatro proyectos en tu GitHub.

## Y después: la nube, Kubernetes y Terraform
Cuando termines, lo siguiente que más piden las ofertas es, por este orden:

1. **La nube** (AWS, Azure y Google Cloud): tiene su propio plan de 4 semanas en la lección de empleo del grupo La nube. Proyecto 5: tu API en internet.
2. **Kubernetes desde cero**: un clúster en tu PC. Proyecto 6: tu API en Kubernetes.
3. **Terraform desde cero**: infraestructura como código, gratis con Docker. Proyecto 7.
4. **Infraestructura**: CI/CD con GitHub Actions. Proyecto 8: todo automático y tu portafolio listo.
5. **IA y automatizaciones desde cero** y **Agentes de IA**: prompts, harnesses, Hermes Agent, MCP y automatizaciones. Proyecto 9: tu agente que trabaja solo cada mañana.

A una hora al día, cuenta con unas 2 o 3 semanas para cada uno.

## Cómo saber si vas bien
- **Vas bien** si al final de cada semana puedes reescribir los retos del día de repaso sin mirar.
- **Ve más despacio** si superas retos copiando de la solución: borra tu código y vuelve a intentarlo al día siguiente.
- **Si te atascas más de un día en un reto**, sáltalo, sigue con el plan y vuelve a él el día de repaso. Muchas veces se desatasca solo.
- **Si te retrasas**, no recortes los días de repaso: retrasa el plan. Es mejor acabar en cinco semanas sabiendo que en cuatro sin saber.
