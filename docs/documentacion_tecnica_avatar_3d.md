# Documentación Técnica — Avatares 3D Personalizados (Mini-Me / Funko)

## 1. Resumen de arquitectura

El sistema se compone de tres piezas que trabajan sobre una **misma fuente de verdad**: un configurador web (React + Three.js) donde el usuario arma su avatar en tiempo real, y un pipeline de generación (Python + Blender headless) que toma esa misma configuración para producir los archivos finales de impresión (STL) y el vinilo facial.

La regla de diseño central, definida durante el diseño del producto, es: **un modelo se modela una sola vez en Blender**, y se exporta en dos formas distintas según el consumidor (GLB liviano para preview web, alta resolución para impresión), unidas por convenciones de nombres consistentes (shape keys, anclajes/sockets) que permiten que el mismo JSON de configuración funcione en ambos lados.

---

## 2. Stack tecnológico

### 2.1 Frontend

| Tecnología | Rol |
|---|---|
| React | Framework de UI para el configurador y el checkout |
| Next.js (recomendado) o Vite + React Router | Enrutamiento, SSR/SSG para páginas de catálogo, y API routes si se quiere evitar un backend separado en etapas tempranas |
| TypeScript | Tipado estático, especialmente valioso para el esquema de configuración del avatar que viaja entre frontend, backend y Blender |
| Tailwind CSS | Estilos del configurador y checkout |
| Zustand (o Redux Toolkit) | Estado global de la configuración del avatar mientras el usuario navega los pasos (estilo, rostro, ropa, pose) |
| React Hook Form | Formularios de checkout (pago, dirección de envío) |
| Stripe.js / Stripe Elements | Procesamiento de pago |
| NextAuth.js (u OAuth de Google directo) | Autenticación opcional, siguiendo la recomendación de "guardar avatar" sin obligar registro |

### 2.2 Renderizado 3D (frontend)

| Librería | Rol |
|---|---|
| three.js | Motor de renderizado WebGL sobre el que corre todo lo demás |
| @react-three/fiber | Envuelve three.js en componentes declarativos de React (evita manejar la escena de forma imperativa) |
| @react-three/drei | Helpers listos para usar: `useGLTF` para cargar modelos, `OrbitControls` para rotar la vista previa, entornos de iluminación |
| GLTFLoader (parte de three.js) | Carga de los modelos GLB (cabeza, cuerpo, piezas de catálogo) |
| DRACOLoader | Compresión de mallas para que la carga en el navegador sea rápida, importante si el catálogo de piezas crece |

### 2.3 Backend / API

| Componente | Rol |
|---|---|
| Node.js (Express o API routes de Next.js) | Lógica de negocio: catálogo, órdenes, usuarios, sesiones de checkout |
| PostgreSQL | Persistencia de usuarios, configuraciones de avatar guardadas, órdenes |
| Almacenamiento S3-compatible | Archivos generados: GLB de preview, STL finales, PNG del vinilo facial |
| Redis + BullMQ | Cola de trabajos para disparar la generación en Blender de forma asíncrona (el checkout no debe esperar a que Blender termine de procesar) |

### 2.4 Pipeline de generación 3D (servicio separado)

| Componente | Rol |
|---|---|
| Blender (modo headless, `--background`) | Motor de generación del modelo final |
| Python + `bpy` | Script que recibe el JSON de configuración, aplica shape keys y selecciona/posiciona piezas de catálogo en sus anclajes, sube el nivel de subdivisión, valida que la malla sea manifold, y exporta STL |
| FastAPI (microservicio Python) | Endpoint interno que el backend de Node llama para encolar un trabajo de generación |

### 2.5 Generación del vinilo facial

| Componente | Rol |
|---|---|
| Sharp (Node.js) o Pillow (Python) | Composición por código de las capas del rostro (ojos, cejas, labios, pecas, barba) según las elecciones del catálogo, en una sola imagen final |
| Salida PNG de alta resolución | Archivo listo para impresión UV directa o corte de vinilo, según el proveedor elegido |

---

## 3. Convenciones técnicas del pipeline (deben respetarse en todo el proyecto)

Estas convenciones son las que permiten que el mismo modelo y la misma configuración funcionen tanto en el preview de Three.js como en la generación final de Blender:

