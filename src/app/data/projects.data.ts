export const PROJECT_CATEGORIES = ['Full-stack', 'IoT', 'Backend', 'Frontend'] as const;
export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export interface Project {
  readonly id: string;
  readonly title: string;
  readonly category: ProjectCategory;
  readonly subtitle: string;
  readonly summary: string;
  readonly stack: readonly string[];
  readonly sections: readonly { title: string; body: string }[];
  readonly cover?: 'agrocampo' | 'finca';
}

export const PROJECTS: readonly Project[] = [
  {
    id: 'agrocampo',
    title: 'AgroCampo',
    category: 'Full-stack',
    subtitle: 'Plataforma agropecuaria y veterinaria',
    summary: 'Una plataforma para consultar información del sector agropecuario, encontrar veterinarias y compartir conocimiento en un foro.',
    stack: ['Angular', 'Go', 'Beego', 'Chart.js', 'OAuth', 'GitHub Pages'],
    cover: 'agrocampo',
    sections: [
      { title: 'Alcance', body: 'Definí 22 requerimientos funcionales (RF1–RF22) en siete módulos: sesión, roles y usuarios, gestión agropecuaria, veterinarias, contenido educativo, reportes y soporte.' },
      { title: 'Aplicación web', body: 'Incluye registro e inicio de sesión con formularios reactivos, roles, recuperación de contraseña, perfil con foto en Base64, foro por categorías, estadísticas con Chart.js y animaciones de rutas.' },
      { title: 'Integración de servicios', body: 'Un MID en Go y Beego reúne servicios CRUD de usuarios, noticias, veterinarias, reportes, contenido y soporte. El endpoint Home consolida información de varios servicios en un solo JSON.' },
      { title: 'Flujos de cuenta', body: 'El MID registra usuarios con hash de contraseña, envía correos de bienvenida por Gmail con OAuth y gestiona la recuperación mediante un código de seis dígitos por correo.' },
      { title: 'Documentación y despliegue', body: 'Elaboré diagramas de arquitectura, componentes, navegación e integración en Figma y draw.io. El frontend se desplegó en GitHub Pages.' },
    ],
  },
  {
    id: 'finca-inteligente',
    title: 'Finca Inteligente',
    category: 'IoT',
    subtitle: 'Monitoreo de un corral y un cultivo',
    summary: 'Un prototipo con ESP32 que supervisa la salida de animales, automatiza el riego y envía alertas a distancia.',
    stack: ['ESP32', 'Angular', 'MQTT', 'EMQX Cloud', 'Telegram'],
    cover: 'finca',
    sections: [
      { title: 'Monitoreo del corral', body: 'Un sensor ultrasónico HC-SR04 detecta cuando un animal sale del corral. El prototipo activa alertas, un LED y un buzzer, y usa un servo para abrir la puerta.' },
      { title: 'Control del cultivo', body: 'El riego se activa con un relé según la humedad del suelo medida por el YL-69. El DHT11 registra temperatura y humedad ambiental, y una pantalla OLED muestra información de la maqueta.' },
      { title: 'Panel conectado', body: 'Un dashboard en Angular se conecta mediante MQTT con TLS en EMQX Cloud. El sistema guarda un historial de eventos y envía avisos por Telegram.' },
    ],
  },
  {
    id: 'matriz-led',
    title: 'Matriz LED 8×8',
    category: 'IoT',
    subtitle: 'Animaciones con ESP32',
    summary: 'Control de una matriz de LED por filas para mostrar texto desplazable y fuegos artificiales.',
    stack: ['ESP32', 'Matriz LED', 'Multiplexado'],
    sections: [
      { title: 'Control de la matriz', body: 'Implementé multiplexado por filas, una fuente de caracteres de 5×7 píxeles, desplazamiento de texto y una animación de fuegos artificiales.' },
      { title: 'Próxima etapa', body: 'La siguiente idea es una pizarra remota para dibujar sobre la matriz desde una página web.' },
    ],
  },
  {
    id: 'api-red-social',
    title: 'API de red social',
    category: 'Backend',
    subtitle: 'API modular con NestJS y MongoDB',
    summary: 'Módulos de usuarios, roles, publicaciones, comentarios, reacciones y seguidores.',
    stack: ['NestJS', 'MongoDB', 'Mongoose', 'Swagger'],
    sections: [
      { title: 'Arquitectura', body: 'Organicé la API en módulos por funcionalidad y definí los esquemas de persistencia con Mongoose.' },
      { title: 'Documentación', body: 'Documenté los endpoints con Swagger y usé Git para gestionar los cambios del proyecto.' },
    ],
  },
  {
    id: 'apis-rest-sena',
    title: 'APIs REST para el SENA',
    category: 'Backend',
    subtitle: 'Servicios de veterinarias, noticias y eventos',
    summary: 'Servicios CRUD desarrollados en Django REST Framework y Go/Beego durante mi formación.',
    stack: ['Django REST Framework', 'Go', 'Beego', 'Swagger'],
    sections: [
      { title: 'Python y Django REST Framework', body: 'Implementé gestión veterinaria, eventos y noticias mediante serializers, ViewSets y migraciones. Documenté las APIs con Swagger a través de drf-yasg.' },
      { title: 'Go y Beego', body: 'Desarrollé servicios CRUD de noticias y veterinarias con el ORM de Beego, routers y configuración mediante variables de entorno.' },
    ],
  },
  {
    id: 'yopalvial',
    title: 'YopalVial',
    category: 'Frontend',
    subtitle: 'Educación y seguridad vial para Yopal',
    summary: 'Sitio de una sola página con cuestionarios interactivos y una sopa de letras sobre seguridad vial.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Node.js'],
    sections: [
      { title: 'Interacción', body: 'Construí una SPA en JavaScript puro con varios cuestionarios, incluido uno de reconocimiento de señales de tránsito, y una sopa de letras.' },
      { title: 'Manual', body: 'Generé un manual formal en Word con Node.js para documentar el uso del sitio.' },
    ],
  },
  {
    id: 'tecnoyopal',
    title: 'TecnoYopal',
    category: 'Frontend',
    subtitle: 'Catálogo web de tecnología',
    summary: 'Un catálogo navegable con tres filtros que se pueden combinar en una misma búsqueda.',
    stack: ['Catálogo web', 'Filtros', 'Historias de usuario'],
    sections: [
      { title: 'Exploración del catálogo', body: 'Desarrollé tres filtros combinables para acotar los productos visibles de acuerdo con los criterios elegidos.' },
      { title: 'Planeación y entrega', body: 'Documenté las funcionalidades con historias de usuario numeradas desde HU001 y preparé una guía de entrega.' },
    ],
  },
  {
    id: 'gestion-de-usuarios',
    title: 'Gestión de usuarios',
    category: 'Frontend',
    subtitle: 'CRUD de usuarios en Angular',
    summary: 'Pantalla de administración con búsqueda, validación de correo, control de duplicados y filtro por rol.',
    stack: ['Angular', 'TypeScript', 'Formularios'],
    sections: [
      { title: 'Administración', body: 'El CRUD permite registrar, consultar, editar y eliminar usuarios, con validación del formato del correo y control de registros duplicados.' },
      { title: 'Búsqueda y perfiles', body: 'Incluye búsqueda y filtrado por los roles de Administrador, Instructor y Aprendiz.' },
    ],
  },
];
