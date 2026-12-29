export const es = {
  meta: {
    description:
      'Sitio personal de KrozFu: writeups de CTF, cursos y proyectos de ciberseguridad, DevSecOps y automatización.',
    /** After the name in the title of the home page, and on its share image */
    topic: 'Ciberseguridad, DevSecOps y automatización',
  },

  skipToContent: 'Saltar al contenido',
  opensInNewTab: '(se abre en otra pestaña)',
  home: 'inicio',
  mainNavigation: 'Principal',
  footerNavigation: 'Pie de página',
  language: 'Idioma',
  openMenu: 'Abrir menú',
  closeMenu: 'Cerrar menú',

  search: {
    label: 'Buscar en el sitio',
    short: 'Buscar',
    /** Texts of Fumadocs UI, by its own keys */
    fumadocs: {
      'Search(search dialog)': 'Buscar en el sitio',
      'No results found(search dialog)': 'No hay resultados',
      'Search failed(search dialog)': 'La búsqueda falló',
      'Search failed, showing results for {query}(search dialog)':
        'La búsqueda falló; estos son los resultados de {query}',
      'Close Search(search dialog)(aria-label)': 'Cerrar búsqueda',
      'Open Search(search trigger)(aria-label)': 'Abrir búsqueda',
      'Copy Text(code block)(aria-label)': 'Copiar código',
      'Copied Text(code block)(aria-label)': 'Código copiado',
      'Copy Anchor Link(heading anchor)(aria-label)': 'Copiar enlace a esta sección',
      'Copied Anchor Link(heading anchor)(aria-label)': 'Enlace copiado',
    },
  },

  /** Languages of the entries */
  languageNames: { es: 'Español', en: 'Inglés' },
  difficulty: { label: 'Dificultad', easy: 'Fácil', medium: 'Media', hard: 'Difícil' },

  homePage: {
    hero: {
      greeting: 'Soy',
      introduction:
        ', ingeniero de software con foco en ciberseguridad, servidores e infraestructura. Aquí documento lo que hago de verdad para que tú también lo aprendas.',
      roles: 'Ingeniero de software · DevSecOps · Investigador en ciberseguridad · Creador de contenido',
      writeups: 'Leer writeups',
      courses: 'Ver cursos',
    },
    pillars: {
      label: 'Pilares',
      secure: 'Seguridad ofensiva, pentesting, CTF, análisis y defensa.',
      automate: 'Scripts, CI/CD, DevSecOps e infraestructura como código.',
      deliver: 'Infraestructura, despliegue, documentar y compartir.',
    },
    latest: {
      title: 'Lo último que publiqué',
      /** Says which language the entries are in, where it is not the one of the page */
      note: '',
    },
    explore: {
      title: 'Por dónde empezar',
      note: '',
      courses: 'Sesiones y guías de lenguajes de programación y sistemas operativos.',
      articles: 'Tutoriales de redes, infraestructura, ciberseguridad e IA.',
      writeups: 'Máquinas y retos de HackTheBox, TryHackMe y Fluid Attacks CTF.',
      post: 'publicación',
      posts: 'publicaciones',
    },
    focus: {
      title: 'En qué trabajo',
      goal: 'Mi objetivo es educar, documentar experiencias reales y aportar al crecimiento de la comunidad tech, tanto si empiezas como si ya trabajas en esto.',
      profiles: 'Mis perfiles en plataformas',
      security: {
        title: 'Ciberseguridad y pentesting',
        text: 'Investigación, hacking ético, análisis de vulnerabilidades y writeups de CTF en HackTheBox y TryHackMe.',
      },
      tools: {
        title: 'Herramientas de seguridad',
        text: 'Desarrollo herramientas propias, como VulnAnalyzer, para agilizar la evaluación de vulnerabilidades.',
      },
      servers: {
        title: 'Servidores e infraestructura',
        text: 'Administración de servidores Linux, configuración de redes, implementación de VPN e infraestructura en la nube.',
      },
      backend: {
        title: 'Desarrollo backend',
        text: 'APIs y servicios robustos con FastAPI, .NET y Spring Boot.',
      },
    },
    community: {
      title: 'Fundé SentrySec, una comunidad de ciberseguridad',
      logo: 'Logo de SentrySec: un escudo dorado con un casco romano',
      learning: 'Aprendizaje colaborativo y conocimiento compartido',
      hacking: 'Técnicas de hacking ético y pentesting',
      development: 'Buenas prácticas de desarrollo seguro',
      bridge: 'Un puente entre quienes empiezan y los profesionales',
      visit: 'Visitar SentrySec',
    },
    channels: {
      title: 'Sígueme en video',
      youtube: 'Tutoriales, CTF resueltos paso a paso y contenido de ciberseguridad para la comunidad.',
      twitch: 'Sesiones de hacking en vivo, streams de CTF y demos de seguridad en tiempo real.',
      /** Between the account and the platform: "@krozfuhack en YouTube" */
      on: 'en',
    },
  },
};

/** Every language has the same texts: a missing one fails the typecheck. */
export type Dictionary = typeof es;
