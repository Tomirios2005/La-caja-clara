/**
 * Quién firma Caja Clara. Completá `name` (y `about`) para que la firma
 * aparezca en cada guía, en los datos estructurados y en /nosotros.
 * Mientras `name` esté vacío, la firma no se muestra.
 */
export const AUTHOR = {
  name: "Tomás",
  /** Una o dos frases en tercera persona; siguen a «Caja Clara lo escribe y lo mantiene {name}.» */
  about: "Es desarrollador fullstack y está próximo a graduarse en la UNICEN.",
};

const MONTHS = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "diciembre",
];

/** "2026-11-21" → "21 de noviembre de 2026" */
export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} de ${MONTHS[(m ?? 1) - 1]} de ${y}`;
}
