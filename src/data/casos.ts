import type { Nota } from './revision';
import { SHOW_REVIEW } from './revision';

// Casos de clientes. Un caso solo se publica en producción cuando listo = true.
// En la versión de revisión se ven todos, con sus campos pendientes marcados.
export type Caso = {
  slug: string;
  cliente: string;
  industria: string;
  servicios: string[]; // slugs de src/data/servicios.ts
  titulo: string;
  desafio: string | null;
  idea: string | null;
  resultado: string | null;
  listo: boolean;
  revisar: Nota[];
};

const pedirDatos = (cliente: string): Nota[] => [
  { quien: 'Ambos', texto: `Confirmar que ${cliente} autoriza mostrar el caso (o si hay que mostrarlo sin nombre).` },
  { quien: 'Miguel Ángel', texto: 'Escribir el desafío, la idea y el resultado en 2 o 3 frases cada uno, y elegir 2 a 4 imágenes o un video.' },
  { quien: 'José Tomás', texto: 'Aportar un dato de resultado que se pueda publicar (por ejemplo alcance, participación, ventas o recuerdo), con su fuente.' },
];

const todos: Caso[] = [
  {
    slug: 'komatsu',
    cliente: 'Komatsu',
    industria: 'Minería e industria',
    servicios: ['employer-branding-y-comunicacion-interna'],
    titulo: 'Komatsu',
    desafio: null,
    idea: null,
    resultado: null,
    listo: false,
    revisar: [
      ...pedirDatos('Komatsu'),
      { quien: 'Ambos', texto: 'Confirmar qué servicio se le hizo a Komatsu. Puse employer branding y comunicación interna como supuesto.' },
    ],
  },
  {
    slug: 'candelaria-lundin-mining',
    cliente: 'Candelaria (Lundin Mining)',
    industria: 'Minería',
    servicios: ['employer-branding-y-comunicacion-interna'],
    titulo: 'Candelaria',
    desafio: null,
    idea: null,
    resultado: null,
    listo: false,
    revisar: [
      ...pedirDatos('Candelaria'),
      { quien: 'Ambos', texto: 'Confirmar qué servicio se le hizo a Candelaria. Puse comunicación interna como supuesto.' },
    ],
  },
  {
    slug: 'sanofi',
    cliente: 'Sanofi',
    industria: 'Farmacéutica',
    servicios: ['creatividad-publicitaria'],
    titulo: 'Sanofi',
    desafio: null,
    idea: null,
    resultado: null,
    listo: false,
    revisar: [
      ...pedirDatos('Sanofi'),
      { quien: 'Ambos', texto: 'Confirmar qué servicio se le hizo a Sanofi y si hay restricciones de comunicación por ser farmacéutica.' },
    ],
  },
  {
    slug: 'paris-cencosud',
    cliente: 'Paris (Cencosud)',
    industria: 'Retail',
    servicios: ['creatividad-publicitaria'],
    titulo: 'Paris',
    desafio: null,
    idea: null,
    resultado: null,
    listo: false,
    revisar: [
      ...pedirDatos('Paris'),
      { quien: 'Ambos', texto: 'Confirmar qué servicio se le hizo a Paris. Puse creatividad publicitaria como supuesto.' },
    ],
  },
];

export const casosRevision: Caso[] = todos;
export const casos: Caso[] = todos.filter((c) => c.listo || SHOW_REVIEW);
export const hayCasos = casos.length > 0;
