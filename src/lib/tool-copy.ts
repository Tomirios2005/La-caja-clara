import type { Follow, ProseSection } from "@/components/reading";
import { SOURCES, type Source } from "@/lib/sources";

type ToolCopy = { sections: ProseSection[]; follow: Follow[]; sources?: Source[] };

/** Las cifras que cambian mes a mes van como {{token}}: ver live-text.ts. */
export const TOOL_COPY: Record<string, ToolCopy> = {
  sueldo: {
    sections: [
      {
        h: "Del bruto a la mano",
        paragraphs: [
          "Del sueldo bruto se descuentan tres aportes: 11% de jubilación, 3% de PAMI (INSSJP en el recibo) y 3% de obra social. Son 17 puntos. Si activás la cuota sindical, se suma el porcentaje que cargues, calculado sobre el bruto.",
          "Lo no remunerativo se suma al final, porque no lleva aportes. Si no sabés si un plus es remunerativo, fijate en qué columna del recibo está y, mientras tanto, dejalo en cero: cargarlo mal infla el neto.",
        ],
        example: {
          title: "Bruto de $1.200.000, sin sindicato",
          rows: [
            { label: "Jubilación, 11%", value: "$132.000" },
            { label: "PAMI, 3%", value: "$36.000" },
            { label: "Obra social, 3%", value: "$36.000" },
            { label: "En mano", value: "$996.000" },
          ],
        },
      },
      {
        h: "Sueldos por encima del tope",
        paragraphs: [
          "Los aportes se calculan hasta una base máxima que ANSES actualiza por resolución. La de {{baseMes}} es de ${{baseMax}}. Un bruto de $6.000.000 aporta ${{aporteTope}} y deja cerca de ${{netoAlto}}, antes de Ganancias. Si tu recibo es de otro mes, puede tener otro tope.",
        ],
      },
      {
        h: "Qué no descuenta",
        paragraphs: [
          "No calcula Ganancias, porque depende de tus deducciones y de lo que cobraste en el año. Tampoco ve préstamos, embargos, adelantos ni descuentos propios del convenio. Si los tres aportes coinciden con tu recibo y el neto no, la diferencia está en uno de esos renglones.",
        ],
      },
      {
        h: "Qué preguntar antes de aceptar una oferta",
        paragraphs: ["Un bruto solo no alcanza para saber cuánto vas a cobrar. Pedí estos datos:"],
        items: [
          "Si el número que te dicen es bruto o neto.",
          "Qué parte es no remunerativa.",
          "Qué convenio se aplica y si descuentan sindicato.",
          "El neto estimado con Ganancias, si el sueldo es alto.",
        ],
      },
    ],
    follow: [
      { label: "Cómo leer el recibo", to: "/guia/$slug", slug: "leer-el-recibo" },
      { label: "La base imponible, con más detalle", to: "/guia/$slug", slug: "base-imponible" },
      { label: "Por qué no calculamos Ganancias", to: "/guia/$slug", slug: "ganancias-cuarta" },
      { label: "Cuánto le cuesta tu sueldo a la empresa", to: "/guia/$slug", slug: "costo-empresa" },
      { label: "Comparar dos ofertas", to: "/comparar" },
    ],
    sources: [SOURCES.baseAnses, SOURCES.jubilaciones, SOURCES.obrasSociales],
  },
  aguinaldo: {
    sections: [
      {
        h: "Cómo se calcula",
        paragraphs: [
          "El aguinaldo, o sueldo anual complementario, es la mitad del mes más alto del semestre. El de junio mira de enero a junio y vence el 30 de junio. El de diciembre mira de julio a diciembre y vence el 18 de diciembre.",
          "Sobre ese importe se descuentan los mismos aportes que en un sueldo: el 17%. Por eso no llega medio sueldo entero a la mano.",
        ],
        example: {
          title: "Mejor bruto $1.200.000, semestre completo",
          rows: [
            { label: "Aguinaldo bruto", value: "$600.000" },
            { label: "Aportes, 17%", value: "$102.000" },
            { label: "En mano", value: "$498.000" },
            { label: "Si solo hay 3 meses", value: "$249.000 en mano" },
          ],
        },
      },
      {
        h: "Qué mes cargar",
        paragraphs: [
          "No es el sueldo de este mes ni un promedio: es el más alto del semestre. La ley toma la mayor remuneración mensual por todo concepto, así que ese mes puede ser uno con horas extra, comisiones, vacaciones o un retroactivo. Revisá los seis recibos antes de cargarlo.",
        ],
      },
      {
        h: "Si no trabajaste los seis meses",
        paragraphs: [
          "Corresponde la parte proporcional. La calculadora cuenta meses enteros: con tres meses, la mitad de lo que daría el semestre completo. El recibo puede contar días, así que si entraste a mitad de mes va a haber una diferencia chica. Si te vas del trabajo, el aguinaldo proporcional se paga en la liquidación final.",
        ],
      },
      {
        h: "Por qué el depósito puede ser menor",
        paragraphs: ["La calculadora descuenta solo los aportes. Fijate si en tu caso también hay:"],
        items: [
          "Retención de Ganancias, que puede caer sobre el aguinaldo.",
          "Cuota sindical, si tu gremio la descuenta del aguinaldo.",
          "Un adelanto que ya cobraste.",
        ],
      },
    ],
    follow: [
      { label: "Pasar el sueldo mensual a mano", to: "/sueldo" },
      { label: "Vacaciones y antigüedad", to: "/guia/$slug", slug: "vacaciones" },
      { label: "Horas extra", to: "/guia/$slug", slug: "horas-extra" },
      { label: "Ganancias en el sueldo", to: "/guia/$slug", slug: "ganancias-cuarta" },
    ],
    sources: [{ ...SOURCES.lct, label: "Ley de Contrato de Trabajo, artículos 121 a 123 (argentina.gob.ar)" }],
  },
  alquiler: {
    sections: [
      {
        h: "Qué hace la cuenta",
        paragraphs: [
          "Aplica el aumento que escribís al alquiler de hoy y compara el resultado con tu sueldo en mano. Usá el neto, no el bruto: el 17% de aportes ya se fue antes de pagar el alquiler. Si te descuentan Ganancias o un préstamo, cargá lo que de verdad te depositan.",
        ],
        example: {
          title: "Alquiler $450.000, aumento 10%, neto $996.000",
          rows: [
            { label: "Próximo mes", value: "$495.000" },
            { label: "Parte del neto", value: "49,7%" },
            { label: "Un 30% de ese neto sería", value: "$298.800" },
          ],
        },
      },
      {
        h: "De dónde sacar el porcentaje",
        paragraphs: [
          "Del contrato. La cláusula dice qué índice se usa, cada cuánto se ajusta y qué meses se toman. Si es el IPC, la calculadora de inflación te da la variación entre dos meses publicados. Si es el ICL, Casa Propia u otro, buscalo en la página del organismo que lo publica.",
          "Si el ajuste acumula varios meses, no sumes los porcentajes: tres meses de 2% dan 6,12%.",
        ],
      },
      {
        h: "Expensas y otros gastos fijos",
        paragraphs: [
          "La cuenta mira solo el monto que cargás. Para ver el costo completo, sumale las expensas y los impuestos que pagás todos los meses al resultado, no al alquiler inicial: el aumento del contrato no se aplica a las expensas. Con $80.000 de expensas, el ejemplo pasa de 49,7% a 57,7% del neto.",
        ],
      },
    ],
    follow: [
      { label: "Alquiler y sueldo, la guía completa", to: "/guia/$slug", slug: "alquiler-y-sueldo" },
      { label: "Calcular la variación del IPC", to: "/inflacion" },
      { label: "Pasar el bruto a neto", to: "/sueldo" },
    ],
  },
  inflacion: {
    sections: [
      {
        h: "Dos cuentas distintas",
        paragraphs: [
          "La primera proyecta: toma un ritmo mensual y lo repite los meses que elijas. Arranca con el último dato del INDEC, pero podés cambiarlo. No es un pronóstico. Sirve para ver qué pasaría con un sueldo o un presupuesto congelado si los precios siguieran así.",
          "La segunda mira para atrás: convierte un monto entre dos meses ya publicados. Divide el índice de llegada por el de origen y multiplica. Es la que sirve para actualizar un precio viejo o para un ajuste que ya ocurrió.",
        ],
      },
      {
        h: "Índice y variación no son lo mismo",
        paragraphs: [
          "El IPC es un número índice: diciembre de 2016 vale 100. Lo que sale en las noticias es la variación, es decir, cuánto cambió ese número. Si el índice pasa de 100 a 102, los precios subieron 2%.",
          "Los porcentajes de varios meses no se suman, porque cada aumento se aplica sobre un precio que ya subió.",
        ],
        example: {
          title: "2% mensual durante 12 meses, sobre $100.000",
          rows: [
            { label: "Sumando los porcentajes (mal)", value: "24%" },
            { label: "Encadenados", value: "26,8%" },
            { label: "Para comprar lo mismo", value: "cerca de $126.800" },
            { label: "Lo que valen $100.000 congelados", value: "cerca de $78.800" },
          ],
        },
      },
      {
        h: "Por qué tu gasto puede subir distinto",
        paragraphs: [
          "El IPC nacional es un promedio de los hogares urbanos del país. Si gastás más que el promedio en alquiler, colegio o transporte, tu mes puede ir por otro lado. Para un contrato, además, vale el índice que nombra la cláusula, que puede ser otro o el de otro mes.",
        ],
      },
    ],
    follow: [
      { label: "Pasar el porcentaje al alquiler", to: "/alquiler" },
      { label: "Qué índice corresponde a tu contrato", to: "/guia/$slug", slug: "alquiler-y-sueldo" },
      { label: "Fuentes de la serie", to: "/legal" },
    ],
    sources: [SOURCES.ipc],
  },
  monotributo: {
    sections: [
      {
        h: "Cómo se elige la categoría",
        paragraphs: [
          "Se suma lo que facturaste en los últimos doce meses y se busca la primera categoría cuyo tope alcanza. Un mes flojo no te baja si el año fue bueno. El margen que ves es lo que todavía podés facturar sin pasar de letra por ingresos.",
        ],
        example: {
          title: "$18.000.000 facturados, cuadro desde el {{monoDesde}}",
          rows: [
            { label: "Categoría", value: "{{ejCat}}" },
            { label: "Tope", value: "${{ejTope}}" },
            { label: "Cuota servicios", value: "${{ejServicios}}" },
            { label: "Cuota venta de cosas", value: "${{ejBienes}}" },
          ],
        },
      },
      {
        h: "La facturación no es lo único",
        paragraphs: [
          "ARCA también mira la superficie del local, la energía eléctrica y los alquileres del año. Manda el dato que te deje en la categoría más alta. Si trabajás en un local, compará esos límites en la guía antes de dar por buena esta letra.",
        ],
      },
      {
        h: "Por qué tu cuota puede ser otra",
        paragraphs: ["La tabla muestra la cuota completa: impuesto, jubilación y obra social. La tuya puede cambiar si:"],
        items: [
          "Ya aportás por un empleo en relación de dependencia o estás exceptuado de alguna parte.",
          "Sumaste familiares a la obra social: se paga un aporte más por cada uno.",
          "Tenés deuda o un plan de pagos.",
        ],
      },
      {
        h: "Cuándo se cambia",
        paragraphs: [
          "La recategorización se hace en febrero y en agosto, hasta el día 5. Si seguís en la misma letra, no hay que hacer nada. Por encima del tope de la K ya no hay categoría siguiente y corresponde el régimen general.",
        ],
      },
    ],
    follow: [
      { label: "Los cuatro parámetros, con sus límites", to: "/guia/$slug", slug: "escala-monotributo" },
      { label: "Cómo recategorizarte", to: "/guia/$slug", slug: "recategorizacion" },
      { label: "Pasar la cuota a una tarifa por hora", to: "/freelance" },
    ],
    sources: [SOURCES.categorias, SOURCES.recategorizacion],
  },
  freelance: {
    sections: [
      {
        h: "Cómo sale la tarifa",
        paragraphs: [
          "Se suma lo que querés que te quede, la cuota del monotributo y los gastos fijos. Ese total se divide por las horas que de verdad cobrás. Las horas por semana se pasan a mes con 4,33, porque un año tiene 52 semanas y no 48.",
        ],
        example: {
          title: "Los valores iniciales de esta página",
          rows: [
            { label: "Neto + cuota + gastos", value: "$996.379" },
            { label: "35 h × 4,33 × 75%", value: "113,7 h facturables" },
            { label: "Tarifa hora", value: "cerca de $8.766" },
            { label: "Un proyecto de 40 h", value: "cerca de $350.600" },
          ],
        },
      },
      {
        h: "Las horas que nadie paga",
        paragraphs: [
          "Presupuestar, contestar mails, facturar y corregir también es trabajo. Si trabajás 35 horas por semana y un cuarto se va en eso, cobrás unas 114 horas por mes, no 151. Dejar ese porcentaje en cero da una tarifa más baja que no cubre el mes. Si no sabés cuánto es, anotá tus horas durante dos semanas.",
        ],
      },
      {
        h: "Lo que tenés que sumar vos",
        paragraphs: ["La tarifa no reserva nada para los meses en que no entra plata. Para cubrirlos, subí el neto que querés o bajá las horas. Tené en cuenta:"],
        items: [
          "Vacaciones, enfermedad y meses sin clientes.",
          "El equivalente a un aguinaldo, si venís de un empleo.",
          "Ingresos Brutos, si en tu provincia lo pagás aparte del monotributo.",
          "Una categoría más alta, si este trabajo te hace pasar de letra.",
        ],
      },
      {
        h: "De la hora al presupuesto",
        paragraphs: [
          "Al cliente le conviene ver un precio por proyecto, con qué incluye, qué no, plazo y cuántas correcciones entran. Contá también las reuniones: si no están en las horas del proyecto, las terminás regalando. El campo del dólar es opcional y usa la cotización que vos cargues.",
        ],
      },
    ],
    follow: [
      { label: "Sueldo o factura", to: "/guia/$slug", slug: "sueldo-o-factura" },
      { label: "Buscar tu categoría y tu cuota", to: "/monotributo" },
      { label: "Proyectar un precio congelado", to: "/inflacion" },
    ],
    sources: [SOURCES.categorias],
  },
  comparar: {
    sections: [
      {
        h: "Cómo se comparan",
        paragraphs: [
          "Cada bruto se pasa a neto con el 17% de aportes. Después se resta lo que gastás para ir a trabajar y el resultado se divide por las horas del mes.",
        ],
        example: {
          title: "Los valores iniciales",
          rows: [
            { label: "Oferta A, bruto $1.100.000", value: "neto $913.000" },
            { label: "A después de $80.000 de viaje", value: "$833.000" },
            { label: "Oferta B, bruto $1.300.000", value: "neto $1.079.000" },
            { label: "B después de $150.000 de viaje", value: "$929.000" },
          ],
        },
      },
      {
        h: "Más por hora o más por mes",
        paragraphs: [
          "En el ejemplo, la B deja $96.000 más por mes, pero pide 180 horas en lugar de 160. Por eso la A paga un poco mejor la hora: $5.206 contra $5.161. El cartel marca la que paga más por hora. Si lo que necesitás es llegar a fin de mes, mirá la diferencia mensual.",
        ],
      },
      {
        h: "Qué cargar",
        paragraphs: [
          "Poné las horas reales, no las del aviso, con las extras fijas adentro. En viaje y viandas va solo lo que sale de tu bolsillo: si te lo reintegran, no lo cargues.",
        ],
      },
      {
        h: "Qué mirar además del número",
        paragraphs: ["La cuenta no incluye todo lo que diferencia a dos trabajos:"],
        items: [
          "Ganancias, si una de las ofertas es alta.",
          "Bonos, comisiones y cada cuánto se ajusta el sueldo.",
          "Obra social o prepaga, y si cubre a tu familia.",
          "Tiempo de viaje y días de trabajo remoto.",
        ],
      },
    ],
    follow: [
      { label: "Comparar un sueldo con una factura", to: "/guia/$slug", slug: "sueldo-o-factura" },
      { label: "El detalle de los aportes", to: "/sueldo" },
      { label: "Horas extra", to: "/guia/$slug", slug: "horas-extra" },
    ],
  },
};
