---
tags: [decisiones]
---
# Decisiones

## Quitar Servicios y Estilo
*2026-10-20* — David pide eliminar las secciones Servicios (tipos de web y precios) y Estilo (paletas favoritas). Se borran el HTML, el enlace "Servicios" del menú y todo su CSS (incluidas media queries). Copia previa de `index.html` y `styles.css` no versionada (la carpeta no es repo git).

## Proyectos en dos niveles: apps y webs
*2026-10-20* — Eat-em y Run-In-Out son mucho más grandes que las webs, así que van arriba como fichas grandes (descripción, funciones, cifras, stack, enlace a la app y al código, móvil con captura). Las webs siguen debajo con el carrusel de siempre, ahora con el título "Webs para negocios". Alternativa descartada: meterlas como dos diapositivas más del carrusel (quedaban al mismo nivel que las webs y sin sitio para explicar nada).

## Web orientada a empresas
*2026-10-20* — La web se dirige a empresas que contratan, no a clientes. Se quitan los mensajes de captar clientes, la insignia pasa a "Abierto a ofertas · Granada", el rol a "Desarrollador full-stack · IA" y el CV gana protagonismo. Fuentes nuevas: Archivo (titulares), Instrument Sans (texto), JetBrains Mono (etiquetas). Se conserva la paleta, el cubo, el reloj y la estructura. Alternativa descartada: mantener el enfoque de webs para negocios.

*2026-10-20 (después)* — Probado el v0 y **revertido**: a David le gustaba más como estaba. Se vuelve al diseño con la sección de Apps. El público sigue siendo empresas, pero sin tocar el diseño por ahora.

## Paleta blanco roto y azul eléctrico
*2026-10-20* — David pide blanco roto y azul eléctrico. Elegida entre 4 combinaciones: fondo blanco roto `#f3f0e8`, titulares negro tinta `#0e0e12`, acento azul eléctrico `#2b3bff`. Descartadas: con amarillo ácido, versión oscura azul noche y con el naranja de antes. El cubo sigue con marco oscuro y pegatinas azul/blanco. Eat-em y Run-In-Out mantienen su color propio dentro de su ficha (oscurecido para que se lea sobre claro).

## Despliegue en Vercel
*2026-10-20* — El portfolio se publicará en Vercel en lugar de Hostinger, como Eat-em y Run-In-Out.

## Webs en GitHub Pages y fuera Hostinger
*2026-10-20* — Las demos estáticas (TØP, Peru, Moi, Skylander) pasan a GitHub Pages. Petside y Learnio se quitan del portfolio porque necesitan PHP y base de datos. David también quita el título "¿Tu negocio necesita una web?" de Contacto (la web ya no se dirige a clientes). Pendiente: TalentHub depende del WordPress de Hostinger (`cms.damen.sbs`).

## Portada: terminal y red neuronal
*2026-10-20* — Se quita el cubo de Rubik. Probadas 3 opciones en vivo (terminal, apps flotando, red neuronal); a David le gustan la terminal y la red, así que se combinan: red de puntos animada de fondo (reacciona al ratón) y encima una terminal que teclea comandos de sus proyectos. Descartada: móviles flotando (las capturas actuales son de la pantalla de entrada). Oculta en tablet/móvil, quieta con "reducir movimiento".

## Webs en mazo de cartas
*2026-10-20* — Idea de David: las webs como tarjetas apiladas. La de delante se pasa al pulsarla (no el botón "Ver proyecto"), sale girando y va al fondo; las otras asoman por arriba. También flechas ← → (botones y teclado). Sustituye al scroll fijo de 4 pantallas. En móvil el texto va debajo de la imagen: arregla de paso que el nombre se pisara con la captura.

## Optimización de rendimiento
*2026-10-20* — La web cargaba ~9,9 MB al entrar (capturas PNG de hasta 5,6 MB). Se pasan a WebP a 1600px (las de las webs) y 600px (las de las apps): ~0,4 MB al entrar y ~0,8 MB tras recorrer toda la página. Además: imágenes con `loading="lazy"` y tamaño fijo, iconos de Font Awesome sin bloquear el pintado, red neuronal y terminal en pausa cuando la portada no se ve, scroll y ratón limitados a un cálculo por frame, y el mazo oscurece con una capa en vez de `filter`. Los PNG originales siguen en la carpeta pero la web ya no los usa.

## Run-In-Out con sus colores
*2026-10-26* — La app cambió a negro y lima (estilo Volt). Su ficha del portfolio deja el naranja y pasa a fondo negro con acento lima (clase `app-volt`, solo redefine variables dentro de la tarjeta). Alternativa: solo cambiar el acento a lima sobre el fondo claro — descartada porque el lima no se lee sobre blanco roto.

