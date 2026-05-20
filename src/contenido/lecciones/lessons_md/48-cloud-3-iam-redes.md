---
id: l-cloud-iam-redes
grupo: cloud
min: 13
titulo: Permisos y redes: IAM, VPC y grupos de seguridad
resumen: Quién puede hacer qué (IAM y mínimo privilegio) y quién puede hablar con quién (redes privadas, subredes y reglas de firewall).
practica: cl-5, cl-6
objetivos:
- Leer y escribir una política de IAM en JSON.
- Aplicar el principio de mínimo privilegio.
- Dibujar una red con subred pública y subred privada.
- Decidir qué puertos abrir y a quién.
clave:
- IAM responde "¿quién puede hacer qué sobre qué?": identidad, acción y recurso.
- Mínimo privilegio: da solo los permisos necesarios, nunca "*" por comodidad.
- En la subred pública va solo lo que debe verse desde internet (el balanceador); la app y la base de datos van en la privada.
- Un grupo de seguridad es un firewall: por defecto todo cerrado, abres solo lo necesario y solo a quien lo necesita.
---
## IAM: quién puede hacer qué
Cada nube tiene un sistema de permisos. En AWS y Google se llama **IAM**; en Azure, **Microsoft Entra ID** con **RBAC** (roles). La pregunta siempre es la misma:

**¿Quién** (un usuario, un programa) puede hacer **qué acción** (leer, escribir, borrar) sobre **qué recurso** (este bucket, esa base de datos)?

En AWS los permisos se escriben como **políticas** en JSON:

~~~
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::fotos-forja/*"
    }
  ]
}
~~~

- `Version`: siempre `"2012-10-17"` (es la versión del lenguaje, no una fecha que debas cambiar).
- `Effect`: `Allow` (permitir) o `Deny` (denegar). Un `Deny` gana siempre.
- `Action`: qué se puede hacer. `s3:GetObject` es "leer un archivo de S3".
- `Resource`: sobre qué. Un **ARN** es el nombre completo de un recurso en AWS. `fotos-forja/*` significa "todos los archivos dentro del bucket fotos-forja".

Ojo con un detalle que cae en entrevistas: **listar** un bucket (`s3:ListBucket`) se da sobre el bucket (`arn:aws:s3:::fotos-forja`), y **leer archivos** (`s3:GetObject`) sobre su contenido (`arn:aws:s3:::fotos-forja/*`).

## Mínimo privilegio
Da a cada persona o programa **solo lo que necesita**. Si tu app solo lee fotos, no le des permiso para borrarlas. Si alguien roba sus credenciales, el daño queda limitado.

| Así no | Así sí |
| --- | --- |
| `"Action": "*"` y `"Resource": "*"` | Las acciones concretas sobre el recurso concreto |
| Usar la cuenta principal (root) para todo | Usuarios y roles con permisos justos; root solo para emergencias, con MFA |
| Claves de acceso guardadas en el código | Roles asignados al servicio (la nube le da credenciales temporales) |

**Roles**: en vez de meter una clave en tu programa, le das un **rol** al servicio (a la función Lambda, a la máquina virtual) y la nube le da credenciales que caducan solas. Es la forma correcta y la que esperan ver en una entrevista.

## Redes: quién puede hablar con quién
Una **VPC** (en Azure, **VNet**) es tu red privada dentro de la nube. Dentro creas **subredes**:

- **Subred pública**: tiene salida y entrada desde internet. Aquí va solo el **balanceador de carga**, que recibe las visitas y las reparte.
- **Subred privada**: sin entrada desde internet. Aquí van **tu app** y **la base de datos**.

~~~
Internet
   │  HTTPS (443)
   ▼
[ Balanceador ]          subred pública
   │  puerto 8000
   ▼
[ App ]  [ App ]         subred privada (en dos zonas)
   │  puerto 5432
   ▼
[ Base de datos ]        subred privada
~~~

## Grupos de seguridad: el firewall
Un **grupo de seguridad** (AWS), **NSG** (Azure) o **regla de firewall** (Google) decide qué tráfico entra. Por defecto todo está cerrado y abres solo lo necesario:

| Recurso | Deja entrar | Desde |
| --- | --- | --- |
| Balanceador | 443 (HTTPS) | Cualquiera (0.0.0.0/0) |
| App | 8000 | Solo el balanceador |
| Base de datos | 5432 (PostgreSQL) | Solo la app |

`0.0.0.0/0` significa "todo internet". Está bien para el puerto 443 del balanceador, y **nunca** para el puerto de la base de datos ni para SSH (22).

## Así sí y así no
- **Sí** activa MFA en todas las cuentas con permisos.
- **Sí** pon la base de datos en una subred privada.
- **Sí** reparte la app en dos zonas de disponibilidad.
- **No** abras el puerto 22 o 3389 a 0.0.0.0/0.
- **No** subas claves de acceso a Git: hay robots buscándolas en GitHub a todas horas.
