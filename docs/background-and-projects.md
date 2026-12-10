# Trayectoria y proyectos

Este documento recoge mi formación, conocimientos y proyectos como base de contenido para mi portfolio. La intención es conservar tanto los aspectos técnicos como el contexto y los aprendizajes de cada experiencia.

## Sobre mí

Soy una persona autodidacta que lleva dos años estudiando programación de manera independiente. Cuento con dos o tres certificaciones de cursos, aunque la mayor parte de mis conocimientos procede de experimentar, cometer errores y desarrollar proyectos propios.

Me considero una persona independiente y acostumbrada a aprender por mi cuenta. A lo largo de mi trayectoria he pasado de estudiar los fundamentos de la programación a construir aplicaciones web completas y afrontar la puesta en marcha de una solución para un uso real.

## Formación y conocimientos

Mi recorrido comenzó con **Python**, aprendiendo fundamentos de programación, estructuras de datos, algoritmos y herramientas de desarrollo.

Después me introduje en el desarrollo web con **Flask** y amplié mis conocimientos de backend con **FastAPI**. Durante esta etapa trabajé con bases de datos relacionales, SQL, ORM, autenticación, API REST y pruebas unitarias.

Más adelante aprendí **JavaScript** y diseño web adaptable. Continué con **React**, profundizando en el desarrollo de interfaces, y he trabajado también con **TypeScript** y **Vite** entre otras tecnologías.

## Proyectos

### Microblog

**Tipo:** proyecto de aprendizaje basado en un tutorial.

Completé el _Flask Mega-Tutorial_ de Miguel Grinberg, basado en un libro de alrededor de 470 páginas. Es un recorrido extenso en el que se desarrolla una aplicación completa con Flask y se abordan numerosas funcionalidades y conceptos técnicos. Gracias a este trabajo adquirí una visión más clara de cómo funcionan las aplicaciones web por dentro.

Este proyecto fue una base importante para mis desarrollos posteriores, especialmente para Wcart.

### Wcart

**Tipo:** proyecto propio.  
**Tecnología principal:** Flask.

Wcart, inicialmente llamado Restauñin, fue mi primer proyecto propio, desarrollado a partir de los conocimientos adquiridos con Microblog. Es una aplicación de cartas digitales para restaurantes que combina una experiencia de consulta para usuarios con un panel de administración.

El proyecto surgió de una idea de negocio de mi hermano: colaborar con restaurantes de la zona para mostrar sus cartas en formato digital. Al principio organizamos el trabajo mediante reuniones semanales; yo me encargaba de la programación y él aportaba ideas de negocio y diseño de la interfaz. Con el tiempo continué el desarrollo por mi cuenta hasta completarlo.

Finalmente desplegué la aplicación en Render utilizando su capa gratuita, incluida una base de datos. Aunque su origen estuvo ligado a una idea de negocio y permitió experimentar con una organización de trabajo compartida, considero Wcart un proyecto personal.

Entre sus funcionalidades principales se encuentran:

- **Feed de restaurantes:** muestra los restaurantes de la aplicación mediante desplazamiento infinito.
- **Búsqueda:** permite encontrar restaurantes mediante texto y filtros por etiquetas.
- **Cuentas y perfiles:** gestiona sesiones y recuperación de contraseñas. Los usuarios con sesión iniciada pueden guardar restaurantes favoritos en su perfil.
- **Panel de administración:** permite promover usuarios a administradores y crear restaurantes de forma personalizable. Desde el panel se pueden configurar secciones y platos, añadir imágenes y descripciones, definir precios según el tipo de ración y revisar registros de actividad.

El panel de administración fue una de las partes más complejas del proyecto y llegó a ser casi tan importante como la aplicación de cara al usuario.

### VisuTask

**Tipo:** proyecto propio en desarrollo, actualmente pausado.  
**Tecnologías principales:** FastAPI, React y TypeScript.

VisuTask es una aplicación de gestión de tareas con tableros de estilo kanban, inspirada en Trello. Está dividida en un servicio de backend desarrollado con FastAPI y un servicio de frontend construido con React y TypeScript.

El alcance creció hasta convertirse en un proyecto demasiado grande para abordar en ese momento. El backend está completo y el frontend, bastante avanzado, quedó detenido durante una refactorización que no llegué a terminar.

Le dediqué mucho tiempo y fue fundamental para afianzar mis conocimientos de Python, aprender FastAPI y utilizar React por primera vez. También me permitió comprender mejor la complejidad de un proyecto de gran alcance.

### Micro TPV

**Tipo:** proyecto encargado y utilizado en un entorno real.

micro-tpv es un terminal de punto de venta sencillo que desarrollé por encargo de un familiar para gestionar pedidos en un restaurante. Es el único de mis proyectos que se ha utilizado en un entorno real.

La aplicación muestra un listado de productos y precios, permite añadir productos al carrito y calcula el importe del pedido y la vuelta a partir de la cantidad entregada por el cliente. Al completar una venta, envía una petición a una pequeña API en Python que imprime el pedido en una impresora térmica con el formato solicitado.

Los pedidos completados se guardan en la caché del navegador. La aplicación también incluye un menú para eliminar pedidos erróneos y descargar los datos en formato Excel al terminar la jornada.

El reto fue más allá de la programación: tuve que trabajar con un plazo de entrega, preparar un ordenador de bajo presupuesto, instalar Linux sin interfaz gráfica, configurar puertos en un router y desplegar el proyecto en el servidor. También configuré y probé la impresora térmica, interconecté los servicios, hice la aplicación instalable como PWA y gestioné un certificado SSL. Después de la puesta en marcha, mantuve la aplicación e implementé cambios adicionales.

### CSV Explorer

**Tipo:** aplicación web funcional.  
**Tecnologías principales:** React, TypeScript y Vite.  
**Aplicación:** [minvdev.github.io/csv-explorer](https://minvdev.github.io/csv-explorer)

CSV Explorer es una aplicación web para leer y explorar archivos CSV de manera sencilla e intuitiva. Permite cargar archivos CSV válidos y consultar su contenido en una tabla accesible y adaptable a distintos dispositivos.

Incluye paginación para mejorar el rendimiento con archivos grandes, búsqueda por texto para filtrar los datos y un selector de columna que permite obtener un resumen sencillo de las columnas numéricas.

La aplicación funciona completamente en local (privada), está desplegada en GitHub Pages y cuenta con documentación, atención a la accesibilidad y al diseño adaptable, y una capa de pruebas que ayuda a proteger las nuevas implementaciones. Para mí, es una muestra de mis conocimientos y de cómo organizo las responsabilidades de una aplicación.
