---
id: l-ia-modelos
grupo: iaauto
min: 14
titulo: Modelos por dentro: entrenamiento, ajuste fino, razonamiento y modelos locales
resumen: Cómo se crea un modelo, qué cambia el ajuste fino, qué es un modelo que razona o multimodal, y qué necesitas para ejecutar uno en tu ordenador.
practica: ai-17
objetivos:
- Explicar las fases del entrenamiento.
- Elegir entre prompt, RAG y ajuste fino.
- Calcular a ojo si un modelo cabe en tu tarjeta gráfica.
- Elegir modelo probando con tus propios casos.
clave:
- El ajuste fino cambia cómo se comporta el modelo. Para darle datos nuevos, usa RAG.
- Cuantizar guarda cada número con menos bits. Ocupa menos y pierde algo de calidad.
- Memoria aproximada en GB: miles de millones de parámetros × bits ÷ 8, más un margen.
- Elige el modelo más pequeño que aprueba tus casos de prueba.
---
## Cómo se crea un modelo
1. **Preentrenamiento**: lee muchísimo texto y aprende a predecir el siguiente token. Es la parte carísima.
2. **Ajuste con instrucciones**: ve ejemplos de preguntas y buenas respuestas, y aprende a ayudar en vez de solo continuar el texto.
3. **Aprender de preferencias**: practica y recibe premio por las respuestas mejores, según personas o pruebas automáticas.

Lo aprendido queda en los **parámetros** (o pesos): miles de millones de números. Un modelo "8B" tiene 8.000 millones, porque la B viene de *billion*, mil millones en inglés.

Desde ahí **no aprende solo**. Tiene una fecha de corte y no conoce lo posterior, salvo que se lo des.

## Prompt, RAG o ajuste fino
| Quieres que... | Usa |
| --- | --- |
| Siga un formato o un tono | Prompt con ejemplos |
| Sepa cosas de tu empresa | RAG |
| Consulte un dato de ahora mismo | Una herramienta |
| Haga siempre una tarea muy concreta, con miles de ejemplos y un modelo pequeño | Ajuste fino |

El **ajuste fino** (*fine-tuning*) sigue entrenando un modelo con tus ejemplos. **LoRA** es la forma barata: deja el modelo como está y entrena una pieza pequeña que se le añade.

Sus pegas: necesitas buenos ejemplos, hay que repetirlo cuando cambias de modelo y no es una forma fiable de enseñarle datos.

**Destilar** es parecido: un modelo grande escribe ejemplos y uno pequeño aprende de ellos. Antes, lee las condiciones del proveedor: algunos no lo permiten.

## Palabras que verás al elegir modelo
- **Modelo que razona**: piensa paso a paso antes de contestar. Va mejor en matemáticas, código y planes. Tarda más y esos tokens se pagan.
- **Multimodal**: entiende también imágenes, audio o vídeo. Sirve para leer una factura escaneada.
- **MoE** (*mezcla de expertos*): solo trabaja una parte de sus parámetros en cada token. Es más rápido, pero hay que tenerlo entero en memoria.
- **Pesos abiertos**: puedes descargarlo y ejecutarlo. No significa que puedas hacer cualquier cosa: lee la licencia.
- **Benchmark**: un examen público. Orienta, pero no dice cómo irá con **tus** datos.

## Un modelo en tu ordenador
Programas como **Ollama** o **LM Studio** descargan un modelo y lo ejecutan en tu equipo. Ganas privacidad y pierdes capacidad y velocidad frente a los grandes.

Lo que decide si cabe es la **memoria de la tarjeta gráfica**. La cuenta rápida:

~~~
GB ≈ miles de millones de parámetros × bits ÷ 8 × 1,2

8B a 16 bits → 8 × 16 ÷ 8 × 1,2 = 19,2 GB
8B a  4 bits → 8 ×  4 ÷ 8 × 1,2 =  4,8 GB
~~~

El 1,2 es un margen orientativo. Las conversaciones largas necesitan más.

**Cuantizar** es guardar cada número con menos bits, como una foto más comprimida. A 8 bits casi no se nota; a 4 se nota algo más, y suele merecer la pena para que quepa.

## Cómo elegir, sin discutir
1. Junta 20 o 30 casos **reales** con su respuesta buena.
2. Pásalos por dos o tres modelos.
3. Compara aciertos, coste por tarea y tiempo.
4. Quédate con el más barato que apruebe.

Deja el nombre del modelo en la configuración, no repartido por el código. Los modelos se retiran y cambiarás más de una vez.

## Así sí y así no
- **Sí** prueba primero con un buen prompt: a veces ya basta.
- **Sí** repite tus casos cada vez que cambies de modelo.
- **No** hagas ajuste fino con datos personales sin revisar permisos: el modelo puede repetirlos.
- **No** elijas solo por la tabla de clasificación.
