import { categoriaMonotributo } from "@/lib/calc";
import { MONOTRIBUTO, RATES } from "@/lib/rates";

const TASA = RATES.jubilacion + RATES.pami + RATES.obraSocial;
/** Bruto de los ejemplos por encima del tope. */
const BRUTO_ALTO = 6_000_000;
/** Facturación anual de los ejemplos de monotributo y de sueldo contra factura. */
const FACTURADO = 18_000_000;
const FACTURA_ANUAL = 14_300_000;
const GASTOS_MES = 40_000;

const pesos = (n: number) => Math.round(n).toLocaleString("es-AR");
const cerca = (n: number, paso: number) => pesos(Math.round(n / paso) * paso);
const centavos = (n: number) =>
  n.toLocaleString("es-AR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const ultima = () => MONOTRIBUTO[MONOTRIBUTO.length - 1];

function ejemplo(anual: number, actividad: "servicios" | "bienes" = "servicios") {
  const r = categoriaMonotributo(anual, actividad);
  if (!r || r.fuera) return { cat: "", tope: 0, cuota: 0, margen: 0 };
  return r;
}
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
  monoDesde: () => RATES.monoVigencia,
  ejCat: () => ejemplo(FACTURADO).cat,
  ejTope: () => pesos(ejemplo(FACTURADO).tope),
  ejMargen: () => pesos(ejemplo(FACTURADO).margen),
  ejServicios: () => centavos(ejemplo(FACTURADO).cuota),
  ejBienes: () => centavos(ejemplo(FACTURADO, "bienes").cuota),
  kTope: () => pesos(ultima().tope),
  kServicios: () => centavos(ultima().servicios),
  kBienes: () => centavos(ultima().bienes),
  facCat: () => ejemplo(FACTURA_ANUAL).cat,
  facCuota: () => centavos(ejemplo(FACTURA_ANUAL).cuota),
  facNeto: () => cerca(FACTURA_ANUAL - 12 * (ejemplo(FACTURA_ANUAL).cuota + GASTOS_MES), 1000),
  demasTope: () => cerca((BRUTO_ALTO - RATES.baseMax) * TASA, 100),
};

export function liveText(text: string) {
  return text.replace(/\{\{(\w+)\}\}/g, (match, key: string) => TOKENS[key]?.() ?? match);
}
