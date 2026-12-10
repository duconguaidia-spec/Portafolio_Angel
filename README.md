# Portafolio de Ángel Ducon

Portafolio personal de desarrollo web, APIs e IoT, creado con componentes standalone de Angular 22. La información del perfil y de los proyectos se guarda como datos estáticos en el código.

## Funciones

- **Proyectos.** Cuadrícula adaptable con fichas de AgroCampo, Finca Inteligente, YopalVial y TecnoYopal. La búsqueda admite nombres, tecnologías y componentes electrónicos, y se puede combinar con el filtro por categoría.
- **AgroCampo.** Incluye una simulación interactiva de la comunicación entre el frontend, el MID y los servicios REST. Agrupa las APIs REST del SENA, la API de red social y la gestión de usuarios, con enlaces a los repositorios del frontend, el MID y las APIs CRUD.
- **Finca Inteligente.** Incluye el repositorio del registro de actividad de MicroCultivos, las herramientas MQTTX, EMQX Cloud y PlatformIO, y el inventario de la maqueta con ESP32. La demostración del panel web utiliza lecturas y estados simulados.
- **Tecnologías y trayectoria.** Explorador de tecnologías por área, enlaces a proyectos relacionados y formación académica desplegable.
- **Animaciones.** La portada tiene una consola animada y un fondo de números binarios. El contenido aparece por bloques al desplazarse y los botones responden al pulsarlos. La mascota pixel art repite cinco acciones en la esquina inferior derecha. Programa, detecta un error con un triángulo de advertencia, piensa con un bombillo, corrige y prueba. Las animaciones respetan la preferencia de movimiento reducido.
- **Contacto.** Los accesos de la portada y el menú llevan al pie de página, donde se puede copiar el correo, llamar por teléfono, abrir WhatsApp y volver al inicio.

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

La compilación de GitHub Pages usa la ruta del repositorio para cargar las imágenes y los archivos de Angular. Las fichas usan rutas con `#` para que también abran al recargar o compartir el enlace. Para generar esa versión en local, ejecuta `npm run build -- --configuration=github-pages --base-href=/Portafolio_Angel/`.

## Organización

Cada componente visual tiene su lógica en `.ts`, su plantilla en `.html` y sus estilos en `.css`. Angular conecta estos archivos mediante `templateUrl` y `styleUrl`. Las plantillas usan enlaces y directivas de Angular para mostrar los datos y llamar a los métodos de TypeScript.

- `src/app/app.ts`, `app.html` y `app.css` forman el componente raíz. `src/app/app.routes.ts` define las rutas de la portada y las fichas.
- `src/app/pages/` contiene Inicio, con su lluvia binaria, y la ficha de proyecto, con el simulador del flujo de AgroCampo.
- `src/app/shared/` contiene el encabezado, el pie de página, los iconos, las tarjetas, las portadas y la mascota. La directiva de aparición al desplazarse vive en `shared/motion/reveal.ts`.
- `src/app/data/projects.data.ts` reúne las fichas, repositorios y componentes de la maqueta. `src/app/data/profile.data.ts` reúne el perfil, los datos de contacto, las tecnologías y la formación.
- `src/styles.css` contiene el tema, la tipografía y los estilos comunes.
- `public/images/` contiene las imágenes de portada, las capturas de AgroCampo y MicroCultivos, la foto del perfil y los fotogramas de la mascota.
