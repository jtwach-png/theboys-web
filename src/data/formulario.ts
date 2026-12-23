// Formulario para cotizar. Lo recibe Formspree y lo reenvía por correo.
// Para conectarlo: pegar aquí el código del formulario de Formspree (lo que va después de /f/).
// Mientras esté vacío, el formulario se ve solo en la versión de prueba y no envía nada.
export const FORMSPREE_ID = 'xgayprdj';
export const FORMSPREE_URL = FORMSPREE_ID ? `https://formspree.io/f/${FORMSPREE_ID}` : '';
