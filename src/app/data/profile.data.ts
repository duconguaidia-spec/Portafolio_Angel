export const PROFILE = {
  firstNames: 'Ángel Santiago',
  lastNames: 'Ducon Guaidia',
  role: 'Desarrollador de software',
  location: 'Yopal, Casanare',
  email: 'duconguaidia@gmail.com',
  introduction: 'Desarrollo APIs, aplicaciones web y prototipos IoT desde Yopal. Me interesa resolver necesidades de los Llanos Orientales con tecnología.',
  biography: 'Estudio Análisis y Desarrollo de Software en el SENA e Ingeniería de Sistemas en Uniremington. Trabajo como analista financiero y soy técnico laboral en Auxiliar de Sistemas Informáticos.',
  languages: 'Español nativo · Inglés en desarrollo',
} as const;

export const TECHNOLOGIES = [
  { title: 'Frontend', icon: 'code', items: ['Angular', 'TypeScript', 'JavaScript', 'HTML y CSS', 'Angular Material', 'Chart.js'] },
  { title: 'Backend y datos', icon: 'database', items: ['Java', 'Python', 'Go', 'NestJS', 'Django REST Framework', 'Beego', 'PostgreSQL', 'MongoDB', 'MySQL'] },
  { title: 'IoT y electrónica', icon: 'chip', items: ['ESP32', 'PlatformIO', 'MQTT · EMQX Cloud', 'Bots de Telegram', 'HC-SR04', 'DHT11', 'YL-69', 'HC-SR501', 'Servo y relé', 'LCD y OLED', 'Matriz LED 8×8'] },
  { title: 'Herramientas de trabajo', icon: 'tools', items: ['Git', 'Swagger', 'Postman', 'VS Code', 'Figma', 'draw.io', 'Scrum'] },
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
