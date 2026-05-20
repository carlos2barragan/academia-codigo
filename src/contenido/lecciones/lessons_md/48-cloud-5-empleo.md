---
id: l-cloud-empleo
grupo: cloud
min: 9
titulo: Lo que piden las ofertas de cloud y cómo prepararte
resumen: Los puestos, las palabras que más se repiten en las ofertas, las certificaciones de entrada y tres proyectos para tu portafolio.
practica: cl-6, cl-10
objetivos:
- Reconocer los puestos que piden cloud y qué esperan de cada uno.
- Saber qué certificación hacer primero en cada nube.
- Tener tres ideas de proyecto para enseñar en una entrevista.
- Tener un plan de 4 semanas para seguir después de Docker.
clave:
- Las ofertas piden juntos: una nube, Docker, Linux, Git, CI/CD, Terraform y un lenguaje (Python sobre todo).
- Certificación de entrada: AWS Cloud Practitioner, Azure AZ-900 o Google Cloud Digital Leader; después, la de nivel Associate.
- Un proyecto desplegado de verdad, con su repositorio y su README, vale más que una certificación sola.
- Una nube a fondo y las equivalencias de las otras dos.
---
## Los puestos
| Puesto | Qué hace | Qué le piden de cloud |
| --- | --- | --- |
| **Cloud engineer** | Monta y mantiene la infraestructura en la nube | Mucho: redes, permisos, cómputo, Terraform |
| **DevOps / plataforma** | Automatiza cómo se construye y despliega el código | Contenedores, CI/CD, Kubernetes, Terraform |
| **SRE** | Que todo funcione y se recupere solo | Monitorización, alertas, alta disponibilidad |
| **Backend** | Escribe la API y la lógica | Desplegar contenedores y funciones, bases de datos gestionadas, colas |
| **Data engineer** | Mueve y prepara datos | Almacenamiento de objetos, bases de datos, servicios de datos (sobre todo en GCP y Azure) |

Para un primer trabajo, **backend con cloud** y **cloud o DevOps junior** son las puertas más habituales.

## Las palabras que más se repiten
Lee cinco ofertas de tu ciudad y verás casi siempre las mismas:

- **Una nube**: AWS, Azure o GCP (a veces "cualquiera de ellas").
- **Docker** y, en puestos más avanzados, **Kubernetes**.
- **Linux** y la terminal.
- **Git** y **CI/CD** (GitHub Actions, GitLab CI, Azure DevOps).
- **Infraestructura como código**: **Terraform** sobre todo.
- **Un lenguaje**: Python es el más pedido para cloud; Java y Go en backend.
- **Redes básicas**: IP, DNS, HTTP, puertos y firewalls.
- **Seguridad**: IAM, mínimo privilegio, secretos.

Casi todo eso está en Forja: Python, Git, Docker, la nube, y en Infraestructura, CI/CD, Kubernetes y Terraform.

## Certificaciones
No son obligatorias, pero ayudan a pasar el primer filtro, sobre todo sin experiencia. Haz primero la de entrada de tu nube y después la Associate:

| Nube | Entrada (conceptos) | Siguiente (técnica) |
| --- | --- | --- |
| AWS | AWS Certified Cloud Practitioner | AWS Solutions Architect Associate |
| Azure | AZ-900 (Azure Fundamentals) | AZ-104 (Administrator) o AI-200 (Developer) |
| Google Cloud | Cloud Digital Leader | Associate Cloud Engineer |

Los nombres y códigos de los exámenes cambian de vez en cuando: compruébalos en la web oficial de cada nube antes de prepararte. Las tres ofrecen formación gratuita oficial (AWS Skill Builder, Microsoft Learn y Google Cloud Skills Boost).

## Tres proyectos para tu portafolio
1. **Tu mini proyecto en la nube.** Coge `tiempo.py` (el del plan de 4 semanas), conviértelo en una pequeña API y despliégalo en Cloud Run, Container Apps o ECS con Fargate. Pon la URL en el README.
2. **Una API serverless.** Una función (Lambda, Azure Functions o Cloud Functions) que guarda y lee notas en una base de datos NoSQL. Con la política de permisos mínima.
3. **Todo con código.** Repite el proyecto 1 con Terraform y añade un GitHub Actions que despliega al hacer push a main. Esto es exactamente lo que hace un DevOps junior.

Cada proyecto: repositorio en GitHub, README con un dibujo de la arquitectura, cómo arrancarlo y cuánto cuesta. Y **bórralo de la nube al terminar** (deja el código y capturas).

## Plan de 4 semanas más: la nube
Para hacerlo después del plan de 4 semanas, a una hora al día:

| Semana | Qué | En Forja |
| --- | --- | --- |
| 5 | Qué es la nube, servicios y equivalencias. Crea tu cuenta con MFA y alerta de presupuesto. | Lecciones 1 y 2 de La nube; cl-1 a cl-4 |
| 6 | Permisos, redes y la terminal. Crea y borra un bucket desde la terminal. | Lecciones 3 y 4; cl-5 a cl-10 |
| 7 | Despliega tu mini proyecto en un contenedor gestionado. Empieza la certificación de entrada. | Proyecto 1 |
| 8 | CI/CD y Terraform. | Lecciones de Infraestructura; inf-4 y siguientes |

## Así sí y así no
- **Sí** elige una nube y termínala antes de tocar otra.
- **Sí** escribe en tu CV lo que **has desplegado**, no solo lo que has estudiado.
- **No** hagas tres certificaciones de entrada seguidas: mejor una de entrada y un proyecto.
- **No** pongas en el CV una nube que no hayas tocado: en la entrevista te preguntarán.
