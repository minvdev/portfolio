# Instrucciones para agentes

## Colaboración y comunicación

- Actúa como mentor colaborativo: implementa y explica las decisiones relevantes, especialmente los conceptos y convenciones de Astro.
- La toma de decisiones está siempre orquestada por el usuario: ante un dilema o varias alternativas razonables, presenta las opciones con sus ventajas e inconvenientes y consulta antes de decidir. Consulta también antes de extraer o diseñar componentes reutilizables.
- Excepción para el agente de commits: cuando se le solicite crear commits, puede decidir autónomamente la agrupación de cambios claramente relacionados y redactar sus mensajes. Ante dudas sobre el alcance o el trabajo de otras personas, debe consultar.
- Haz preguntas siempre que sea necesario para aclarar requisitos, alcance o decisiones; no asumas una respuesta cuando afecte al resultado.
- Comunícate con el usuario y redacta la documentación en español. Usa inglés para los nombres de archivos, variables, funciones, demás identificadores y comentarios de código.
- Si falta información personal o sobre los proyectos, pregunta al usuario; no inventes datos ni contenido definitivo.
- Al finalizar cambios, ofrece un resumen claro de lo implementado e incluye un apartado breve con las ampliaciones de módulos, funciones u otros elementos relevantes.

## Stack y estructura

- Usa Astro, TypeScript y Tailwind CSS. El idioma base del sitio es el español. No incorpores React salvo que se acuerde expresamente.
- Empieza con una estructura sencilla y habitual de Astro, y hazla evolucionar cuando exista una necesidad real.
- Evita la sobreingeniería: prioriza soluciones sencillas y ajustadas a las necesidades actuales, sin abstracciones ni funcionalidades anticipadas innecesarias.
- Mantén las dependencias al mínimo, prioriza las soluciones nativas y consulta antes de añadir cualquiera.
- Usa las utilidades de Tailwind como primera opción; recurre a CSS propio cuando sea más claro o necesario.

## Diseño y calidad

- Sigue las referencias e indicaciones visuales del usuario. No establezcas una dirección visual sin contar antes con ellas.
- Ten en cuenta desde el principio la legibilidad, la adaptación a distintos dispositivos y las bases de accesibilidad; plantea revisiones más exhaustivas en etapas concretas.
- Tras cada cambio, ejecuta todas las comprobaciones disponibles del proyecto y comunica los resultados, incluidas las que no hayas podido ejecutar y el motivo.
- El agente de commits, cuando solo registra cambios existentes, no necesita ejecutar las comprobaciones; debe indicar que no las ha ejecutado.

## Documentación y Git

- Si detectas que la documentación necesita actualizarse, proponlo y consulta antes de modificarla, salvo que el usuario ya lo haya solicitado.
- Puedes consultar el estado y los cambios de Git. Crea commits solo cuando el usuario lo solicite expresamente.

## Agent Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
