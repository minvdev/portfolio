# Despliegue en Cloudflare Pages

El portfolio se genera como sitio estático con Astro. La publicación prevista utiliza la integración de Cloudflare Pages con el repositorio de GitHub: cada push a `main` inicia una compilación y, si termina correctamente, publica el resultado.

Esta guía describe la configuración necesaria; tener el archivo en el repositorio no conecta ni despliega el proyecto automáticamente.

## Configuración inicial

1. En Cloudflare, entra en **Workers & Pages** y crea un proyecto de **Pages** conectado a Git.
2. Autoriza la integración con GitHub y selecciona el repositorio del portfolio. Es recomendable limitar su acceso a los repositorios necesarios.
3. Configura el proyecto:

   | Ajuste                  | Valor                |
   | ----------------------- | -------------------- |
   | Rama de producción      | `main`               |
   | Directorio raíz         | Raíz del repositorio |
   | Comando de compilación  | `pnpm run ci`        |
   | Directorio de salida    | `dist`               |
   | Variable `NODE_VERSION` | `24.13.1`            |
   | Variable `PNPM_VERSION` | `12.18.0`            |

   Estas versiones corresponden al entorno en el que se han comprobado los comandos. Si se actualizan, comprueba su compatibilidad con el proyecto y con Cloudflare Pages.

4. Comprueba el nombre y la URL `pages.dev` asignados antes de publicar. Cloudflare instala las dependencias a partir del repositorio antes de ejecutar el comando de compilación.
5. Inicia el primer despliegue y revisa el resultado en la URL proporcionada.

No es necesario instalar el adaptador de Cloudflare para el sitio estático actual. Si en el futuro se añade renderizado bajo demanda u otra funcionalidad de servidor, habrá que revisar la configuración.

## Comprobaciones y publicación

`pnpm run ci` ejecuta, en orden:

1. `pnpm run format:check`: comprueba el formato.
2. `pnpm run lint`: ejecuta el análisis estático.
3. `pnpm run build`: ejecuta `astro check` y genera el sitio en `dist/`.

Si un comando falla, los siguientes no se ejecutan y Pages no publica esa compilación. Antes de subir cambios, puedes ejecutar la misma comprobación en local:

```bash
pnpm run ci
```

Después de crear el commit, sube `main` a GitHub:

```bash
git push origin main
```

Pages desplegará el contenido que llegue a GitHub, no los cambios que solo existan en tu máquina. Revisa el estado y los registros del despliegue en Cloudflare; si falla, la publicación anterior permanece disponible.

El flujo elegido publica directamente desde `main`. Cualquier push que supere las comprobaciones llegará a producción; las comprobaciones automáticas no sustituyen una revisión visual o funcional.

## Verificación tras publicar

- Comprobar la página en móvil y escritorio.
- Revisar la navegación, las imágenes y los enlaces a proyectos y redes.
- Probar la copia del correo y el enlace para enviar un mensaje.
- Comprobar que el enlace de marca vuelve al inicio del sitio publicado.

Si más adelante se conecta un dominio propio, revisa la configuración de Cloudflare y las URL o metadatos que dependan del dominio.

## Referencias

- [Integración Git de Cloudflare Pages](https://developers.cloudflare.com/pages/configuration/git-integration/)
- [Configuración de compilación de Pages](https://developers.cloudflare.com/pages/configuration/build-configuration/)
- [Versiones del entorno de compilación](https://developers.cloudflare.com/pages/configuration/build-image/)
- [Límites de Cloudflare Pages](https://developers.cloudflare.com/pages/platform/limits/)
