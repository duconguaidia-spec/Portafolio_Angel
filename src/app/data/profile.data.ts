export const PROFILE = {
  firstNames: 'Ángel Santiago',
  lastNames: 'Ducon Guaidia',
  role: 'Desarrollador de software',
  location: 'Yopal, Casanare',
  email: 'duconguaidia@gmail.com',
  phone: '+57 323 801 9290',
  phoneNumber: '+573238019290',
  introduction: 'Desarrollo APIs, aplicaciones web y prototipos IoT desde Yopal. Me interesa resolver necesidades de los Llanos Orientales con tecnología.',
  biography: 'Estudio Análisis y Desarrollo de Software en el SENA e Ingeniería de Sistemas en Uniremington. Soy técnico laboral en Auxiliar de Sistemas Informáticos, con formación en soporte, mantenimiento y redes.',
  englishLevel: 'Básico',
} as const;

export const WHATSAPP_URL = `https://wa.me/${PROFILE.phoneNumber.slice(1)}`;

export const PORTFOLIO_SECTIONS = [
  { anchor: 'proyectos', label: 'Proyectos' },
  { anchor: 'tecnologias', label: 'Tecnologías' },
  { anchor: 'trayectoria', label: 'Trayectoria' },
] as const;

export const TECHNOLOGIES = [
  { title: 'Frontend', icon: 'code', description: 'Interfaces con Angular, formularios reactivos y visualización de datos. También desarrollo sitios con JavaScript, HTML y CSS.', items: ['Angular', 'TypeScript', 'JavaScript', 'HTML y CSS', 'Angular Material', 'Chart.js'], project: 'agrocampo', projectName: 'AgroCampo' },
  { title: 'Backend y datos', icon: 'database', description: 'APIs REST, servicios de integración y persistencia en bases de datos relacionales y documentales.', items: ['Java', 'Python', 'Go', 'NestJS', 'Django REST Framework', 'Beego', 'PostgreSQL', 'MongoDB', 'MySQL'], project: 'agrocampo', projectName: 'AgroCampo' },
  { title: 'IoT y electrónica', icon: 'chip', description: 'Prototipos con ESP32 que leen sensores, controlan actuadores y se comunican con una aplicación por MQTT.', items: ['ESP32', 'PlatformIO', 'MQTT · EMQX Cloud', 'Bots de Telegram', 'HC-SR04', 'DHT11', 'YL-69', 'HC-SR501', 'Servo y relé', 'LCD y OLED'], project: 'finca-inteligente', projectName: 'Finca Inteligente' },
  { title: 'Herramientas de trabajo', icon: 'tools', description: 'Control de versiones con Git, pruebas y documentación de APIs con Postman y Swagger, y diagramas de arquitectura y navegación.', items: ['Git', 'Swagger', 'Postman', 'VS Code', 'Figma', 'draw.io', 'Scrum'], project: 'agrocampo', projectName: 'AgroCampo' },
] as const;

export const EDUCATION = [
  {
    school: 'Uniremington',
    title: 'Ingeniería de Sistemas',
    period: 'En curso',
    summary: 'Árboles binarios de búsqueda, grafos y Dijkstra en Java para redes viales y registros de ganado en Casanare. También diseñé un modelo relacional de biblioteca en MySQL y monté circuitos mixtos en protoboard.',
  },
  {
    school: 'SENA',
    title: 'Tecnólogo en Análisis y Desarrollo de Software',
    period: 'En formación',
    summary: 'Desarrollo web, bases de datos, APIs REST y servicios MID, estructuras XML y JSON y trabajo con Scrum.',
  },
  {
    school: 'Escuela de Sistemas de Casanare · Yopal',
    title: 'Técnico Laboral en Auxiliar de Sistemas Informáticos',
    period: '2024',
    summary: '672 horas de formación con un promedio de 4,4/5. Soporte, mantenimiento de computadores, redes, videovigilancia, ofimática y Microsoft Access.',
  },
  {
    school: 'Institución Educativa Braulio González · Yopal',
    title: 'Bachiller Técnico con Especialidad en Informática',
    period: '2024',
    summary: '',
  },
] as const;
