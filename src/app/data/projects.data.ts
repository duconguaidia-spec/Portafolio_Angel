export const PROJECT_CATEGORIES = ['Full-stack', 'IoT', 'Backend', 'Frontend'] as const;
export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export interface Project {
  readonly id: string;
  readonly title: string;
  readonly category: ProjectCategory;
  readonly relatedCategories?: readonly ProjectCategory[];
  readonly subtitle: string;
  readonly summary: string;
  readonly stack: readonly string[];
  readonly sections: readonly { title: string; body: string; anchor?: string }[];
  readonly cover?: 'agrocampo' | 'finca';
  readonly resources?: readonly {
    anchor: 'repositorios' | 'herramientas';
    title: string;
    links: readonly { title: string; description: string; url: string }[];
  }[];
  readonly components?: readonly { title: string; items: readonly string[] }[];
  readonly result?: {
    readonly title: string;
    readonly description: string;
    readonly image: string;
    readonly imageAlt: string;
    readonly readings: readonly { label: string; value: string; detail: string }[];
    readonly note: string;
  };
}

export const PROJECTS: readonly Project[] = [
  {
    id: 'agrocampo',
    title: 'AgroCampo',
    category: 'Full-stack',
    relatedCategories: ['Backend', 'Frontend'],
    subtitle: 'Plataforma agropecuaria y veterinaria',
    summary: 'Una plataforma para consultar información del sector agropecuario, encontrar veterinarias y compartir conocimiento en un foro.',
    stack: ['Angular', 'Go', 'Beego', 'Chart.js', 'OAuth', 'GitHub Pages'],
    cover: 'agrocampo',
    resources: [
      {
        anchor: 'repositorios',
        title: 'Repositorios',
        links: [
          { title: 'Frontend en Angular', description: 'Interfaz web, navegación y formularios de la plataforma.', url: 'https://github.com/duconguaidia-spec/frontend_AgroCampo' },
          { title: 'API MID', description: 'Servicio intermedio en Go y Beego que integra las APIs del sistema.', url: 'https://github.com/duconguaidia-spec/API_MID_AGROCAMPO' },
          { title: 'APIs CRUD en Beego', description: 'Servicios para crear, consultar, actualizar y eliminar registros.', url: 'https://github.com/duconguaidia-spec/AgroCampo_Apis_Crud_Beego' },
        ],
      },
    ],
    sections: [
      { title: 'Alcance', body: 'Definí 22 requerimientos funcionales (RF1–RF22) en siete módulos: sesión, roles y usuarios, gestión agropecuaria, veterinarias, contenido educativo, reportes y soporte.' },
      { title: 'Aplicación web', body: 'Incluye registro e inicio de sesión con formularios reactivos, roles, recuperación de contraseña, perfil con foto en Base64, foro por categorías, estadísticas con Chart.js y animaciones de rutas.' },
      { title: 'Integración de servicios', body: 'Un MID en Go y Beego reúne servicios CRUD de usuarios, noticias, veterinarias, reportes, contenido y soporte. El endpoint Home consolida información de varios servicios en un solo JSON.' },
      { title: 'Flujos de cuenta', body: 'El MID registra usuarios con hash de contraseña, envía correos de bienvenida por Gmail con OAuth y gestiona la recuperación mediante un código de seis dígitos por correo.' },
      {
        title: 'APIs REST del SENA',
        anchor: 'apis-rest-sena',
        body: 'Como parte de mi formación desarrollé servicios relacionados con AgroCampo. En Django REST Framework implementé APIs de gestión veterinaria, eventos y noticias con serializers, ViewSets y migraciones, documentadas con Swagger (drf-yasg). En Go y Beego desarrollé CRUD de noticias y veterinarias con ORM, routers y variables de entorno.',
      },
      {
        title: 'API de red social',
        anchor: 'api-red-social',
        body: 'Para el componente social trabajé una API con NestJS y MongoDB. Organicé los módulos de usuarios, roles, publicaciones, comentarios, reacciones y seguidores, definí los esquemas con Mongoose y documenté los endpoints con Swagger. Gestioné los cambios con Git.',
      },
      {
        title: 'Gestión de usuarios',
        anchor: 'gestion-de-usuarios',
        body: 'Desarrollé un CRUD en Angular con TypeScript y formularios para registrar, consultar, editar y eliminar usuarios. Incluí validación de correo, control de duplicados, búsqueda y filtros por rol. El ejercicio contempla perfiles de Administrador, Instructor y Aprendiz.',
      },
      { title: 'Documentación y despliegue', body: 'Elaboré diagramas de arquitectura, componentes, navegación e integración en Figma y draw.io. El frontend se desplegó en GitHub Pages.' },
    ],
  },
  {
    id: 'finca-inteligente',
    title: 'Finca Inteligente',
    category: 'IoT',
    subtitle: 'MicroCultivos · Monitoreo de un corral y un cultivo',
    summary: 'MicroCultivos es un prototipo con ESP32 que supervisa la salida de animales, automatiza el riego y envía alertas a distancia.',
    stack: ['ESP32', 'Angular', 'MQTT', 'EMQX Cloud', 'Telegram'],
    cover: 'finca',
    resources: [
      {
        anchor: 'repositorios',
        title: 'Repositorio',
        links: [
          { title: 'MicroCultivos · Registro de actividad', description: 'Código del panel web donde se consultan las lecturas y el historial de la maqueta.', url: 'https://github.com/duconguaidia-spec/MicroCultivos' },
        ],
      },
      {
        anchor: 'herramientas',
        title: 'Herramientas de desarrollo',
        links: [
          { title: 'MQTTX', description: 'Cliente para probar la publicación y recepción de mensajes MQTT.', url: 'https://mqttx.app/' },
          { title: 'EMQX Cloud', description: 'Cuenta y acceso a la consola del broker MQTT que conecta el ESP32 con el panel.', url: 'https://accounts.emqx.com/' },
          { title: 'PlatformIO', description: 'Entorno para programar el firmware del ESP32 y probar sus periféricos.', url: 'https://platformio.org/' },
        ],
      },
    ],
    sections: [
      { title: 'Monitoreo del corral', body: 'Un sensor ultrasónico HC-SR04 detecta cuando un animal sale del corral. El prototipo activa alertas, un LED y un buzzer, y usa un servo para abrir la puerta.' },
      { title: 'Control del cultivo', body: 'El riego se activa con un relé según la humedad del suelo medida por el YL-69. El DHT11 registra temperatura y humedad ambiental, y una pantalla OLED muestra información de la maqueta.' },
      { title: 'Panel conectado', body: 'Un dashboard en Angular se conecta mediante MQTT con TLS en EMQX Cloud. El sistema guarda un historial de eventos y envía avisos por Telegram.' },
    ],
    components: [
      {
        title: 'Montaje y conexiones',
        items: ['1 protoboard mediana', '2 protoboards pequeñas', 'Cables hembra–macho', 'Cables hembra–hembra', 'Resistencias'],
      },
      {
        title: 'Sensores',
        items: ['HC-SR04 (ultrasonido)', 'HC-SR501 (movimiento infrarrojo)', 'DHT11 (temperatura y humedad del aire)', 'YL-69 (humedad del suelo)', 'Sensor táctil', 'MH Sensor Series Flying Fish', 'MH Sensor Series'],
      },
      {
        title: 'Control y actuadores',
        items: ['ESP32', 'Servomotor', 'Módulo de joystick', 'Módulo de relé de 5 V'],
      },
      {
        title: 'Pantallas e indicadores',
        items: ['LEDs', 'Pantalla LCD', 'Pantalla OLED de 0,96 pulgadas', 'Display de 4 dígitos y 4 segmentos', 'Matriz LED de 8 × 8'],
      },
    ],
    result: {
      title: 'Demostración del panel MicroCultivos',
      description: 'Ejemplo de cómo se vería el panel de Angular al recibir las lecturas del ESP32 por MQTT. Los valores y estados de esta captura son simulados.',
      image: 'images/microcultivos-panel-demo.webp',
      imageAlt: 'Captura de demostración del panel MicroCultivos con los medidores de clima, suelo y seguridad, además de los controles de la maqueta.',
      readings: [
        { label: 'Temperatura', value: '27,4 °C', detail: 'Lectura del DHT11' },
        { label: 'Humedad del aire', value: '66 %', detail: 'Lectura del DHT11' },
        { label: 'Humedad del suelo', value: '54 %', detail: 'Humedad óptima · YL-69' },
        { label: 'Distancia', value: '120 cm', detail: 'Sin presencia ni movimiento detectados' },
      ],
      note: 'En este ejemplo el riego automático está activado y la bomba permanece apagada. La alarma está armada, la luz está apagada y el espantapájaros está en reposo. El panel también permite consultar el historial de lecturas y exportarlo a CSV.',
    },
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
];