- **Nombres de shape keys idénticos** entre el archivo `.blend` fuente y lo que se referencia en el JSON de configuración (ej. `ancho_mandibula`, `tamano_nariz`).
- **Nombres de huesos/anclajes idénticos** entre Blender y la escena de Three.js (ej. `cuello_anclaje` en el cuerpo, usado tanto para parentar la cabeza en el preview web como para posicionarla en el script de exportación a STL).
- **Un "anillo de vértices congelado"** en la base del cuello de la cabeza, que no se ve afectado por ningún shape key extremo, para garantizar que el encaje con el cuerpo sea siempre consistente, visual y físicamente.
- **Resolución de color por dos vías únicamente**: filamento de la pieza (superficies grandes y sólidas: piel, ropa, gorra, lentes) o vinilo facial (detalle fino que no se puede separar en piezas físicas). Ninguna pieza individual debería requerir más de un color de filamento.
- **Subdivision Surface como parámetro de exportación**, no como edición directa de la malla: subdivisión baja para el GLB web, subdivisión alta para el STL de impresión, sobre la misma malla base de control.

---

## 4. Modelo de referencia: `facecap.glb` (Three.js)

Durante la fase de exploración se identificó este modelo como la mejor referencia técnica disponible para validar el mecanismo de morph targets antes de construir la cabeza paramétrica propia.

- **Origen:** ejemplo oficial del repositorio de Three.js (`mrdoob/three.js`), usado en la demo `webgl_morphtargets_face.html`.
- **Ubicación en el repo:** `examples/models/gltf/facecap.glb`, cargado por `examples/webgl_morphtargets_face.html`.
- **Qué contiene:** una cabeza con decenas de morph targets estilo ARKit (`browInnerUp`, `eyeLookUp_L`, `jawOpen`, etc.), exactamente el mismo mecanismo que se usará para los rasgos faciales del avatar.
- **Por qué es útil como referencia:** el código de la demo muestra el patrón completo — `GLTFLoader` → recorrer `morphTargetDictionary` → asignar valores a `morphTargetInfluences` — que es el mismo patrón que se implementará para los sliders de personalización del rostro (forma de cabeza, expresión, etc.) en el configurador real.
- **Uso recomendado:** clonar esta demo como punto de partida técnico del componente de preview facial, y una vez validado el mecanismo, reemplazar `facecap.glb` por la cabeza paramétrica propia generada en Blender.
- **Nota:** es un modelo de ejemplo/aprendizaje del repositorio público de Three.js — antes de reutilizar el archivo en producción, conviene revisar el aviso de licencia del propio repositorio; para fines de prototipo (POC) es exactamente el material para el que está pensado.

---

## 5. Skills recomendadas para agentes de IA

Si se va a usar un agente de IA (como Claude Code) para acelerar el desarrollo, conviene documentar el conocimiento específico del proyecto como *skills* propias, en vez de depender de que el agente lo infiera cada vez. Skills sugeridas a crear:

| Skill propuesta | Contenido que debería documentar |
|---|---|
| `blender-avatar-pipeline` | Convenciones de nombres de shape keys y anclajes, estructura del script headless, niveles de subdivisión por destino (web/impresión), checklist de validación de malla manifold antes de exportar STL |
| `threejs-configurator` | Patrón de carga e intercambio de piezas de catálogo vía GLB, cómo parentar la cabeza al socket del cuerpo, manejo de `morphTargetInfluences`, presupuesto de rendimiento (compresión Draco, nivel de detalle) |
| `facial-decal-generator` | Reglas de composición de capas del rostro, paleta de colores permitida, resolución/DPI de salida requerida por el proveedor de impresión UV o corte de vinilo |
| `print-fulfillment-validation` | Verificaciones antes de enviar un STL a producción: grosor mínimo de pared para FDM, orientación de pieza para minimizar soportes, validación de manifold |
| `checkout-payments` | Patrones de integración con Stripe, flujo de checkout como invitado, punto exacto donde se ofrece guardar el avatar en una cuenta |

### Herramientas de IA complementarias (no son skills del agente, pero aceleran tareas puntuales)

- **BlenderGPT** — útil para generar o depurar scripts `bpy` mediante lenguaje natural.
- **Tripo AI / Meshy / 3D AI Studio** — generación rápida de bocetos base para piezas de catálogo (peinados, prendas, accesorios) a partir de texto o imagen de referencia.
- **RetopoFlow** — limpieza de topología de mallas generadas por IA antes de integrarlas al catálogo (necesario para que sean imprimibles).
- **Mixamo / AccuRig** — si en el futuro se decide usar un esqueleto/armature real para las poses en vez de piezas prefabricadas por pose.

---

## 6. Resumen del flujo de datos end-to-end

1. El usuario configura su avatar en React + Three.js; cada elección se guarda en un objeto de configuración (JSON).
2. Al confirmar el pedido, el backend de Node encola un trabajo con ese JSON.
3. El microservicio Python dispara Blender en modo headless, que aplica shape keys, posiciona piezas de catálogo en sus anclajes, sube la subdivisión y exporta los STL finales (cabeza + piezas del cuerpo).
4. En paralelo, el servicio de composición de imagen genera el PNG del vinilo facial según las mismas elecciones del catálogo.
5. Los archivos generados se almacenan y quedan listos para la cola de impresión y ensamblaje físico.

