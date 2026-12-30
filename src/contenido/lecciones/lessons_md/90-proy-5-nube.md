---
id: l-proy-nube
grupo: proyectos
min: 8
titulo: Proyecto 5: tu API en internet
resumen: Subir la API del proyecto 4 a la nube con una URL pública, explicar cuánto cuesta y borrarla al terminar. Para hacerlo al terminar La nube.
practica: pr-5
objetivos:
- Desplegar un contenedor en un servicio gestionado de la nube.
- Proteger la cuenta y controlar el gasto antes de empezar.
- Documentar la arquitectura, el coste y cómo borrarlo.
clave:
- Antes de desplegar: MFA y alerta de presupuesto.
- Cloud Run, Container Apps y ECS con Fargate arrancan tu imagen y te dan una URL con HTTPS.
- La app debe escuchar en 0.0.0.0 y en el puerto de PORT (ya lo hace desde el proyecto 4).
- Haz capturas y borra los recursos: el código y el README se quedan en GitHub.
---
## Qué vas a hacer
Poner la API del tiempo en internet, con una URL que puedas mandar a cualquiera, en **una** de estas nubes:

| Nube | Servicio | Comando principal |
| --- | --- | --- |
| Google Cloud | Cloud Run | `gcloud run deploy tiempo --source . --region europe-west1 --allow-unauthenticated` |
| Azure | Container Apps | `az containerapp up --name tiempo --resource-group rg-tiempo --source .` |
| AWS | ECS Express Mode o ECS con Fargate | Subir la imagen a ECR y crear el servicio desde la consola o la terminal |

Si no sabes cuál, **Cloud Run** es la más sencilla para empezar.

## Antes de nada
1. Cuenta creada con **MFA**.
2. **Alerta de presupuesto** de 5 euros.
3. Apunta la **región** que usas.

## Paso a paso
1. En el mismo repositorio del proyecto 4, crea una rama `nube`.
2. Despliega con el comando de tu nube. Comprueba `https://tu-url/salud` y `https://tu-url/tiempo?ciudad=Madrid`.
3. Añade al repositorio un archivo `despliegue.md` (o una sección del README) con los comandos exactos que usaste.
4. Añade al README la **URL** (aunque luego la borres, deja una captura), un **dibujo** sencillo (usuario → servicio de la nube → tu contenedor → Open-Meteo), **cuánto cuesta** (con poco tráfico suele estar dentro de la capa gratuita; compruébalo en la calculadora de precios de tu nube) y **cómo borrarlo**.
5. Pull request de `nube` a `main` y merge.
6. **Borra el servicio** cuando hayas hecho las capturas.

~~~
gcloud run services delete tiempo --region europe-west1
az group delete --name rg-tiempo
~~~

## Extras (elige uno)
- Despliégalo en una segunda nube y compara en el README qué fue más fácil.
- Guarda la configuración (por ejemplo, la ciudad por defecto) en una variable de entorno del servicio, no en el código.
- Mira los logs de tu servicio en la consola de la nube y añade una captura al README.

## Antes de entregar: seguridad
- Activa el segundo factor en tu cuenta de la nube y pon una alerta de gasto **antes** de desplegar.
- Apaga el modo de depuración. La dirección es pública desde el primer minuto.
- Pon un límite de peticiones: cada una puede costar dinero.
- Al terminar, borra el servicio y anula las claves que creaste.

Después pasa [la lista de seguridad](#/leccion/l-seg-lista) y cuenta en tu README qué has comprobado.

## Cómo entregarlo
Pega el README en el reto **pr-5**, con el enlace al repositorio en la primera línea.
