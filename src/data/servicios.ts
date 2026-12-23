import type { Nota } from './revision';

export type Seccion = { h2: string; parrafos: string[]; lista?: string[] };
export type Faq = { q: string; a: string };

export type Servicio = {
  slug: string;
  nombre: string; // nombre corto, igual al de la tarjeta del home
  titulo: string; // H1 de la página
  seoTitle: string;
  description: string;
  resumen: string; // texto de la tarjeta
  intro: string;
  secciones: Seccion[];
  faqs: Faq[];
  whatsapp: string;
  featured?: boolean;
  revisar: Nota[];
};

const revisionComun: Nota = {
  quien: 'Ambos',
  texto: 'Leer el texto completo y ajustar el tono o cualquier afirmación que no represente bien cómo trabajan hoy.',
};

export const servicios: Servicio[] = [
  {
    slug: 'creatividad-publicitaria',
    nombre: 'Creatividad & Campañas',
    titulo: 'Creatividad publicitaria con ideas valientes',
    seoTitle: 'Creatividad publicitaria y campañas en Santiago | The Boys',
    description:
      'Campañas publicitarias creativas para marcas en Chile y Latinoamérica. Ideas valientes, basadas en estrategia y medidas antes de salir al aire.',
    resumen: 'Ideas valientes y campañas que se recuerdan, pensadas para cada canal.',
    intro:
      'Hacemos campañas que la gente recuerda y que mueven el negocio. En The Boys la creatividad no parte de una ocurrencia: parte de entender a la marca, a las personas y el momento, y recién ahí buscamos la idea más valiente que el problema permite.',
    secciones: [
      {
        h2: 'Qué hacemos en creatividad',
        parrafos: [
          'Creamos conceptos de campaña, plataformas de comunicación y piezas para todos los canales: televisión, digital, redes sociales, vía pública, punto de venta y activaciones. Trabajamos tanto campañas de lanzamiento como comunicación permanente de marca.',
          'Cada idea pasa por nuestro framework Relevant Punch, que cruza cuatro variables: Marca, Sociedad, Momentos y Atención. Si una idea no conecta con las cuatro, la seguimos trabajando.',
        ],
        lista: [
          'Conceptos y plataformas de campaña',
          'Campañas 360 y campañas digitales',
          'Contenido para redes sociales',
          'Guiones y dirección creativa de piezas audiovisuales',
          'Activaciones y experiencias de marca',
        ],
      },
      {
        h2: 'Creatividad que se mide antes de salir',
        parrafos: [
          'La diferencia de trabajar con The Boys es que podemos probar una idea antes de invertir en medios. Con Brave Lab, nuestro laboratorio propio de neurociencia aplicada, medimos atención, emoción y recuerdo de una pieza con eye tracking, facial coding y tests de asociación implícita.',
          'Eso permite elegir entre alternativas con datos, ajustar un comercial antes de la pauta y llegar a la reunión con el cliente con algo más que una opinión.',
        ],
      },
      {
        h2: 'Cómo trabajamos una campaña',
        parrafos: [
          'Partimos con un brief compartido y una inmersión en el negocio. Después definimos el insight y el territorio creativo, presentamos rutas, elegimos una con el cliente y la llevamos a producción con el mismo equipo que la pensó.',
          'Trabajamos con equipos pequeños y senior. Los fundadores participan directamente en la estrategia y en la dirección creativa de cada proyecto.',
        ],
      },
      {
        h2: 'Reconocimiento',
        parrafos: [
          'El trabajo del equipo de The Boys ha sido reconocido en festivales como Cannes Lions, Clio Awards, Effie Awards, El Ojo de Iberoamérica, New York Festivals y FIAP.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Trabajan campañas puntuales o solo cuentas permanentes?',
        a: 'Ambas. Podemos desarrollar una campaña específica o acompañar a una marca de forma continua con su comunicación.',
      },
      {
        q: '¿Se puede medir una campaña antes de lanzarla?',
        a: 'Sí. Con Brave Lab hacemos pretest de piezas y conceptos con neurociencia aplicada, para elegir y ajustar antes de invertir en medios.',
      },
      {
        q: '¿Hacen también la producción?',
        a: 'Sí. Acompañamos la producción de las piezas con la misma dirección creativa que pensó la idea.',
      },
    ],
    whatsapp: 'Hola The Boys, quiero conversar sobre una campaña creativa.',
    revisar: [
      revisionComun,
      {
        quien: 'Miguel Ángel',
        texto: 'Confirmar que los premios mencionados corresponden al trabajo del equipo de The Boys (o de sus fundadores) y cómo prefieren decirlo.',
      },
      {
        quien: 'Miguel Ángel',
        texto: 'Confirmar si la producción audiovisual la hacen ustedes o con productoras aliadas, para decirlo con precisión.',
      },
      {
        quien: 'Ambos',
        texto: 'Elegir 2 o 3 campañas para mostrar en esta página como ejemplo (con imagen o video).',
      },
    ],
  },
  {
    slug: 'estrategia-de-negocio',
    nombre: 'Estrategia & Negocios',
    titulo: 'Estrategia de negocio y marketing',
    seoTitle: 'Estrategia de negocio y marketing para marcas | The Boys',
    description:
      'Estrategia de negocio y de marketing para empresas en Chile: diagnóstico, posicionamiento, plan de comunicación y métricas que conectan la marca con los resultados.',
    resumen: 'Estrategias enfocadas en la necesidad de tu negocio, con objetivos claros y medibles.',
    intro:
      'Antes de crear, entendemos. Ayudamos a empresas a ordenar qué quieren lograr, con quién y cómo, para que cada peso invertido en comunicación responda a un objetivo de negocio claro.',
    secciones: [
      {
        h2: 'Qué resolvemos',
        parrafos: [
          'Trabajamos con gerencias de marketing, comerciales y generales que necesitan una mirada externa y ordenada: marcas que perdieron relevancia, lanzamientos de productos, entradas a nuevos mercados o empresas que necesitan alinear a sus equipos detrás de una misma estrategia.',
        ],
        lista: [
          'Diagnóstico de marca y de mercado',
          'Definición de público objetivo y propuesta de valor',
          'Posicionamiento y arquitectura de mensajes',
          'Plan de marketing y de comunicación',
          'Definición de indicadores y tableros de seguimiento',
        ],
      },
      {
        h2: 'Estrategia con evidencia',
        parrafos: [
          'Nuestras recomendaciones se apoyan en investigación. Además de las fuentes tradicionales, podemos sumar estudios de neurociencia aplicada con Brave Lab para entender lo que las personas sienten y no siempre dicen en una encuesta.',
          'El resultado es una estrategia que el directorio puede entender y que el equipo creativo puede ejecutar.',
        ],
      },
      {
        h2: 'Cómo trabajamos',
        parrafos: [
          'Partimos con entrevistas al equipo del cliente y revisión de información existente. Luego hacemos el análisis, presentamos hallazgos y construimos juntos el plan. Cerramos con un documento accionable y, si el cliente lo necesita, con el acompañamiento de su ejecución.',
          'El proyecto lo lidera José Tomás Wachtendorff, socio fundador y Director de Estrategia de The Boys.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Pueden hacer solo la estrategia, sin la ejecución creativa?',
        a: 'Sí. Podemos entregar la estrategia para que la ejecute el equipo interno del cliente u otra agencia, o acompañar también la ejecución.',
      },
      {
        q: '¿Cuánto dura un proyecto de estrategia?',
        a: 'Depende del alcance. Lo definimos en la primera conversación según el problema y la información disponible.',
      },
    ],
    whatsapp: 'Hola The Boys, quiero conversar sobre estrategia de negocio y marketing.',
    revisar: [
      revisionComun,
      { quien: 'José Tomás', texto: 'Confirmar que eres quien lidera estos proyectos y si quieres sumar una frase sobre tu trayectoria.' },
      { quien: 'José Tomás', texto: 'Si es posible, indicar un rango de duración típico de un proyecto de estrategia para responder mejor la pregunta frecuente.' },
    ],
  },
  {
    slug: 'neurociencia-aplicada',
    nombre: 'Brave Lab',
    titulo: 'Agencia de publicidad con neurociencia aplicada',
    seoTitle: 'Agencia de publicidad con neurociencia y pretest de campañas | The Boys',
    description:
      'The Boys es la agencia de publicidad en Chile con laboratorio propio de neurociencia aplicada: Brave Lab. Pretest de campañas con eye tracking, facial coding y tests implícitos.',
    resumen:
      'Neurociencia aplicada: eye tracking, facial coding, tests de asociación implícita, UX y modelos predictivos. Única agencia en Chile con laboratorio propio.',
    intro:
      'The Boys es una agencia de publicidad creativa con un laboratorio propio de neurociencia aplicada: Brave Lab. Eso nos permite medir cómo reaccionan las personas a una marca, un empaque o una campaña antes de lanzarla, y crear con evidencia.',
    secciones: [
      {
        h2: 'Qué es Brave Lab',
        parrafos: [
          'Brave Lab es el laboratorio de neurociencia aplicada de The Boys. Usa herramientas que miden respuestas que las personas no siempre pueden explicar con palabras: hacia dónde miran, qué emoción expresan y qué asociaciones automáticas hacen con una marca.',
        ],
        lista: [
          'Eye tracking: qué mira la gente y en qué orden',
          'Facial coding: qué emociones aparecen mientras ven una pieza',
          'Tests de asociación implícita: qué asocian realmente con una marca',
          'Pruebas de experiencia de usuario (UX) en sitios y apps',
          'Modelos predictivos de atención',
        ],
      },
      {
        h2: 'Pretest de campañas',
        parrafos: [
          'El uso más frecuente es el pretest: probar una campaña o un comercial antes de invertir en medios. Comparamos alternativas, detectamos qué partes pierden la atención y recomendamos ajustes concretos para el montaje final.',
          'También medimos empaques, puntos de venta, sitios web y piezas de marca, y evaluamos campañas ya lanzadas para aprender para la siguiente.',
        ],
      },
      {
        h2: 'Por qué una agencia con laboratorio propio',
        parrafos: [
          'Cuando el laboratorio y el equipo creativo trabajan juntos, los resultados de la medición se transforman en cambios reales a la pieza, y no quedan en un informe. Ese es el aporte de The Boys: la idea, la medición y el ajuste en un mismo equipo.',
          'Si buscas solo el estudio de neuromarketing, eye tracking o investigación, puedes conocer el detalle de los servicios de Brave Lab en su propio sitio.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Qué es un pretest de campaña con neurociencia?',
        a: 'Es una prueba de una pieza publicitaria antes de lanzarla, midiendo atención, emoción y asociaciones con herramientas como eye tracking y facial coding, para elegir y ajustar con evidencia.',
      },
      {
        q: '¿Puedo contratar Brave Lab sin contratar la agencia?',
        a: 'Sí. Brave Lab ofrece sus estudios de forma independiente. El detalle está en brave-lab.com.',
      },
      {
        q: '¿Qué se puede medir además de comerciales?',
        a: 'Empaques, puntos de venta, sitios web, apps, logos y cualquier pieza de marca que una persona vea o use.',
      },
    ],
    whatsapp: 'Hola The Boys, quiero conversar sobre un pretest con neurociencia.',
    featured: true,
    revisar: [
      revisionComun,
      {
        quien: 'Ambos',
        texto: 'Confirmar que se puede seguir diciendo "única agencia en Chile con laboratorio propio" (lo dice hoy el sitio) y que las técnicas listadas están vigentes.',
      },
      {
        quien: 'Ambos',
        texto: 'Esta página apunta a "agencia de publicidad con neurociencia" y "pretest de campañas". Brave-lab.com se queda con "neuromarketing" y "eye tracking". Confirmar que les parece esa división.',
      },
    ],
  },
  {
    slug: 'branding-y-diseno',
    nombre: 'Construcción de marcas',
    titulo: 'Branding y diseño de marca en Santiago',
    seoTitle: 'Branding y diseño de marca en Santiago, Chile | The Boys',
    description:
      'Agencia de branding en Santiago: estrategia de marca, naming, identidad visual y manual de marca para empresas que necesitan crear o renovar su marca.',
    resumen: 'Marcas construidas desde su posicionamiento y personalidad hasta su identidad visual.',
    intro:
      'Creamos y renovamos marcas. Desde la estrategia y el nombre hasta la identidad visual y el manual de uso, para que la marca se vea y se comporte igual en todos los puntos de contacto.',
    secciones: [
      {
        h2: 'Qué incluye un proyecto de branding',
        parrafos: [
          'Cada proyecto se arma según lo que la marca necesita, pero suele incluir estas etapas:',
        ],
        lista: [
          'Estrategia de marca: propósito, posicionamiento, personalidad y tono',
          'Naming y verificación inicial de disponibilidad',
          'Identidad visual: logotipo, colores, tipografías y elementos gráficos',
          'Manual de marca y plantillas de uso',
          'Aplicaciones: papelería, presentaciones, redes, señalética y empaques',
        ],
      },
      {
        h2: 'Renovar sin perder lo construido',
        parrafos: [
          'Muchas empresas no necesitan una marca nueva sino una marca puesta al día. En esos casos cuidamos el reconocimiento que ya existe y modernizamos lo necesario, con un plan de transición para no confundir a clientes ni equipos.',
          'Cuando hay que decidir entre alternativas, podemos medir con Brave Lab cómo reaccionan las personas a cada propuesta de identidad.',
        ],
      },
      {
        h2: 'Diseño con criterio de negocio',
        parrafos: [
          'Una marca no es solo un logo bonito: tiene que ayudar a vender, a atraer talento y a que la empresa se explique mejor. Por eso el equipo de estrategia y el de diseño trabajan juntos desde el primer día.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Cuánto demora un proyecto de branding?',
        a: 'Depende del alcance: no es lo mismo una renovación de identidad que crear una marca desde cero con naming. Lo definimos al inicio con un cronograma claro.',
      },
      {
        q: '¿Entregan los archivos editables?',
        a: 'Sí. Al cierre entregamos el manual de marca y los archivos de logotipo y elementos gráficos en sus formatos de uso.',
      },
    ],
    whatsapp: 'Hola The Boys, quiero conversar sobre branding y diseño de marca.',
    revisar: [
      revisionComun,
      { quien: 'Miguel Ángel', texto: 'Elegir 2 o 3 proyectos de identidad para mostrar en esta página, con imágenes.' },
      { quien: 'Miguel Ángel', texto: 'Confirmar si hacen naming y empaques, o sacar esos puntos.' },
    ],
  },
  {
    slug: 'medios-y-analitica',
    nombre: 'Medios & Analítica',
    titulo: 'Planificación de medios y analítica',
    seoTitle: 'Planificación de medios digitales y analítica | The Boys',
    description:
      'Planificación y compra de medios digitales y tradicionales, con medición y analítica para optimizar la inversión publicitaria en Chile y Latinoamérica.',
    resumen: 'Campañas en distintos medios y formatos, analizadas para optimizar la inversión.',
    intro:
      'Llevamos las ideas a las personas correctas, en el momento correcto y con la inversión justa. Planificamos medios digitales y tradicionales y medimos de forma continua para optimizar.',
    secciones: [
      {
        h2: 'Qué hacemos',
        parrafos: ['Acompañamos la inversión en medios de principio a fin:'],
        lista: [
          'Planificación de medios según objetivos y público',
          'Campañas en Google, Meta, LinkedIn, TikTok y YouTube',
          'Coordinación con medios tradicionales cuando el plan lo requiere',
          'Configuración de medición y tableros de resultados',
          'Optimización y reportes periódicos',
        ],
      },
      {
        h2: 'Atención, no solo impresiones',
        parrafos: [
          'Medir impresiones y clics no basta. Uno de los pilares de nuestro framework Relevant Punch es la Atención: cuánto tiempo y con qué calidad las personas realmente ven un mensaje. Por eso cruzamos los datos de las plataformas con lo que aprendemos en Brave Lab sobre qué capta y qué pierde la atención.',
        ],
      },
      {
        h2: 'Reportes que se entienden',
        parrafos: [
          'Entregamos reportes pensados para tomar decisiones: qué funcionó, qué no y qué vamos a cambiar. Sin páginas de gráficos que nadie lee.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Trabajan con presupuestos de medios pequeños?',
        a: 'Lo conversamos caso a caso. Lo importante es que el presupuesto sea coherente con el objetivo y el público.',
      },
      {
        q: '¿La inversión en medios la paga el cliente directamente?',
        a: 'Lo definimos al inicio del proyecto según lo que más le acomode al cliente.',
      },
    ],
    whatsapp: 'Hola The Boys, quiero conversar sobre planificación de medios.',
    revisar: [
      revisionComun,
      { quien: 'Ambos', texto: 'Confirmar en qué plataformas trabajan hoy (Google, Meta, LinkedIn, TikTok, YouTube) y si compran medios tradicionales.' },
      { quien: 'Ambos', texto: 'Ajustar las respuestas sobre presupuesto mínimo y forma de pago de la inversión según cómo trabajan.' },
    ],
  },
  {
    slug: 'experiencia-de-cliente',
    nombre: 'Experience',
    titulo: 'Experiencia de cliente y de marca',
    seoTitle: 'Experiencia de cliente y experiencias de marca | The Boys',
    description:
      'Diseñamos experiencias de cliente y experiencias de marca: viaje del cliente, puntos de contacto, activaciones y espacios, medidos con neurociencia aplicada.',
    resumen: 'Experiencias de cliente y de marca en cada punto de contacto.',
    intro:
      'Una marca se construye en cada contacto con las personas: una tienda, una llamada, una app o un evento. Diseñamos esas experiencias para que sean coherentes, memorables y fáciles.',
    secciones: [
      {
        h2: 'Qué hacemos',
        parrafos: [],
        lista: [
          'Mapeo del viaje del cliente (customer journey)',
          'Diagnóstico y rediseño de puntos de contacto',
          'Experiencias en punto de venta y espacios de marca',
          'Activaciones y eventos',
          'Pruebas de experiencia con usuarios',
        ],
      },
      {
        h2: 'Experiencias medidas',
        parrafos: [
          'Con Brave Lab podemos observar cómo una persona vive una experiencia: qué mira en un punto de venta, dónde se confunde en un sitio o qué momento de un evento genera más emoción. Así las mejoras se basan en lo que pasa, no en supuestos.',
        ],
      },
      {
        h2: 'De la idea a la implementación',
        parrafos: [
          'Acompañamos desde el diagnóstico hasta la implementación, coordinando a los equipos internos del cliente y a los proveedores que la experiencia necesite.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Qué diferencia hay entre experiencia de cliente y experiencia de marca?',
        a: 'La experiencia de cliente abarca todo el recorrido de una persona con la empresa. La experiencia de marca se enfoca en momentos diseñados para generar una emoción o recuerdo, como una activación o un espacio.',
      },
    ],
    whatsapp: 'Hola The Boys, quiero conversar sobre experiencia de cliente.',
    revisar: [
      revisionComun,
      { quien: 'Ambos', texto: 'Esta es la página con menos detalle. Contar qué proyectos de experiencia han hecho para sumar uno o dos ejemplos.' },
    ],
  },
  {
    slug: 'desarrollo-web-y-digital',
    nombre: 'Experiencias digitales',
    titulo: 'Desarrollo web, e-commerce y soluciones digitales',
    seoTitle: 'Desarrollo web y soluciones digitales en Santiago | The Boys',
    description:
      'Desarrollo de sitios web, e-commerce, apps, juegos e inteligencia artificial para marcas en Chile. Diseño, desarrollo y medición en un mismo equipo.',
    resumen: 'Sitios web, plataformas interactivas, juegos y experiencias digitales con IA.',
    intro:
      'Diseñamos y desarrollamos productos digitales: sitios web, tiendas online, apps, juegos y soluciones con inteligencia artificial. Con el mismo cuidado por la marca que ponemos en una campaña.',
    secciones: [
      {
        h2: 'Qué desarrollamos',
        parrafos: [],
        lista: [
          'Sitios web corporativos y de campaña',
          'E-commerce y tiendas online',
          'Apps y plataformas a medida',
          'Juegos y experiencias interactivas de marca',
          'Soluciones con inteligencia artificial para marketing y atención',
        ],
      },
      {
        h2: 'Sitios rápidos, medibles y fáciles de encontrar',
        parrafos: [
          'Un sitio web tiene que cargar rápido, verse bien en el celular, ser fácil de usar y aparecer en Google. Lo construimos con tecnologías modernas, con medición configurada desde el día uno y con buenas prácticas de posicionamiento en buscadores (SEO).',
          'Antes del lanzamiento podemos hacer pruebas de experiencia de usuario con Brave Lab para encontrar los puntos donde las personas se confunden o abandonan.',
        ],
      },
      {
        h2: 'Acompañamiento después del lanzamiento',
        parrafos: [
          'Un sitio no termina el día que se publica. Ofrecemos mantención, mejoras continuas y soporte para que siga funcionando bien y creciendo.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Con qué tecnologías trabajan?',
        a: 'Elegimos la tecnología según el proyecto: desde sitios estáticos muy rápidos hasta plataformas de e-commerce y desarrollos a medida.',
      },
      {
        q: '¿Ofrecen mantención y soporte?',
        a: 'Sí. Podemos acompañar el sitio después del lanzamiento con mantención, soporte y mejoras.',
      },
    ],
    whatsapp: 'Hola The Boys, quiero conversar sobre un proyecto web o digital.',
    revisar: [
      revisionComun,
      { quien: 'Ambos', texto: 'Confirmar que hoy desarrollan juegos, metaverso e IA, o sacar lo que ya no ofrecen.' },
      { quien: 'Ambos', texto: 'Confirmar si la mantención y soporte se ofrece desde The Boys o desde Moob, para decirlo bien.' },
    ],
  },
  {
    slug: 'employer-branding-y-comunicacion-interna',
    nombre: 'Personas & Talento',
    titulo: 'Employer branding y comunicación interna',
    seoTitle: 'Employer branding y comunicación interna en Chile | The Boys',
    description:
      'Employer branding y comunicación interna para equipos de personas y RRHH en Chile: marca empleadora, campañas internas, cultura y atracción de talento.',
    resumen: 'Neurociencia e investigación para que RR. HH. entienda y mejore la experiencia de sus equipos.',
    intro:
      'Ayudamos a las áreas de personas y recursos humanos a contar quiénes son como empresa: para atraer al talento correcto, alinear a los equipos y cuidar la cultura.',
    secciones: [
      {
        h2: 'Qué hacemos',
        parrafos: [],
        lista: [
          'Estrategia de marca empleadora (employer branding)',
          'Propuesta de valor al colaborador',
          'Campañas de comunicación interna',
          'Lanzamientos internos de cambios, valores o programas',
          'Contenido para atracción de talento y redes profesionales',
        ],
      },
      {
        h2: 'Comunicación interna con la misma exigencia que la externa',
        parrafos: [
          'Los equipos internos también son una audiencia que hay que conquistar. Por eso aplicamos la misma estrategia y creatividad de una campaña de marca a la comunicación con los colaboradores.',
          'Hemos trabajado con empresas de industrias exigentes, como minería, farmacéutica y retail, donde comunicar bien a equipos grandes y diversos es clave.',
        ],
      },
      {
        h2: 'Medir el impacto',
        parrafos: [
          'Definimos indicadores desde el inicio y, cuando el proyecto lo amerita, usamos herramientas de Brave Lab para entender cómo los colaboradores perciben realmente los mensajes.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿Qué es el employer branding?',
        a: 'Es la marca de una empresa como lugar de trabajo: cómo la perciben sus colaboradores y las personas que podrían trabajar en ella.',
      },
      {
        q: '¿Trabajan con el área de RRHH directamente?',
        a: 'Sí. Normalmente trabajamos con las gerencias de personas, de comunicaciones internas o de recursos humanos.',
      },
    ],
    whatsapp: 'Hola The Boys, quiero conversar sobre employer branding o comunicación interna.',
    revisar: [
      revisionComun,
      {
        quien: 'Ambos',
        texto: 'El texto dice que han trabajado con empresas de minería, farmacéutica y retail en este servicio. Confirmar que es correcto y con qué clientes se puede nombrar (por ejemplo Komatsu, Candelaria o Sanofi).',
      },
    ],
  },
];

export const servicioBySlug = (slug: string) => servicios.find((s) => s.slug === slug);
