# Portafolio de Ángel Ducon

Portafolio personal en Angular 22 con ocho proyectos, filtro por categoría, fichas individuales, tecnologías, formación y contacto.

## Ejecutar en local

Usa Node.js 24.15 o superior dentro de la rama 24.x. También son compatibles Node.js 22 desde 22.22.3 y Node.js 26.x.

```powershell
npm install
ng serve
```

Abre <http://localhost:4200>. Si usas el CLI incluido en el proyecto, ejecuta `npm start` o `npx ng serve`.

Para generar la compilación de producción, ejecuta `npm run build`. El resultado queda en `dist/portafolio-angel/browser`.

## Organización

- `src/app/pages/` contiene la página de inicio y la ficha de proyecto.
- `src/app/shared/` contiene el encabezado, el pie, los iconos y las tarjetas reutilizables.
- `src/app/app.routes.ts` define la navegación y las rutas de las fichas.
- `src/app/data/` contiene los datos estáticos de los proyectos, el perfil, las tecnologías y la formación. Edita estos archivos para actualizar el portafolio.
- `public/images/` contiene los recursos visuales locales. La portada de los Llanos es una imagen ilustrativa generada. La imagen de campo de la tarjeta AgroCampo proviene del frontend de AgroCampo.

El portafolio funciona con los datos incluidos en el código y no requiere configurar un backend, una base de datos ni variables de entorno.
