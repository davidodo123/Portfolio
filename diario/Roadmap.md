---
tags: [roadmap]
---
# Roadmap

Regla: se trabaja **una fase cada vez** y no se pasa a la siguiente hasta que David la comprueba.

Leyenda: `[x]` hecho · `[ ]` pendiente · `[/]` empezado · `[-]` descartado

## Fase 1 · Necesario
- [x] Quitar sección Servicios (HTML, enlace del menú y CSS) → [[Decisiones#Quitar Servicios y Estilo]]
- [x] Quitar sección Estilo / paletas (HTML y CSS) → [[Decisiones#Quitar Servicios y Estilo]]
- [x] Añadir formación actual (especialización IA en IES Zaidín Vergeles, Máster IA y Big Data ILERNA) y stack Vue/TypeScript/Supabase/Vercel
- [x] Rediseñar Proyectos: apartado "Apps completas" con Eat-em y Run-In-Out encima de las webs → [[Decisiones#Proyectos en dos niveles: apps y webs]]
- [-] ~~Rediseño para empresas (v0: fuentes, portada, Sobre mí)~~ — David prefiere el diseño anterior → [[Decisiones#Web orientada a empresas]]
- [x] Paleta nueva: blanco roto + negro tinta + azul eléctrico → [[Decisiones#Paleta blanco roto y azul eléctrico]]
- [x] Sobre mí: CV y datos personales debajo de la foto (quitaba el hueco vacío)
- [x] Sobre mí: bloque "Ahora aprendiendo" (APIs en mis proyectos y automatización)
- [x] Portada: cubo de Rubik sustituido por red neuronal de fondo + terminal que se escribe sola → [[Decisiones#Portada: terminal y red neuronal]]
- [x] Ancho máximo del contenido (1280px centrado) para pantallas grandes
- [x] Webs como mazo de cartas: pulsar la tarjeta pasa a la siguiente con animación; las demás asoman por detrás. Adiós al scroll de 4 pantallas → [[Decisiones#Webs en mazo de cartas]]
- [x] Rendimiento: imágenes a WebP (9,9 MB → 0,4 MB al entrar), carga diferida, animaciones en pausa fuera de pantalla
- [ ] Cambiar las capturas de Eat-em y Run-In-Out por pantallas de dentro de la app (`eat-em.jpg`, `run-in-out.jpg`)
- [x] Revisar textos de Contacto: título "¿Hablamos?", frase para empresas y botón de email en vez de "Llamar ahora" (también en inglés)
- [x] Run-In-Out con sus colores nuevos (negro y lima, como la app): tarjeta oscura, icono y captura de entrada nueva → [[Decisiones#Run-In-Out con sus colores]]
- [x] Conectar la carpeta al repo público github.com/davidodo123/Portfolio y subir los cambios
- [x] Desplegar en Vercel → https://portfoliodsb.vercel.app
- [x] Demos de las webs en GitHub Pages: TØP, Peru, Moi y Skylander. Petside y Learnio quitadas del portfolio (necesitan PHP + BD)

## Fase 2 · Reposicionar hacia IA y datos
- [x] Título "Desarrollador · IA aplicada y datos · Granada" (portada, `<title>`, pie) → [[Decisiones#Portfolio orientado a puestos de IA]]
- [x] "Disponible para incorporación" en lugar de "Disponible para proyectos"; fuera "Primera consulta siempre sin coste"
- [x] Coherencia: Next.js y React en lugar de Vue; carnet B (no B1); terminal con 5 supermercados
- [x] Eat-em y Run-In-Out: bloque "Cómo funciona la IA" (modelo, prompt, RAG, salvaguardas, evaluación, coste por petición)
- [x] Etiquetas concretas: pgvector, RAG, Structured Outputs, OpenRouter, evaluación de LLM (Python se queda tal cual hasta que haya proyectos con pandas, scikit-learn, FastAPI o Docker)
- [x] OpenCode el primero en Desguace Suspiro
- [x] Nombre del curso: Instalación, Despliegue y Explotación de Sistemas de IA; "Ahora aprendiendo" con machine learning en lugar de APIs
- [x] Quitar curso Valeo y nota media 6,4
- [x] Webs al final como "Webs de front-end" y sin TØP (nombre de un grupo real)
- [x] Inglés: B2 confirmado por David; MiCV.pdf actualizado
- [x] Certificado de Google con su nombre: Google AI Professional Certificate (Coursera)
- [x] Desguace Suspiro: "procesos de automatización con IA" junto a OpenCode, sin cifra (decisión de David)
- [x] Eat-em y Run-In-Out con el mismo fondo claro; Run-In-Out con acento oliva → [[Decisiones#Apps con el mismo fondo claro]]
- [ ] Proyecto ML: RAG sobre CIMA (AEMPS) con repo, demo y métricas
- [x] Proyecto ML: Precios-ML (¿cambiará el precio en 3 días?) con los datos de Eat-em, repo público y ficha → [[Decisiones#Precios-ML en el portfolio]]
- [x] Versión en inglés del portfolio (`en.html`, botón ES/EN en el menú) → [[Decisiones#Versión en inglés]]
- [x] Gráfico de Precios-ML también en inglés (`precios-ml-en.png`, generado con `grafico_portfolio.py` del repo Precios-ML)
- [ ] CV en inglés actualizado (el de 2025 dice B1 y no tiene Desguace Suspiro); hasta entonces en.html enlaza el CV en español

## Fase 3 · Revisión de diciembre
- [x] LinkedIn en la portada, en Contacto (en lugar de Ubicación) y en el pie
- [x] Proyecto 04: aforo-ml (ML en producción con MLflow, FastAPI y Docker), con captura de la demo → [[Decisiones#Revisión de diciembre]]
- [x] Formación: prácticas de despliegue (Docker, Nginx, API key) y pipeline IoT en tiempo real (Flink)
- [x] Habilidades: LightGBM, MLflow, FastAPI, Docker y Nginx
- [x] Trayectoria: la cifra "G" pasa a "3 apps desplegadas"; 25+ tecnologías y 4 proyectos con IA y ML
- [x] Quitar la edad escrita a mano ("22 años")
- [x] Móvil: el email ya no saca la tarjeta de Contacto de la pantalla
- [x] Meta description, Open Graph (`og.png`, `og-en.png`), favicon y apple-touch-icon
- [x] Fuente Inter alojada en `fonts/` en lugar de Segoe UI
- [x] Quitar "☞" del subtítulo
- [x] `prefers-reduced-motion` también en el CSS (entradas, transiciones y cursor)
- [x] Borrar los PNG que la web ya no usaba (~13 MB)

## Fase 4 · Rediseño "hub" (rama `rediseno`)
Copia de la versión anterior: rama `clasica` en GitHub.
- [x] Intro con caleidoscopio hecho con capturas de mis proyectos y botón Entrar (una vez por sesión)
- [x] Portada: nombre gigante sobre un círculo que va enseñando los proyectos, anillo de texto girando y último push de GitHub en directo
- [x] Historia en 4 capítulos fijados al hacer scroll (olivo, circuito, webs, apps) → [[Decisiones#Rediseño hub]]
- [x] Aptitudes en órbita con iconos reales (Simple Icons) y filtro por grupos
- [x] Proyectos: túnel en 3D al hacer scroll e índice con imagen que sigue al ratón
- [x] Página propia para cada proyecto (`#/p/<id>`) con transición circular
- [x] Muro de webs, trayectoria horizontal, actividad de GitHub, contacto y menú a pantalla completa
- [x] Todo el contenido en `js/datos.js` (español e inglés); `en.html` se genera con `node herramientas/en.mjs`
- [x] Versión quieta con `prefers-reduced-motion` y versión plana en el móvil para la trayectoria
- [ ] David revisa la vista previa y decide si pasa a producción (merge de `rediseno` a `main`)
