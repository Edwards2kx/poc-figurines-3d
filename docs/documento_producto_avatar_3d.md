# Documento de Producto — Avatares 3D Personalizados (Mini-Me / Funko)

## 1. Visión general

El producto permite a cualquier usuario crear, desde una web, una figura de colección física de sí mismo (o de quien elija), en un estilo visual predefinido (Funko, Chibi, Clash Mini Art Style), personalizando rostro, vestimenta y pose, para recibirla impresa en 3D en su domicilio.

La experiencia se divide en dos grandes momentos: **la configuración del avatar** (lo que el usuario ve y decide en la web) y **la operación de construcción** (lo que ocurre detrás de cámaras para convertir esa configuración en un objeto físico).

---

## 2. Experiencia del usuario (flujo de configuración)

### Paso 1 — Elegir el estilo de la figura

El usuario entra al configurador y lo primero que decide es el **estilo artístico general** de su figura:

- Funko (cabeza grande, cuerpo simplificado, ojos negros sólidos)
- Chibi (proporciones tiernas, cabeza muy grande, cuerpo pequeño y redondeado)
- Clash Mini Art Style (estilizado, brillante, expresivo)

Esta elección determina qué catálogo de piezas (cabezas base, cuerpos, accesorios) estará disponible en los pasos siguientes, ya que cada estilo tiene proporciones y niveles de detalle distintos.

### Paso 2 — Género y rasgos del rostro

El usuario define:

- Género de la figura
- Forma de cabeza
- Tipo y color de cabello
- Vello facial (ninguno, barba corta, barba completa, bigote, etc.) y su color
- Color de ojos
- Color de piel
- Accesorios de rostro (lentes, pecas, etc.)

Esta pantalla debería mostrar el resultado en tiempo real sobre un modelo 3D interactivo (rotable), para que el usuario vea exactamente cómo va quedando su figura antes de avanzar.

### Paso 3 — Vestimenta

El usuario elige una **vestimenta predefinida**, pensada para ocasiones o identidades reconocibles:

- Doctor/a
- Ingeniero/a
- Contador/a
- Profesor/a
- Jugador/a de fútbol
- (catálogo ampliable con el tiempo: chef, bombero, música, etc.)

Dentro de cada vestimenta, el usuario puede **cambiar el color** de la prenda dentro de una gama de colores predefinida (no colores libres, para mantener consistencia con los filamentos disponibles en producción).

### Paso 4 — Pose

El usuario elige la pose final de la figura, entre un catálogo de opciones fijas:

- Sentado
- Brazos en la cadera
- Pose de victoria
- Caminando
- (ampliable con el tiempo)

Este es el último paso de personalización visual — a partir de aquí, la figura queda "congelada" en su configuración final.

### Paso 5 — Checkout: pago y envío

El usuario revisa un preview final de su figura, ingresa los datos de pago y la dirección de envío, y confirma el pedido.

**Punto de decisión abierto — Cuenta de usuario:**

Recomiendo permitir iniciar sesión con Google (u otro proveedor social), pero **no obligarlo**. La mejor práctica de e-commerce es:

- Permitir configurar y comprar como invitado, sin fricción.
- Ofrecer la opción de "Guardar este avatar en tu cuenta" justo antes o después del pago (no al principio, para no interrumpir la creatividad del usuario con una pantalla de registro).
- El beneficio real de la cuenta es que el usuario pueda **volver a pedir la misma figura**, regalarla, o crear variantes (por ejemplo, la misma persona con otra vestimenta) sin rehacer todo el proceso desde cero — esto es valioso sobre todo si en el futuro ofreces figuras de "toda la familia" o "todo el equipo de trabajo".

---

## 3. Operación de construcción (de la configuración a la figura física)

Una vez confirmado el pedido, el sistema procesa la configuración elegida y genera todo lo necesario para fabricar la figura, sin intervención manual de diseño.

### 3.1 Los dos modelos 3D que se generan

- **Cabeza:** modelo único, impreso directamente en el color de piel elegido. Es la única pieza verdaderamente personalizada geométricamente (forma de cabeza, rasgos).
- **Cuerpo:** modelo ensamblado a partir de piezas prefabricadas (brazos, piernas, torso, ropa) según el catálogo elegido, más la pose seleccionada.

Ambos modelos se imprimen por separado y se ensamblan físicamente al final (pegado), replicando exactamente la estructura que el usuario vio en la vista previa web.

### 3.2 El vinilo de rasgos faciales

Los detalles finos del rostro (ojos, cejas, labios, pecas, forma de la barba) no se pintan a mano ni se imprimen en múltiples colores de plástico: se generan como un **vinilo/calcomanía impreso digitalmente**, compuesto automáticamente según las elecciones del usuario, y se aplica sobre la cabeza ya impresa como último paso antes del ensamblaje. Esto elimina por completo la necesidad de mano de obra artística especializada.

### 3.3 Resolviendo el color de accesorios (gorra, lentes, cabello) — respuesta a la duda planteada

Tomando como referencia la figura adjunta (un "ingeniero" con gorra, lentes y barba), la pregunta es válida: **una impresora 3D FDM de boquilla fina imprime un solo color por pieza a la vez**, no puede mezclar varios colores dentro de una misma pieza en un solo trabajo de impresión. Pero esto no es un obstáculo, porque la misma estrategia que ya se definió para el cuerpo (piezas separadas y pegadas) se extiende naturalmente a los accesorios de la cabeza:

| Elemento visual | Color en la referencia | Cómo se resuelve en producción |
|---|---|---|
| Gorra | Negro | Pieza impresa por separado en filamento negro, encajada/pegada sobre la cabeza |
| Armazón de lentes | Negro | Pieza pequeña impresa por separado (a evaluar si por fragilidad conviene mejor incluirla en el vinilo en lugar de imprimirla) |
| Piel del rostro | Tono claro | Color base de la propia pieza "cabeza" (filamento) |
| Cabello y barba | Castaño | Resuelto en el vinilo facial (no requiere pieza física aparte) |
| Ojos, cejas, labios | Varios tonos | Resuelto en el vinilo facial |

Con esta descomposición, **ninguna pieza individual necesita más de un color**, por lo que una impresora estándar de un solo cabezal (boquilla fina, PLA) es perfectamente suficiente — no se necesita una impresora multicolor ni pintura manual. La clave del sistema completo es que "color" siempre se resuelve de una de dos formas: **filamento de la pieza** (para superficies grandes y sólidas: piel, ropa, gorra, lentes) o **vinilo aplicado** (para el detalle fino del rostro que no se puede separar en piezas físicas).

### 3.4 Orden de producción

1. Impresión de la pieza "cabeza" en el color de piel elegido.
2. Impresión de las piezas del cuerpo, cada una en el color/prenda correspondiente.
3. Impresión de accesorios pequeños (gorra, lentes u otros) en su color correspondiente.
4. Aplicación del vinilo facial sobre la cabeza ya impresa.
5. Ensamblaje físico de todas las piezas (cabeza, cuerpo, accesorios).
6. Control de calidad visual.
7. Empaque y envío.

---

## 4. Resumen de decisiones abiertas

| Tema | Recomendación |
|---|---|
| Cuenta de usuario (Google/social) | Permitir, pero no obligar; ofrecerla como opción de "guardar avatar" cerca del checkout, no al inicio |
| Color de accesorios pequeños (gorra, lentes) | Resuelto por descomposición en piezas de un solo color + vinilo para el detalle fino |
| Piezas muy pequeñas/frágiles (ej. armazón de lentes) | Evaluar caso por caso si conviene imprimir como pieza física o incorporar al vinilo, según fragilidad |
