import type { Nota } from './revision';
import { SHOW_REVIEW } from './revision';
import type { Seccion, Faq } from './servicios';

// Artículos de guía. Solo se publican en producción cuando listo = true.
export type Articulo = {
  slug: string;
  titulo: string;
  seoTitle: string;
  description: string;
  fecha: string; // AAAA-MM-DD
  autor: string;
  intro: string;
  secciones: Seccion[];
  faqs: Faq[];
  relacionados: string[]; // slugs de servicios
  listo: boolean;
  revisar: Nota[];
};

const todos: Articulo[] = [
  {
    slug: 'como-hacer-un-pretest-de-campana',
    titulo: 'Cómo hacer un pretest de campaña antes de invertir en medios',
    seoTitle: 'Cómo hacer un pretest de campaña publicitaria | The Boys',
    description:
      'Guía práctica para probar una campaña publicitaria antes de lanzarla: cuándo conviene, qué medir, qué métodos usar y cómo convertir los resultados en ajustes.',
    fecha: '2026-12-15',
    autor: 'The Boys',
    intro:
      'Un pretest es probar una campaña con personas reales antes de invertir en medios. Sirve para elegir entre alternativas, detectar qué partes no funcionan y ajustar a tiempo. En esta guía explicamos cuándo conviene, qué medir y cómo hacerlo.',
    secciones: [
      {
        h2: 'Qué es un pretest de campaña',
        parrafos: [
          'Es una evaluación de una pieza publicitaria, o de un concepto, antes de que salga al aire. La idea es responder preguntas simples: ¿la gente entiende el mensaje?, ¿recuerda la marca?, ¿qué siente al verla?, ¿en qué momento pierde la atención?',
          'El pretest no reemplaza el criterio creativo. Lo complementa con evidencia para tomar mejores decisiones.',
        ],
      },
      {
        h2: 'Cuándo conviene hacerlo',
        parrafos: ['Un pretest se justifica especialmente cuando:'],
        lista: [
          'La inversión en medios es alta en relación con el costo del estudio',
          'Hay dos o más rutas creativas y el equipo no logra ponerse de acuerdo',
          'La campaña toca un tema sensible y hay riesgo de malas lecturas',
          'Se va a lanzar una marca o un producto nuevo',
          'Una campaña anterior no tuvo los resultados esperados y no está claro por qué',
        ],
      },
      {
        h2: 'Qué medir',
        parrafos: ['Las métricas más útiles suelen ser cuatro:'],
        lista: [
          'Atención: si la pieza capta la mirada y la mantiene',
          'Comprensión: si el mensaje principal se entiende sin explicación',
          'Emoción: qué siente la persona y en qué momentos',
          'Recuerdo y vinculación con la marca: si después recuerda la marca correcta',
        ],
      },
      {
        h2: 'Métodos: lo que se declara y lo que no se dice',
        parrafos: [
          'Los métodos tradicionales, como encuestas y focus groups, capturan lo que las personas dicen. Son útiles para comprensión y opinión, pero tienen un límite: muchas reacciones son automáticas y la gente no las puede explicar.',
          'Los métodos de neurociencia aplicada miden esas respuestas no declaradas. El eye tracking muestra hacia dónde mira la persona y en qué orden. El facial coding registra las expresiones emocionales mientras ve la pieza. Los tests de asociación implícita revelan qué asocia realmente con la marca, más allá de lo que responde.',
          'La combinación de ambos tipos de métodos entrega la visión más completa.',
        ],
      },
      {
        h2: 'Cómo hacerlo paso a paso',
        parrafos: [],
        lista: [
          'Definir la decisión que se quiere tomar con el estudio (por ejemplo, elegir entre dos rutas)',
          'Elegir el material a probar: animatic, story board, primer corte o pieza terminada',
          'Definir el público de la muestra, igual al público objetivo de la campaña',
          'Elegir los métodos según lo que se quiere medir',
          'Aplicar el estudio y analizar los resultados por segundo o por zona de la pieza',
          'Traducir los hallazgos en ajustes concretos al montaje, al mensaje o al cierre de marca',
        ],
      },
      {
        h2: 'Errores comunes',
        parrafos: [],
        lista: [
          'Hacer el pretest cuando ya no queda tiempo ni presupuesto para ajustar',
          'Usar una muestra que no se parece al público real',
          'Medir solo gusto ("¿te gustó?") y no atención, comprensión ni recuerdo',
          'Quedarse con el informe y no cambiar nada en la pieza',
        ],
      },
      {
        h2: 'Cómo lo hacemos en The Boys',
        parrafos: [
          'En The Boys hacemos pretest con Brave Lab, nuestro laboratorio propio de neurociencia aplicada. Como la medición y el equipo creativo trabajan juntos, los resultados se convierten en cambios reales a la pieza antes del lanzamiento.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿En qué etapa de la campaña se hace un pretest?',
        a: 'Lo ideal es hacerlo cuando todavía hay tiempo para ajustar: con un animatic, un story board o un primer corte del comercial.',
      },
      {
        q: '¿Un pretest reemplaza a un focus group?',
        a: 'No necesariamente. Se pueden combinar: el focus group recoge opiniones y la neurociencia mide reacciones automáticas que las personas no siempre declaran.',
      },
    ],
    relacionados: ['neurociencia-aplicada', 'creatividad-publicitaria'],
    listo: true,
    revisar: [
      { quien: 'Ambos', texto: 'Revisar el artículo completo. Está escrito sin datos ni casos inventados. Si tienen un ejemplo real que se pueda contar, suma mucho.' },
      { quien: 'Ambos', texto: 'Definir quién firma el artículo (The Boys, José Tomás o Miguel Ángel) y la fecha de publicación.' },
    ],
  },
  {
    slug: 'cuanto-cuesta-una-agencia-de-publicidad-en-chile',
    titulo: 'Cuánto cuesta una agencia de publicidad en Chile',
    seoTitle: 'Cuánto cuesta una agencia de publicidad en Chile | The Boys',
    description:
      'Guía para entender cuánto cuesta contratar una agencia de publicidad en Chile: modelos de cobro, qué influye en el precio y cómo comparar propuestas.',
    fecha: '2026-12-15',
    autor: 'The Boys',
    intro:
      'Es una de las preguntas más buscadas y de las peores respondidas. En esta guía explicamos cómo cobran las agencias de publicidad en Chile, qué hace subir o bajar el precio y cómo comparar propuestas sin caer en errores.',
    secciones: [
      {
        h2: 'Los modelos de cobro más comunes',
        parrafos: ['Las agencias suelen cobrar de alguna de estas formas, o combinándolas:'],
        lista: [
          'Fee mensual (retainer): un monto fijo por un equipo dedicado y un volumen de trabajo acordado',
          'Por proyecto: un precio cerrado por un entregable definido, como una campaña o un rediseño de marca',
          'Por horas: se cobra el tiempo efectivo del equipo según una tarifa por perfil',
          'Comisión de medios: un porcentaje de la inversión en medios que gestiona la agencia',
          'Por resultados: una parte variable ligada a indicadores acordados',
        ],
      },
      {
        h2: 'Rangos de referencia',
        parrafos: ['[PENDIENTE: rangos en UF o pesos para cada modelo, definidos por The Boys.]'],
      },
      {
        h2: 'Qué influye en el precio',
        parrafos: [],
        lista: [
          'El alcance: cuántos canales, piezas y mercados',
          'La seniority del equipo que trabaja la cuenta',
          'Si incluye producción audiovisual o solo creatividad',
          'Si incluye estrategia e investigación previa',
          'Los plazos: los proyectos urgentes suelen costar más',
        ],
      },
      {
        h2: 'Cómo comparar propuestas',
        parrafos: [
          'Dos propuestas con el mismo precio pueden incluir cosas muy distintas. Antes de comparar, conviene pedir a cada agencia que detalle el equipo, las horas o piezas incluidas, el número de rondas de cambios y qué queda fuera.',
          'También vale la pena preguntar cómo se va a medir el resultado. Una agencia que propone indicadores claros desde el inicio suele ser una mejor apuesta que una que solo cotiza piezas.',
        ],
      },
      {
        h2: 'Cómo cobramos en The Boys',
        parrafos: ['[PENDIENTE: 2 o 3 frases sobre cómo trabaja The Boys: modelos que usa y cómo arma una propuesta.]'],
      },
    ],
    faqs: [
      {
        q: '¿Es mejor un fee mensual o pagar por proyecto?',
        a: 'Depende de la continuidad. Si la marca necesita comunicación permanente, un fee suele ser más eficiente. Para necesidades puntuales, el cobro por proyecto da más control.',
      },
    ],
    relacionados: ['creatividad-publicitaria', 'estrategia-de-negocio'],
    listo: false,
    revisar: [
      { quien: 'José Tomás', texto: 'Definir los rangos de precio de referencia que están dispuestos a publicar. Sin esos datos el artículo no se publica (queda oculto en producción).' },
      { quien: 'José Tomás', texto: 'Escribir cómo cobra The Boys (sección final).' },
    ],
  },
];

export const articulosRevision: Articulo[] = todos;
export const articulos: Articulo[] = todos.filter((a) => a.listo || SHOW_REVIEW);