---

## 7. Hospedaje: frontend (Vercel) y microservicio de renderizado (Blender)

### 7.1 Frontend en Vercel — capa gratuita vs. capa de pago

Next.js puede hospedarse de forma completa (no solo como sitio estático) en la capa gratuita de Vercel: SSR, API routes, ISR y edge middleware están soportados en el plan Hobby, no solo la exportación estática.

Sin embargo, hay dos consideraciones importantes antes de planear el lanzamiento sobre esta capa:

- **Límites técnicos:** ancho de banda mensual limitado, tiempo máximo de ejecución de funciones de 10 segundos en Hobby (60 segundos en Pro), y minutos de build limitados. No deberían afectar a este proyecto porque el procesamiento pesado (Blender headless) vive en un microservicio aparte, no en una función de Vercel — Vercel solo sirve el frontend, el checkout y la API liviana.
- **Restricción contractual (la que realmente importa aquí):** el plan Hobby está limitado por los términos de servicio a **uso personal y no comercial**. Vercel lo indica explícitamente en su propia página de precios: el plan Hobby es para uso personal no comercial, mientras que Pro está pensado para desarrolladores profesionales, freelancers y negocios. Como este proyecto procesa pagos reales y envíos a clientes, entra directamente en la categoría "comercial" y requeriría el plan **Pro (~$20 USD/usuario/mes)** antes de operar en producción.

**Recomendación:**
- Fase de desarrollo/prototipo → plan Hobby, sin costo.
- Antes del lanzamiento con ventas reales → presupuestar Pro desde el inicio del roadmap financiero, como un costo operativo fijo más (junto a materiales, impresoras, envíos).

### 7.2 Hospedaje del microservicio de renderizado (Python + Blender headless)

Este servicio tiene requisitos distintos a los de un backend típico: necesita poder instalar el binario de Blender (normalmente vía una imagen Docker propia), suficiente RAM/CPU para procesar geometría con subdivisión, y tolerancia a tiempos de procesamiento más largos que una función serverless típica. Por eso conviene evaluarlo como un **contenedor Docker de larga duración**, no como una función serverless de vida corta.

Opciones con capa gratuita/de pruebas sin pedir tarjeta de crédito, evaluadas para este caso:

| Plataforma | Capa gratuita | Requiere tarjeta | Notas para este proyecto |
|---|---|---|---|
| **Render** (recomendada para empezar) | 750 horas/mes de servicio web con soporte Docker | No, para el plan gratuito | El servicio "duerme" tras un período de inactividad y tarda unos segundos en despertar en la siguiente solicitud. Como el microservicio se invoca de forma asíncrona (vía la cola de trabajos), este comportamiento es aceptable — no es una función que el usuario espere en tiempo real. |
| **Koyeb** | 1 servicio web con 512 MB de RAM, siempre activo (sin dormirse) | No | La ventaja frente a Render es que no tiene "cold start"; la desventaja es que 512 MB puede quedarse corto según la complejidad del modelo — conviene probarlo primero con un caso representativo antes de comprometerse. |
| Google Cloud Run | Capa gratuita generosa, pensada para producción | Sí, pide una cuenta de facturación con tarjeta aunque no se cobre dentro del free tier | Se descarta por el requisito explícito de no usar tarjeta, aunque técnicamente es la opción más robusta si en algún momento se flexibiliza ese requisito. |
| Oracle Cloud Free Tier | Muy generosa (VMs reales con hasta 24 GB de RAM combinados, "Always Free") | Sí, pide tarjeta para verificar identidad en el registro (sin cobrar) | Misma situación que Cloud Run: la opción más potente técnicamente, pero no cumple el requisito de "sin tarjeta". Vale la pena tenerla en mente para cuando el proyecto ya esté facturando y ese requisito deje de ser un impedimento. |

**Recomendación práctica:** comenzar con **Render** para validar el pipeline completo de extremo a extremo (cola de trabajos → Blender headless → exportación de STL y vinilo), ya que no requiere tarjeta y el comportamiento de "dormir" entre solicitudes encaja bien con un servicio que se invoca de forma asíncrona. Antes de comprometerse, conviene probar con un modelo representativo (con la subdivisión final de impresión) para confirmar que el tiempo de procesamiento y el uso de memoria se mantienen dentro de los límites gratuitos del plan elegido — si el modelo real resulta más pesado de lo que soporta la capa gratuita, Koyeb (más RAM ajustada pero siempre activo) es la segunda opción a evaluar antes de pasar a una capa paga.
