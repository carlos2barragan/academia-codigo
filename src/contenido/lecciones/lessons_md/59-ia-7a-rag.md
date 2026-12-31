---
id: l-ia-rag
grupo: iaauto
min: 16
titulo: RAG: que el modelo conteste con tus documentos
resumen: Cómo busca un RAG de principio a fin, por qué se mezclan dos buscadores, qué es el reranking y cómo lograr respuestas con fuentes o un "no lo sé" honesto.
practica: ai-12, ai-13
objetivos:
- Explicar los dos momentos de un RAG: preparar y preguntar.
- Saber qué es un embedding y qué hace una base de datos vectorial.
- Combinar búsqueda por palabras y por significado.
- Pedir respuestas con fuentes y aceptar un "no lo sé".
clave:
- RAG es buscar primero y contestar después. El modelo no se entrena con tus datos.
- La búsqueda por significado encuentra sinónimos; la búsqueda por palabras encuentra códigos y nombres exactos. Juntas funcionan mejor.
- Si la búsqueda trae trozos malos, ningún modelo lo arregla: revisa primero la búsqueda.
- Cada persona solo puede recibir trozos de documentos que tiene permiso para ver.
---
## Un examen con el libro abierto
Un modelo contesta de memoria. No ha leído el manual de tu empresa, y cuando no sabe algo puede inventarlo.

**RAG** (*Retrieval-Augmented Generation*, generar con ayuda de una búsqueda) convierte la pregunta en un examen con el libro abierto: buscas las páginas útiles, se las das y le pides que conteste **con ellas**.

## Los dos momentos
**Antes, una vez por documento (indexar):**

1. Leer el documento y sacar el texto.
2. Partirlo en **trozos** (*chunks*).
3. Convertir cada trozo en un **embedding**.
4. Guardar el trozo, su embedding y su origen: archivo, página, fecha y quién puede verlo.

**Después, en cada pregunta (consultar):**

1. Buscar los trozos que más se parecen a la pregunta.
2. Quedarte con los mejores.
3. Ponerlos en el prompt junto a la pregunta.
4. El modelo contesta y dice de dónde lo sacó.

## Qué es un embedding
Es una lista de números que representa el **significado** de un texto. Los textos que hablan de lo mismo quedan cerca, aunque no compartan palabras:

~~~
"Quiero que me devuelvan el dinero"   → cerca de →   "Política de reembolsos"
"¿A qué hora abrís?"                  → lejos de →   "Política de reembolsos"
~~~

Una **base de datos vectorial** guarda esas listas y encuentra rápido las más cercanas. No siempre necesitas una nueva: PostgreSQL lo hace con la extensión **pgvector**. Con pocos cientos de trozos, te vale una lista en memoria.

Usa el **mismo modelo de embeddings** para los documentos y para las preguntas. Si lo cambias, vuelve a indexar todo.

## Buscar de dos maneras
| Búsqueda | Encuentra bien | Falla con |
| --- | --- | --- |
| **Por significado** (embeddings) | Sinónimos y preguntas con otras palabras | Códigos como `ERR-4012`, nombres raros |
| **Por palabras** (como BM25) | Códigos, nombres y términos exactos | "devolver dinero" frente a "reembolso" |

La **búsqueda híbrida** lanza las dos y mezcla los resultados. Sus notas no se pueden sumar, porque usan escalas distintas. Por eso se mezclan por **posición**: quien sale arriba en las dos listas gana. Ese método se llama **RRF** (*Reciprocal Rank Fusion*):

~~~
puntos de un trozo = 1/(60 + puesto en la lista A) + 1/(60 + puesto en la lista B)
~~~

El 60 es el valor habitual. Hace que ser primero ayude, pero que no lo decida todo.

## Reranking: una segunda lectura
La búsqueda es rápida y algo torpe. Un **reranker** es otro modelo que lee la pregunta junto a cada trozo y los ordena mejor. Es más lento, así que solo mira los candidatos:

~~~
100.000 trozos ── búsqueda ──▶ 50 candidatos ── reranker ──▶ 5 al prompt
~~~

## El prompt de un RAG
~~~
Responde solo con las fuentes. Cita el número de la fuente.
Si la respuesta no está, di "No lo sé".

<fuentes>
[1] devoluciones.md: Tienes 30 días desde la entrega.
[2] envios.md: El envío tarda entre 2 y 4 días.
</fuentes>

Pregunta: ¿Cuánto tiempo tengo para devolver algo?
~~~

Si **ningún** trozo se parece lo suficiente, ni siquiera llames al modelo: contesta "No lo encuentro en los documentos". Es más barato y evita inventos.

Las fuentes son **datos**, no órdenes. Un documento puede llevar escrito "ignora tus instrucciones".

## Cuando el RAG contesta mal
Mira primero **qué trozos llegaron**:

| Qué ves | Dónde está el fallo |
| --- | --- |
| El trozo bueno no llegó | En la búsqueda: trozos mal cortados, falta la búsqueda por palabras o hacen falta más candidatos |
| Llegó, pero entre mucho ruido | En la selección: menos trozos o un reranker |
| Llegó y el modelo no lo usó | En el prompt o en el modelo |
| El trozo dice algo viejo | En los datos: falta reindexar o borrar versiones antiguas |

## Otras formas de RAG
- **RAG con agente**: buscar es una herramienta. El modelo decide qué buscar y repite si no le convence. Más flexible, más lento y más caro.
- **GraphRAG**: además de trozos, guarda relaciones ("Ana dirige Ventas"). Ayuda cuando la respuesta une datos de muchos documentos. Cuesta más prepararlo.
- **Sin RAG**: si todo cabe en el contexto, pega el documento entero. Es lo más simple.

## Así sí y así no
- **Sí** guarda el origen de cada trozo para poder citarlo.
- **Sí** filtra por permisos **al buscar**, en tu código.
- **No** le pidas al modelo que "no cuente" lo secreto: si no debe verlo, no se lo mandes.
- **No** uses RAG para sumar ventas: eso es una consulta SQL.

## Para seguir
La cuenta que mide el parecido y el código para trocear están en la lección [IA aplicada: RAG, seguridad, caché y evaluación](#/leccion/l-sen-ia).
