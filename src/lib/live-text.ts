import { RATES } from "@/lib/rates";

const TASA = RATES.jubilacion + RATES.pami + RATES.obraSocial;
/** Bruto de los ejemplos por encima del tope. */
const BRUTO_ALTO = 6_000_000;

const pesos = (n: number) => Math.round(n).toLocaleString("es-AR");
const cerca = (n: number, paso: number) => pesos(Math.round(n / paso) * paso);
const mes = (vigencia: string) => vigencia.replace(" ", " de ");

/**
 * Cifras que cambian todos los meses. En los textos se escriben como
 * {{smvm}} o {{baseMax}}, para que una guía no quede con el valor de otro mes.
 */
const TOKENS: Record<string, () => string> = {
  mes: () => mes(RATES.vigencia),
  smvm: () => pesos(RATES.smvm),
  horaSmvm: () => pesos(RATES.horaSmvm),
  smvmAportes: () => cerca(RATES.smvm * TASA, 100),
  smvmNeto: () => cerca(RATES.smvm * (1 - TASA), 100),
  baseMes: () => mes(RATES.baseVigencia),
  baseMax: () => pesos(RATES.baseMax),
  aporteTope: () => pesos(RATES.baseMax * TASA),
  netoAlto: () => cerca(BRUTO_ALTO - RATES.baseMax * TASA, 100),
  demasTope: () => cerca((BRUTO_ALTO - RATES.baseMax) * TASA, 100),
};

export function liveText(text: string) {
  return text.replace(/\{\{(\w+)\}\}/g, (match, key: string) => TOKENS[key]?.() ?? match);
}
