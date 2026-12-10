# Portafolio de Ángel Ducon

Portafolio personal en Angular 22 con cuatro proyectos, búsqueda y filtros combinables, fichas individuales, explorador de tecnologías, formación desplegable y varios canales de contacto. AgroCampo agrupa las APIs REST del SENA, la API de red social y la gestión de usuarios. La portada muestra una estación de desarrollo con una consola animada. En la esquina inferior derecha, una mascota en pixel art repite los gestos de programación y depuración. El contenido aparece por bloques al desplazarse, y el pie de página ofrece enlaces a las secciones y canales de contacto.

## Ejecutar en local

Usa Node.js 24.15 o superior dentro de la rama 24.x. También son compatibles Node.js 22 desde 22.22.3 y Node.js 26.x.

```powershell
npm install
ng serve
```

Abre <http://localhost:4200>. Si usas el CLI incluido en el proyecto, ejecuta `npm start` o `npx ng serve`.

Para generar la compilación de producción, ejecuta `npm run build`. El resultado queda en `dist/portafolio-angel/browser`.

## Publicar en GitHub Pages

1. Abre [Settings → Pages](https://github.com/duconguaidia-spec/Portafolio_Angel/settings/pages) y selecciona **GitHub Actions** en **Build and deployment → Source**.
2. Sube tus cambios y fusiónalos a `develop`. El flujo `Publicar portafolio` compila y publica el sitio con cada cambio en esa rama. Si el entorno `github-pages` tiene una regla de ramas, autoriza `develop` en **Settings → Environments**.
3. En la pestaña **Actions**, abre la ejecución de `Publicar portafolio`. El trabajo de publicación muestra el enlace del sitio.

La compilación de GitHub Pages usa la ruta del repositorio para cargar las imágenes y los archivos de Angular. Las fichas usan rutas con `#` para que también abran al recargar o compartir el enlace. Para probar esa compilación en local, ejecuta `npm run build -- --configuration=github-pages --base-href=/Portafolio_Angel/`.

## Organización

- `src/app/pages/` contiene la página de inicio y la ficha de proyecto.
- `src/app/shared/` contiene el encabezado, el pie, los iconos y las tarjetas reutilizables.
- `src/app/app.routes.ts` define la navegación y las rutas de las fichas.
- `src/app/data/` contiene los datos estáticos de los proyectos, el perfil, las tecnologías y la formación. Edita estos archivos para actualizar el portafolio.
- `public/images/` contiene la captura original de AgroCampo, las ilustraciones de la estación de desarrollo y la maqueta de MicroCultivos, y la captura del panel MicroCultivos editada con datos simulados.

El portafolio funciona con los datos incluidos en el código y no requiere configurar un backend, una base de datos ni variables de entorno.
