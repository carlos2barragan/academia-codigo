---
id: l-proy-terraform
grupo: proyectos
min: 8
titulo: Proyecto 7: infraestructura con Terraform
resumen: Arrancar la API del tiempo con Terraform en vez de con comandos, con variables, outputs y un .gitignore correcto, y opcionalmente llevarlo a la nube. Para hacerlo al terminar Terraform.
practica: pr-7
objetivos:
- Describir la infraestructura de tu app en archivos .tf.
- Usar variables y outputs para que sea reutilizable.
- Mantener el estado fuera de Git.
- Crear y destruir todo con dos comandos.
clave:
- La carpeta infra/ guarda los .tf y el .terraform.lock.hcl; nunca el estado.
- Variables para el puerto, la versión de la imagen y el número de copias.
- Un output con la URL de la app.
- Si apply y destroy funcionan a la primera en una carpeta limpia, el proyecto está bien.
---
## Qué vas a hacer
Que con `terraform apply` arranquen **varias copias** de tu API del tiempo (contenedores de Docker en tu PC), y con `terraform destroy` desaparezcan. Gratis, con el provider de Docker.

## Estructura (en el mismo repositorio)
~~~
tiempo-api/
  app.py
  Dockerfile
  infra/
    main.tf
    variables.tf
    outputs.tf
    .terraform.lock.hcl
  .gitignore         # con .terraform/ y *.tfstate
  README.md
~~~

## Paso a paso
1. `infra/main.tf`: el bloque `terraform` con el provider de Docker y el `provider "docker"`. `terraform init`. Commit (con `.terraform.lock.hcl`, y el `.gitignore` de Terraform).
2. Un `docker_image` que use tu imagen local `tiempo:1.0`. Añade `keep_locally = true` para que `destroy` no borre la imagen de tu PC.
3. `docker_container` con `for_each` para crear varias copias, cada una en un puerto (8081, 8082...). Commit.
4. `variables.tf`: la versión de la imagen y el mapa de copias y puertos. `outputs.tf`: las URLs de cada copia. Commit.
5. Pruébalo de cero:

~~~
cd infra
terraform init
terraform fmt
terraform validate
terraform plan
terraform apply
terraform destroy
~~~

6. README: qué crea, cómo arrancarlo, la salida de `terraform output` y una captura del `plan`.

## Extras (elige uno)
- Llévalo a la nube: un bucket con estado remoto y, por ejemplo, el servicio de Cloud Run con el provider de Google (recurso `google_cloud_run_v2_service`). Destrúyelo al terminar.
- Convierte el contenedor en un **módulo** en `infra/modulos/web` y úsalo dos veces.
- Añade una red de Docker (`docker_network`) y conecta las copias a ella.

## Antes de entregar: seguridad
- El archivo de estado puede llevar contraseñas en claro. No lo subas nunca, ni tampoco los `.tfvars` con secretos.
- Marca las variables delicadas con `sensitive = true`: las oculta en pantalla, no en el estado.
- Lee el `plan` entero antes de aplicar y busca la palabra *destroy*.
- Sube `.terraform.lock.hcl`: fija la versión de los proveedores.

Después pasa [la lista de seguridad](#/leccion/l-seg-lista) y cuenta en tu README qué has comprobado.

## Cómo entregarlo
Pega el README en el reto **pr-7**, con el enlace al repositorio en la primera línea.
