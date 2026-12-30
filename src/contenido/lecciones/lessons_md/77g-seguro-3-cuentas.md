---
id: l-seg-cuentas
grupo: seguro
min: 15
titulo: Cuentas seguras: contraseñas, intentos, segundo factor y recuperación
resumen: Cómo guardar contraseñas para que un robo de datos no las regale, frenar a quien las prueba a miles y no abrir una puerta trasera en "olvidé mi contraseña".
practica: sg-5, sg-6, sg-7
objetivos:
- Guardar contraseñas con sal y una función lenta.
- Frenar los intentos sin bloquear a la persona de verdad.
- Crear un enlace de recuperación que caduca y sirve una vez.
- Proteger la sesión.
clave:
- Una contraseña no se cifra ni se guarda: se guarda una huella lenta y con sal.
- "Correo o contraseña incorrectos": no digas cuál de los dos falló.
- El enlace de recuperación vale tanto como la contraseña.
- Una llave de acceso (passkey) o un segundo factor paran casi todo el robo de contraseñas.
---
## Lo primero: ¿tienes que hacerlo tú?
Usar el inicio de sesión de tu framework, el de Google u otro servicio probado suele ser más seguro que uno propio. Esta lección te sirve para entenderlo, revisarlo y no romperlo.

## Guardar contraseñas
| Cómo se guarda | Si te roban la base de datos |
| --- | --- |
| Tal cual | Las tienen todas |
| Con SHA-256 | Prueban miles de millones por segundo |
| Con una función **lenta** y **sal** | Cada intento cuesta tiempo y memoria |

- La **huella** (*hash*) no tiene marcha atrás: solo puedes repetirla y comparar.
- La **sal** es un valor al azar distinto para cada persona. Dos personas con la misma contraseña tienen huellas distintas.
- La función **lenta**: **Argon2id** es la recomendada hoy. Si no la tienes, **scrypt**. **bcrypt** sigue siendo habitual en proyectos que ya existen, pero solo mira los primeros 72 bytes: ojo con las frases muy largas.

~~~
import hashlib, secrets

sal = secrets.token_bytes(16)
huella = hashlib.scrypt(b"mi frase larga", salt=sal, n=2**17, r=8, p=1, maxmem=2**28)
~~~

En un proyecto real usa una librería como `argon2-cffi`: guarda juntos el algoritmo, la sal y la huella, y sabe comprobarlos.

Compara siempre con `hmac.compare_digest`, que tarda lo mismo acierte o falle.

## Qué pedir al elegir contraseña
- Largo antes que raro: 15 caracteres o más, y 8 como mínimo si hay segundo factor.
- Permite frases, espacios y pegar desde un gestor de contraseñas.
- Rechaza las que ya se han filtrado o son típicas.
- No obligues a cambiarla cada tres meses: acaban en `Verano2026!`. Cámbiala si hay sospecha de robo.

## Frenar a quien prueba
Hay dos ataques distintos:

- **Muchas contraseñas contra una cuenta**: cuenta fallos **por cuenta**.
- **Contraseñas robadas de otra web**, una por cuenta: cuenta fallos también **por IP**, y mira si suben de golpe.

Tras varios fallos, haz **esperar** unos minutos. No bloquees para siempre: cualquiera podría dejar fuera a otra persona fallando a propósito.

Contesta lo mismo si el correo no existe: "Correo o contraseña incorrectos". Y en recuperación: "Si existe una cuenta, te hemos escrito".

Que tampoco lo cuente el reloj: si el correo no existe, haz igualmente la cuenta lenta con una huella inventada. Si no, contestarías antes y se notaría.

## Segundo factor y passkeys
| Método | Qué tal |
| --- | --- |
| Código por SMS | Mejor que nada. Se puede robar la línea |
| Aplicación de códigos | Bien. Aún pueden engañarte para que lo escribas en una web falsa |
| **Passkey** o llave física | Lo mejor: solo funciona en la web verdadera |

Una **passkey** guarda una clave privada en tu dispositivo y la desbloqueas con el dedo, la cara o el PIN. El servidor solo tiene la pública: robarla no sirve de nada.

Da códigos de recuperación, y guarda su huella, no el código.

## "Olvidé mi contraseña"
1. Crea un código al azar con `secrets.token_urlsafe(32)`. Nunca con `random`, que se puede adivinar.
2. Guarda su **huella**, el correo y cuándo caduca (por ejemplo, 30 minutos).
3. Manda el enlace por correo.
4. Cuando la persona **envía la contraseña nueva**, comprueba que el código existe y no ha caducado, y bórralo. No lo gastes al abrir el enlace: algunos correos lo abren solos para analizarlo.
5. Cambia la contraseña, cierra las demás sesiones y avisa por correo. Que entre después con la contraseña nueva, no automáticamente.
6. Limita cuántas veces se puede pedir.

Para el código basta SHA-256: es tan largo y tan al azar que nadie lo va a adivinar. Las contraseñas las elige una persona, y por eso necesitan una función lenta.

## La sesión
- Cookie con **HttpOnly** (JavaScript no la lee), **Secure** (solo HTTPS) y **SameSite=Lax**.
- Crea un identificador **nuevo** al entrar.
- Al salir, bórrala también en el servidor.
- Vuelve a pedir la contraseña antes de cambiar el correo, borrar la cuenta o pagar.

## Phishing: el ataque a las personas
Una web falsa, un correo con prisa: "Tu cuenta se cierra hoy". Le pasa a gente muy preparada.

- Entra escribiendo tú la dirección o desde tu gestor de contraseñas. Si el gestor no rellena, sospecha.
- Nadie de soporte necesita tu código de verificación.
- Protege primero tu **correo** y tu **GitHub**: con ellos se recupera casi todo lo demás.

## Así sí y así no
- **Sí** activa el segundo factor en tu correo y en tu GitHub hoy.
- **No** mandes contraseñas por correo, ni las escribas en los logs.
- **No** uses preguntas como "¿nombre de tu mascota?": está en Instagram.
