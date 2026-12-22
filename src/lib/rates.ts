/**
 * Base imponible máxima por mes devengado. No hay serie automática: cuando ANSES
 * publica la resolución del mes, se agrega una línea acá.
 */
export const BASES_MAX: Record<string, number> = {
  "2026-11": 4_861_685.38,
  /** Resolución ANSES 327/2026, B.O. 1/12/2026. */
  "2026-12": 4_967_183.95,
};

/** La base del mes pedido (AAAA-MM) o, si todavía no está cargada, la última anterior. */
export function baseMaxDe(month: string) {
  const keys = Object.keys(BASES_MAX).sort();
  const key = keys.filter((k) => k <= month).pop() ?? keys[0];
  return { month: key, value: BASES_MAX[key] };
}

/** Respaldo de diciembre 2026. El valor vivo sale de la serie oficial 57.1. */
export const RATES = {
  vigencia: "diciembre 2026",
  smvm: 406_400,
  horaSmvm: 2_032,
  jubilacion: 0.11,
  pami: 0.03,
  obraSocial: 0.03,
  baseVigencia: "diciembre 2026",
  baseMax: 4_967_183.95,
  contribucionPatronalAlta: 0.204,
  contribucionPatronalResto: 0.18,
  /** Ley 23.660, art. 16. Va aparte de las de seguridad social. */
  contribucionObraSocial: 0.06,
  sindicatoSugerido: 0.02,
  /** Respaldo si ARCA no responde. El cuadro vivo se lee de categorias.asp. */
  monoVigencia: "1/08/2026",
};

export type MonoCat = {
  cat: string;
  tope: number;
  servicios: number;
  bienes: number;
};

/** Cuotas y topes publicados para octubre 2026 (vigentes desde agosto). */
export const MONOTRIBUTO: MonoCat[] = [
  { cat: "A", tope: 12_009_410.45, servicios: 49_527.18, bienes: 49_527.18 },
  { cat: "B", tope: 17_595_182.74, servicios: 56_379.08, bienes: 56_379.08 },
  { cat: "C", tope: 24_670_494.31, servicios: 66_020.12, bienes: 64_530.58 },
  { cat: "D", tope: 30_628_651.43, servicios: 84_612.93, bienes: 82_564.81 },
  { cat: "E", tope: 36_028_231.33, servicios: 119_811.45, bienes: 108_267.51 },
  { cat: "F", tope: 45_151_659.41, servicios: 150_784.21, bienes: 129_930.65 },
  { cat: "G", tope: 53_995_798.87, servicios: 230_312.94, bienes: 158_815.05 },
  { cat: "H", tope: 81_924_660.37, servicios: 522_706.68, bienes: 317_895.01 },
  { cat: "I", tope: 91_699_761.9, servicios: 963_747.86, bienes: 474_992.78 },
  { cat: "J", tope: 105_012_519.2, servicios: 1_167_299.76, bienes: 580_793.69 },
  { cat: "K", tope: 126_610_838.75, servicios: 1_614_446.04, bienes: 702_103.24 },
];
