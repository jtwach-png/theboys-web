// Textos propuestos para perfiles externos. Se muestran solo en la página /revision (versión de prueba).
export type Perfil = { plataforma: string; nota: string; campos: { nombre: string; texto: string }[] };

const descripcionLarga = `The Boys es una agencia de publicidad creativa digital con sede en Santiago de Chile y alcance en Latinoamérica. Somos una compañía creativa que entiende antes de crear: unimos estrategia de negocio, creatividad valiente y neurociencia aplicada.

Tenemos un laboratorio propio de neurociencia, Brave Lab, con eye tracking, facial coding y tests de asociación implícita, que nos permite medir campañas, marcas y experiencias antes de lanzarlas.

Servicios: creatividad publicitaria, estrategia de negocio, branding y diseño, planificación de medios y analítica, experiencia de cliente, desarrollo web y digital, employer branding y comunicación interna, y pretest de campañas con neurociencia.

Hemos trabajado con marcas como CMPC, Correos Chile, Candelaria (Lundin Mining), Paris (Cencosud), Adidas, McDonald's, Banco Falabella, Visa, BMW, Movistar y Sanofi.`;

export const perfiles: Perfil[] = [
  {
    plataforma: 'LinkedIn (página de empresa)',
    nota: 'Para la sección "Acerca de". Revisar que la lista de clientes coincida con la del sitio.',
    campos: [
      { nombre: 'Eslogan (120 caracteres)', texto: 'Agencia de publicidad creativa en Santiago con neurociencia aplicada. Think brave!' },
      { nombre: 'Descripción', texto: descripcionLarga },
      { nombre: 'Sitio web', texto: 'https://theboys.cl' },
    ],
  },
  {
    plataforma: 'Google Business',
    nota: 'Solo si la oficina recibe clientes, o como empresa de área de servicio sin dirección visible. Categoría principal sugerida: Agencia de publicidad.',
    campos: [
      { nombre: 'Categorías', texto: 'Agencia de publicidad (principal) · Agencia de marketing · Diseñador de sitios web · Servicio de branding' },
      {
        nombre: 'Descripción (750 caracteres)',
        texto:
          'The Boys es una agencia de publicidad creativa digital en Las Condes, Santiago. Unimos estrategia de negocio, creatividad valiente y neurociencia aplicada con Brave Lab, nuestro laboratorio propio de eye tracking, facial coding y tests implícitos. Hacemos campañas, branding, medios, desarrollo web, employer branding y comunicación interna, y pretest de campañas antes de invertir en medios. Trabajamos con marcas de Chile y Latinoamérica.',
      },
    ],
  },
  {
    plataforma: 'Clutch',
    nota: 'Clutch pide datos que no tengo: año de fundación, tamaño del equipo, tarifa por hora y monto mínimo de proyecto. Las reseñas las piden ellos a los clientes.',
    campos: [
      { nombre: 'Tagline', texto: 'Think brave! Creative advertising backed by neuroscience.' },
      {
        nombre: 'Descripción (en inglés)',
        texto:
          'The Boys is a creative digital advertising agency based in Santiago, Chile, working with brands across Latin America. We combine business strategy, brave creative ideas and applied neuroscience. Our own lab, Brave Lab, uses eye tracking, facial coding and implicit association tests to measure campaigns, brands and experiences before launch.\n\nServices: advertising and creative campaigns, business strategy, branding and design, media planning and analytics, customer experience, web and digital development, employer branding and internal communications, and neuroscience-based campaign pretesting.',
      },
      { nombre: 'Datos pendientes', texto: '[PENDIENTE: año de fundación, número de personas, tarifa por hora en USD, proyecto mínimo en USD]' },
    ],
  },
  {
    plataforma: 'The Manifest',
    nota: 'Usa el mismo perfil de Clutch (son de la misma empresa). No requiere texto distinto.',
    campos: [{ nombre: 'Texto', texto: 'Mismo texto que Clutch.' }],
  },
  {
    plataforma: 'Sortlist',
    nota: 'Sortlist se usa mucho en Latinoamérica para buscar agencias. Pide servicios, presupuesto mínimo y proyectos con imágenes.',
    campos: [
      { nombre: 'Descripción corta', texto: 'Agencia de publicidad creativa en Santiago de Chile con laboratorio propio de neurociencia aplicada (Brave Lab).' },
      { nombre: 'Descripción', texto: descripcionLarga },
      { nombre: 'Datos pendientes', texto: '[PENDIENTE: presupuesto mínimo por proyecto y 3 proyectos con imágenes]' },
    ],
  },
];
