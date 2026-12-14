// Versión de revisión: las notas "Revisar" solo se ven fuera de producción.
// En Vercel, VERCEL_ENV vale 'production' en el deploy de main y 'preview' en las ramas.
// En local (npm run dev / build sin Vercel) también se muestran.
export const SHOW_REVIEW = process.env.VERCEL_ENV !== 'production';

export type Nota = { quien: 'Miguel Ángel' | 'José Tomás' | 'Ambos'; texto: string };

// Pendientes que no dependen de una página puntual.
export const pendientesGenerales: Nota[] = [
  { quien: 'José Tomás', texto: 'Confirmar la cuenta de Instagram de The Boys para sumarla a los datos de la marca (hoy solo está LinkedIn).' },
  { quien: 'José Tomás', texto: 'Dar acceso a Google Search Console de theboys.cl a jtwach@moob.cl desde la cuenta dueña (probablemente josetomas@theboys.cl), para medir búsquedas y enviar el sitemap.' },
  { quien: 'José Tomás', texto: 'Elegir la herramienta de medición del sitio (por ejemplo Google Analytics 4 o una sin cookies). Si usa cookies, hay que actualizar la página de privacidad y pedir consentimiento.' },
  { quien: 'Ambos', texto: 'Confirmar si la oficina de Apoquindo 6550 recibe clientes. Si es así, conviene crear o reclamar la ficha de Google Business con esa dirección; si no, se crea como empresa sin dirección visible.' },
  { quien: 'Miguel Ángel', texto: 'Revisar el menú nuevo: ahora lleva a páginas (Servicios, Casos, Nosotros, Guías, Contacto) en vez de a secciones del home. También el mapa del sitio que se sumó al pie de página.' },
  { quien: 'Miguel Ángel', texto: 'Revisar que el inicio del home se vea igual que antes: la frase pequeña sobre THINK BRAVE! ahora es el título principal para Google.' },
  { quien: 'Miguel Ángel', texto: 'Revisar el diseño de las páginas nuevas (usan los colores y tipografías del sitio, sin fotos todavía). Idealmente sumar imágenes por servicio.' },
  { quien: 'Miguel Ángel', texto: 'Revisar la versión liviana del reel (720p, mucho más rápida de cargar) y decir si la calidad visual está bien.' },
  { quien: 'Ambos', texto: 'Revisar y ajustar los textos para perfiles externos (Clutch, The Manifest, Sortlist, LinkedIn, Google Business) que están al final de esta página.' },
  { quien: 'Ambos', texto: 'Aprobar la versión completa antes de publicarla. Nada de esto está en el sitio en vivo.' },
];
