---
id: l-cloud-que-es
grupo: cloud
min: 12
titulo: Qué es la nube y por qué la piden en casi todas las ofertas
resumen: AWS, Azure y Google Cloud explicados sin jerga: qué alquilas, cómo se paga, regiones, IaaS, PaaS, SaaS y serverless.
practica: cl-1, cl-2
objetivos:
- Explicar qué es "la nube" y qué problema resuelve.
- Distinguir IaaS, PaaS, SaaS y serverless con ejemplos.
- Saber qué son una región y una zona de disponibilidad.
- Conocer las diferencias entre AWS, Azure y Google Cloud y cuál aprender primero.
clave:
- La nube es alquilar ordenadores, discos y servicios de otra empresa y pagar solo por lo que usas.
- IaaS te da máquinas; PaaS te da una plataforma para tu código; SaaS te da el programa terminado; serverless ejecuta funciones sueltas.
- Una región es una zona del mundo; dentro hay varias zonas de disponibilidad (centros de datos separados).
- Aprende una nube a fondo: las otras dos tienen los mismos conceptos con otros nombres.
---
## El problema que resuelve
Antes, para poner una web en internet, una empresa compraba servidores, los metía en una sala con aire acondicionado y pagaba a alguien para cuidarlos. Si un día llegaban muchos visitantes, la web se caía; si llegaban pocos, los servidores estaban parados y costando dinero.

**La nube** es alquilar todo eso a una empresa enorme que ya tiene los centros de datos montados. Pides un servidor y lo tienes en un minuto. Si ya no lo necesitas, lo borras y dejas de pagar. Se paga **por uso**: por horas de máquina, por gigas guardados, por peticiones atendidas.

## Las tres grandes
| Nube | De quién | Dónde se usa más |
| --- | --- | --- |
| **AWS** (Amazon Web Services) | Amazon | La más usada del mundo. Startups, empresas de todos los tamaños. Es la que más aparece en ofertas. |
| **Azure** | Microsoft | Empresas grandes, bancos y administraciones que ya usan Windows, Office y Active Directory. |
| **Google Cloud** (GCP) | Google | Datos, analítica, inteligencia artificial y Kubernetes. |

**¿Cuál aprender primero?** Si no sabes, **AWS**: es la que más piden. Pero mira las ofertas de tu ciudad (busca "AWS", "Azure" y "GCP" en LinkedIn o InfoJobs y compara cuántas salen). Lo importante: **los conceptos son los mismos en las tres**. Quien sabe AWS de verdad aprende Azure en semanas.

## IaaS, PaaS, SaaS y serverless
Son niveles de "cuánto te dan hecho". Piénsalo como comer pizza:

| Modelo | Qué te dan | Qué haces tú | Pizza | Ejemplos |
| --- | --- | --- | --- | --- |
| **IaaS** (infraestructura) | Máquinas virtuales, discos, redes | Instalar el sistema, Python, tu app, actualizar todo | Te dan la cocina; cocinas tú | AWS EC2, Azure Virtual Machines, Compute Engine |
| **PaaS** (plataforma) | Un sitio donde subir tu código y que se ejecute | Solo tu código y su configuración | Pizza congelada: la metes al horno | Elastic Beanstalk, Azure App Service, App Engine |
| **SaaS** (software) | El programa terminado | Usarlo | Pizza a domicilio | Gmail, Microsoft 365, Slack |
| **Serverless** (funciones) | Ejecutan una función tuya cuando llega un evento | Escribir la función | Pagas por porción, solo cuando comes | AWS Lambda, Azure Functions, Cloud Functions |

Cuanto más arriba en la tabla, más control y más trabajo. Cuanto más abajo, menos trabajo y menos control.

**Contenedores en la nube** van entre PaaS y serverless: subes tu imagen de Docker y la nube la arranca y la escala. Es lo más pedido hoy (AWS ECS y Fargate, Azure Container Apps, Google Cloud Run).

## Regiones y zonas de disponibilidad
- Una **región** es un lugar del mundo donde la nube tiene centros de datos: por ejemplo Irlanda, Frankfurt, Madrid o Virginia.
- Cada región tiene varias **zonas de disponibilidad**: centros de datos separados, con su propia luz y su propia red. Si uno se inunda, los otros siguen.
- Pon tus cosas en la región **más cerca de tus usuarios** (va más rápido) y, si importa, en **varias zonas** (no se cae todo a la vez).
- Algunas leyes obligan a guardar los datos de personas dentro de ciertos países: por eso la región también es una decisión legal.

## Responsabilidad compartida
La nube cuida **el edificio, las máquinas y la red**. Tú cuidas **lo que pones dentro**: quién tiene permisos, qué puertos abres, tus contraseñas, tus datos. La mayoría de los "hackeos en la nube" son un bucket abierto al público o una clave subida a GitHub, no un fallo de Amazon.

## Cómo practicar gratis (y sin sustos)
Las tres tienen **capa gratuita** o créditos para empezar. Antes de crear nada:

1. Activa el **doble factor (MFA)** en tu cuenta.
2. Crea una **alerta de presupuesto** de 1 o 5 euros: te avisa por email si empiezas a gastar.
3. **Borra lo que crees** al terminar de practicar.

Una máquina olvidada encendida un mes puede costar dinero de verdad. La alerta de presupuesto es lo primero, siempre.

## Así sí y así no
- **Sí** aprende primero los conceptos (cómputo, almacenamiento, redes, permisos) y luego los nombres de cada nube.
- **Sí** usa la región más cercana y apunta cuál usas: muchos "no encuentro mi máquina" son por estar mirando otra región.
- **No** uses la cuenta principal (root) para el día a día: crea un usuario con los permisos justos.
- **No** practiques sin alerta de presupuesto.