## Portfolio orientado a puestos de IA
*2026-11-03* — David trae una revisión del portfolio para buscar contrato en puestos de IA y datos. Se cambia el título a "Desarrollador · IA aplicada y datos · Granada", se quitan los mensajes de freelance, se explica la IA de Eat-em y Run-In-Out con datos sacados de su código (modelos de OpenRouter, Structured Outputs, RAG, prefiltro y topes en código, evaluación, 0 € por petición), se quitan Valeo y la media 6,4 y las webs pasan a "Webs de front-end" sin TØP. Alternativa descartada para las webs: dejar solo un enlace a GitHub (el mazo ya está al final y funciona). No se añaden a la web el RAG de CIMA ni el forecasting hasta que existan: no hay código de ninguno. Tampoco se desglosa Python en pandas, scikit-learn, FastAPI o Docker porque ninguno aparece aún en los proyectos.

## Apps con el mismo fondo claro
*2026-11-03* — A David no le gusta que Eat-em vaya en claro y Run-In-Out en negro. Elegido: las dos con el fondo claro de la web; Run-In-Out lleva de acento un verde oliva oscuro (`#5a6e00`), porque el lima no se lee sobre claro, y el lima queda en el icono y la captura. Se quita la clase `app-volt`. Descartadas: las dos en negro, y las dos con el azul de la web como acento. Sustituye a [[Decisiones#Run-In-Out con sus colores]].

## Precios-ML en el portfolio
*2026-11-03* — Primer proyecto de machine learning, en su propio repo (`Precios-ML`). Con solo 19 días de histórico no tiene sentido predecir el precio a 7 días, así que se clasifica si cambiará en 3 días (ROC-AUC 0,65 frente a 0,53 de una regla simple). Va como tercera ficha tras las apps, con un gráfico de lift propio en vez de móvil; la sección pasa a llamarse "Proyectos con IA". Se añaden pandas y scikit-learn a las habilidades porque ahora sí se usan.

## Versión en inglés
*2026-11-03* — Página aparte `en.html` en la raíz (mismos estilos, imágenes y script), con botón EN/ES en el menú y `hreflang` en las dos. `script.js` mira el `lang` de la página para la hora y la terminal. Se generó con una lista de reemplazos que falla si algún texto no coincide; al cambiar textos en `index.html` hay que cambiarlos también en `en.html`. Alternativa descartada: traducir con JavaScript en una sola página (peor para buscadores y para quien no tiene JS). El CV en inglés de 2025 está desfasado (B1, sin Desguace Suspiro), así que de momento se enlaza el CV en español con la etiqueta "CV (Spanish)".

## Revisión de diciembre
*2026-12-14* — Revisión del portfolio con David. Entra aforo-ml como Proyecto 04 (ficha con la captura de la demo en lugar de móvil, a la izquierda para alternar con Precios-ML): es el primer proyecto con FastAPI, Docker y MLflow, así que ya se pueden poner esas etiquetas (ver [[Decisiones#Portfolio orientado a puestos de IA]]). Las prácticas de despliegue (Docker, Nginx) y el pipeline de Flink van en Formación y no como proyectos, porque son trabajos de clase sobre material del curso. La cinta IoT con ESP32 no entra todavía: el sketch no se ha probado en la placa. LinkedIn sustituye a la tarjeta de Ubicación (Granada ya aparece en el texto de Contacto). La fuente pasa a Inter servida desde el propio sitio, sin Google Fonts. Los PNG originales que se conservaban tras pasar a WebP se borran; siguen en el historial de git. Pendiente fuera de esta revisión: capturas de dentro de Eat-em y Run-In-Out, CV en inglés y RAG sobre CIMA.

## Rediseño hub
*2026-12-14* — David quiere un cambio brusco: menos página y más centro dinámico con animaciones, tomando como referencia pinkfloyd.com. Se coge la idea (fondo negro, letra condensada, intro con caleidoscopio y botón Entrar, órbita de objetos, archivo en profundidad, muro de imágenes) pero sin copiar código, textos ni imágenes: el caleidoscopio usa capturas de sus proyectos y los objetos en órbita son las herramientas que usa. Stack sin build: HTML, CSS y JS con GSAP 3.13 (ScrollTrigger y SplitText, ahora gratis), Lenis y fuentes Anton, Inter y JetBrains Mono alojadas en el sitio. El contenido pasa a `js/datos.js` para que añadir un proyecto sea copiar un bloque. Las páginas de proyecto van con rutas `#/p/<id>` en la misma página (Vercel estático, sin reescrituras). Se trabaja en la rama `rediseno` para que la web publicada no cambie hasta que David lo apruebe; la versión anterior queda en la rama `clasica`.
