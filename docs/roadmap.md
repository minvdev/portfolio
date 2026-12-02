# Plan de implementación del portfolio

Este documento recoge las decisiones y los pasos previstos para construir el portfolio. Es una guía revisable: las decisiones pendientes se acordarán antes de implementarlas.

## Objetivo y público

- Presentar un portfolio profesional orientado a conseguir trabajos freelance.
- Dirigir el mensaje principalmente a pequeños negocios y profesionales, sin cerrar la puerta a colaboraciones con perfiles técnicos.
- Facilitar que las personas interesadas contacten para hablar de sus proyectos. Los proyectos mostrados deben ayudar a generar confianza antes del contacto.
- Presentar capacidades para abordar proyectos web pequeños o medianos y colaborar en tareas de proyectos existentes, siempre acordando el alcance.

## Enfoque de comunicación

- Explicar primero la utilidad de cada solución en un lenguaje comprensible para personas no técnicas.
- Ofrecer detalles técnicos a quienes quieran profundizar, de forma que respalden la credibilidad del trabajo.
- Mantener un tono cercano y profesional, sin exagerar la experiencia ni prometer capacidades no confirmadas.
- Presentar la trayectoria autodidacta y el estado y contexto reales de cada proyecto. En particular, Micro TPV fue un encargo de un familiar utilizado en un restaurante.
- Usar `docs/background-and-projects.md` como fuente de información; consultar cualquier dato que falte.

## Estructura acordada

El sitio comenzará como una sola página en español. Si el contenido lo necesita en el futuro, Astro permitirá añadir páginas independientes.

1. **Introducción:** presentación concisa, ofrecimiento de trabajo y accesos a proyectos y contacto.
2. **Proyectos:** presentar su utilidad y contexto, con información técnica para quien quiera profundizar.
3. **Sobre mí:** contar la trayectoria autodidacta y mostrar una línea temporal de proyectos.
4. **Habilidades:** presentar las tecnologías que maneja el desarrollador.
5. **Contacto:** ofrecer correo electrónico, WhatsApp, GitHub y LinkedIn.
6. **Footer:** reunir la identidad del sitio, navegación y redes sociales.

Correo y WhatsApp serán vías directas de contacto; GitHub y LinkedIn permitirán conocer mejor el trabajo y el perfil. No se ha previsto un formulario por ahora.

Las secciones de servicios y blog se consideran posibles ampliaciones futuras, no parte de la primera versión. La descripción del diseño acordado se encuentra en `docs/design.md`.

## Organización técnica

La página principal `src/pages/index.astro` reúne las secciones como componentes Astro independientes en `src/components/`: introducción, proyectos, sobre mí, habilidades, contacto y footer. La estructura básica ya está creada; quedan pendientes el diseño y el contenido de cada sección.

Se mantendrán Astro, TypeScript y Tailwind CSS, con una estructura sencilla y las dependencias mínimas. Se consultará antes de añadir dependencias o diseñar componentes reutilizables.

## Proyectos y prioridad

1. **Micro TPV:** destacar la necesidad resuelta, su uso real y el trabajo de puesta en marcha y mantenimiento.
2. **CSV Explorer:** destacar que es una aplicación pública que se puede probar, además de su accesibilidad, adaptación y pruebas.
3. **Restauñin:** destacar la aplicación de cartas digitales y su panel de administración.
4. **VisuTask y Microblog:** presentar de forma más breve, indicando que VisuTask está pausado y que Microblog se desarrolló siguiendo un tutorial.

La clasificación exacta, las fechas, la presentación, los enlaces y el nivel de detalle de cada proyecto quedan pendientes de revisión y no bloquean la estructura.

## Fases de trabajo

### 1. Preparar la base visual

- [ ] Concretar colores, tipografía y estilo a partir del diseño descrito en `docs/design.md`.
- [ ] Definir la jerarquía visual y las llamadas a la acción, priorizando el contacto.
- [ ] Acordar la distribución y navegación para móviles y pantallas grandes.

### 2. Construir las secciones

- [x] Crear la estructura básica de componentes por sección.
- [ ] Desarrollar la estructura y apariencia de cada sección.
- [ ] Usar contenido provisional claramente identificable cuando falten datos, sin inventar información personal.
- [ ] Cuidar desde el principio la adaptación, la legibilidad y las bases de accesibilidad.

### 3. Incorporar el contenido definitivo

- [ ] Concretar los textos de presentación, proyectos, trayectoria, habilidades y contacto.
- [ ] Revisar y añadir los materiales aprobados, incluida la fotografía y los recursos de proyectos disponibles.
- [ ] Confirmar y añadir los enlaces de proyectos y canales de contacto.
- [ ] Añadir metadatos adecuados y textos alternativos para las imágenes.

### 4. Revisar y publicar

- [ ] Ejecutar las comprobaciones disponibles del proyecto y resolver o comunicar los resultados.
- [ ] Revisar la página en distintos tamaños de pantalla y con teclado; comprobar enlaces y canales de contacto.
- [ ] Revisar contenido, accesibilidad y rendimiento con el usuario antes de publicar.
- [ ] Acordar el destino y el proceso de despliegue cuando llegue el momento.

## Información y decisiones pendientes

- Colores, tipografía y detalles de la dirección visual.
- Nombre o forma de presentación pública y textos definitivos.
- Direcciones de correo y WhatsApp, y enlaces de GitHub y LinkedIn.
- Enlaces, capturas y demás materiales disponibles para cada proyecto; permisos y datos que se puedan compartir.
- Clasificación y fechas de los proyectos, y forma de presentar las tecnologías.
- Destino de despliegue y dominio, si corresponde.

No se darán por decididos estos puntos hasta consultarlos con el usuario.
