import type { Follow, ProseSection } from "@/components/reading";
import { TOOL_EXTRA } from "./tool-long";

export const TOOL_COPY: Record<string, { sections: ProseSection[]; follow: Follow[] }> = {
  sueldo: {
    sections: [
      {
        h: "Del bruto a la mano, paso a paso",
        paragraphs: [
          "El sueldo bruto es la remuneración antes de los aportes del trabajador. En el régimen general se retienen tres conceptos sobre esa base: 11% de jubilación (SIPA), 3% al INSSJP, que en el recibo figura como PAMI, y 3% de obra social. Son 17 puntos. Caja Clara aplica esos tres porcentajes y, si lo pedís, la cuota sindical que indiques.",
          "Un no remunerativo —presentismo u otro ítem que en tu recibo no aporta— se suma después de los descuentos. No entra en la base. Si no estás seguro de que el concepto sea no remunerativo, dejalo en cero: meterlo ahí infla el neto.",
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
        h: "El tope de la base imponible",
        paragraphs: [
          "Los tres aportes no se calculan sobre un bruto infinito. Hay una base imponible máxima. En la referencia de {{baseMes}} que muestra el sitio, ese tope es ${{baseMax}}. Si cobrás más, jubilación, PAMI y obra social se calculan sobre el tope, no sobre todo el sueldo. El resto llega sin ese 17%.",
          "La base no sale de una serie automática, a diferencia del salario mínimo. Es una referencia publicada para el mes. Si tu recibo usa otro tope, manda el recibo. Un bruto de $6.000.000, con este tope, aporta alrededor de ${{aporteTope}} y deja cerca de ${{netoAlto}} en mano, antes de Ganancias y de cualquier otro descuento.",
        ],
      },
      {
        h: "Lo que esta cuenta deja afuera",
        paragraphs: [
          "No calcula Impuesto a las Ganancias de cuarta categoría. Si el recibo tiene esa retención, el depósito es menor. Tampoco entran embargos, cuotas de préstamos, adelantos ni un descuento de convenio que no sea la cuota sindical que cargaste.",
          "Las contribuciones patronales las paga la empresa encima del bruto. Según actividad y tamaño andan cerca del 18% o del 20,40%. Sobre $1.200.000, el costo empresa ronda $1.416.000 o $1.444.800. Ese dinero no sale de tu neto. Sirve para comparar una oferta en relación de dependencia con facturar por tu cuenta: el freelance no tiene a nadie poniendo esa parte.",
        ],
      },
      {
        h: "Cómo contrastarlo con el recibo",
        paragraphs: [
          "Buscá la remuneración bruta, la columna de descuentos y el neto. Si jubilación, PAMI y obra social no dan 11, 3 y 3 sobre el bruto, puede ser el tope, un concepto no remunerativo o un código del convenio. La calculadora sirve para leer una oferta y entender el esquema. El recibo de tu empleador es el documento.",
        ],
      },
    ],
    follow: [
      { label: "Cómo leer el recibo", to: "/guia/$slug", slug: "leer-el-recibo" },
      { label: "La base imponible, con más detalle", to: "/guia/$slug", slug: "base-imponible" },
      { label: "Por qué no calculamos Ganancias", to: "/guia/$slug", slug: "ganancias-cuarta" },
      { label: "Comparar dos ofertas", to: "/comparar" },
    ],
  },
  aguinaldo: {
    sections: [
      {
        h: "Qué semestre y qué sueldo",
        paragraphs: [
          "El sueldo anual complementario se paga en dos mitades. La de junio mira lo devengado de enero a junio. La de diciembre, de julio a diciembre. La base legal es la mayor remuneración mensual del semestre, y el aguinaldo bruto es la mitad de esa cifra. No es el promedio y no es el sueldo de este mes si en el semestre hubo uno más alto, por un retroactivo o por horas extra.",
          "Si trabajaste el semestre completo, no hay prorrateo. Si no, la mitad se multiplica por el tiempo trabajado sobre el semestre. La calculadora usa meses enteros sobre seis. Si entraste un 10 de marzo, la cuenta fina del recibo es por días, no por «cuatro meses» redondos. El resultado de acá es una estimación para planear, no la liquidación.",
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
        h: "El recibo de aguinaldo también aporta",
        paragraphs: [
          "Sobre el SAC bruto se retienen los mismos aportes del trabajador que sobre un sueldo: 11% de jubilación, 3% de PAMI y 3% de obra social, dentro de la base imponible. Por eso el depósito no es «la mejor remuneración dividida dos». La calculadora no descuenta cuota sindical ni Impuesto a las Ganancias. Si junio o diciembre traen esa retención, vas a cobrar menos.",
          "Cargá la mejor remuneración del semestre, no el básico si hubo un plus que también cuenta. Si el empleador ya adelantó una parte, el recibo manda y esta cuenta va a quedar alta.",
        ],
      },
    ],
    follow: [
      { label: "Guía del SAC", to: "/guia/$slug", slug: "aguinaldo-sac" },
      { label: "Volver al sueldo del mes", to: "/sueldo" },
      { label: "Vacaciones y antigüedad", to: "/guia/$slug", slug: "vacaciones" },
    ],
  },
  alquiler: {
    sections: [
      {
        h: "Medilo contra el neto",
        paragraphs: [
          "El contrato habla de un monto. Tu vida habla del dinero que llega. Si comparás el alquiler con el bruto, el porcentaje miente para abajo: el 17% de aportes ya se fue antes de pagar el alquiler. Cargá el neto de la calculadora de sueldo, o el número que de verdad se deposita si tu recibo tiene Ganancias u otros descuentos.",
          "El 30% del neto es una regla vieja de presupuesto familiar, no un artículo de la ley de alquileres. Por debajo suele haber aire para comida, transporte y salud. Arriba del 40% el resto queda apretado en casi cualquier ciudad. No es un veredicto para firmar o no firmar: es una alarma antes de comprometer el mes.",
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
        h: "El porcentaje del contrato lo ponés vos",
        paragraphs: [
          "Esta página no busca el índice de tu contrato. Si el ajuste dice IPC, Casa Propia, ICL u otro, el número que corresponde es el que publique ese índice en la fecha de tu cláusula. Podés mirar el ritmo reciente del IPC nacional en la calculadora de inflación y escribir acá ese porcentaje, sabiendo que tu cláusula puede usar otro índice o el IPC de un mes puntual, no el promedio que te quede cómodo.",
          "Un aumento chico y frecuente no se siente igual que el mismo porcentaje una vez por año. Si el alquiler se ajusta y el sueldo no, el peso sobre el neto sube aunque no te mudes. Para ver esa repetición, la proyección de inflación aplica el ritmo mes a mes, en compuesto.",
        ],
      },
    ],
    follow: [
      { label: "Alquiler y sueldo, la guía", to: "/guia/$slug", slug: "alquiler-y-sueldo" },
      { label: "Leer el IPC", to: "/guia/$slug", slug: "leer-el-ipc" },
      { label: "Proyectar el monto", to: "/inflacion" },
    ],
  },
  inflacion: {
    sections: [
      {
        h: "Variación mensual e índice no son lo mismo",
        paragraphs: [
          "El IPC nivel general es un número índice. Con la base de diciembre de 2016, ese mes vale 100. Si el índice pasa de 100 a 102, los precios que mide el INDEC subieron 2% en el mes. La variación es (índice de este mes − índice del mes anterior) / índice del mes anterior. Caja Clara no inventa el índice ni lo suaviza: la serie sale de la publicación oficial.",
          "La proyección de arriba no pronostica. Toma un ritmo mensual que vos podés cambiar y lo repite. El último dato publicado no es una promesa del mes que viene. Sirve para una pregunta concreta: si este ritmo siguiera, cuánta plata haría falta para comprar lo mismo.",
        ],
      },
      {
        h: "Por qué no se suman los porcentajes",
        paragraphs: [
          "Doce meses al 2% no son 24%. Cada mes el aumento se aplica sobre el monto ya aumentado. Es interés compuesto: 1,02 elevado a la 12 da cerca de 1,268. Cien mil pesos de hoy, a ese ritmo parejo, piden alrededor de $126.800 dentro de un año para comprar lo mismo. La otra línea de la cuenta es la inversa: si el monto queda congelado, su poder de compra cae.",
          "El IPC nacional pondera una canasta de hogares urbanos de todo el país. Si tu gasto fuerte es el alquiler y el contrato se ajusta por otro índice, tu mes no tiene por qué dar el mismo porcentaje. La herramienta de fechas de más abajo convierte un monto entre dos meses publicados, sin suponer un ritmo futuro.",
        ],
        example: {
          title: "2% mensual, parejo, durante 12 meses",
          rows: [
            { label: "Suma simple", value: "24%" },
            { label: "Compuesto", value: "cerca de 26,8%" },
            { label: "$100.000 pasan a valer, en poder de compra", value: "cerca de $78.800" },
            { label: "Para comprar lo mismo", value: "cerca de $126.800" },
          ],
        },
      },
    ],
    follow: [
      { label: "Cómo leer el IPC", to: "/guia/$slug", slug: "leer-el-ipc" },
      { label: "Pasar el porcentaje al alquiler", to: "/alquiler" },
      { label: "Fuentes de la serie", to: "/legal" },
    ],
  },
  monotributo: {
    sections: [
      {
        h: "La categoría sale de doce meses, no de este mes",
        paragraphs: [
          "El monotributo encuadra por los ingresos brutos de los últimos doce meses, entre otros parámetros. Un mes flojo no baja la categoría si el año fue alto. Un buen trimestre puede empujarte aunque ahora estés sin trabajo. La calculadora busca el primer tope de la tabla que alcanza para cubrir lo que cargaste.",
          "Esta cuenta mira solo la facturación. ARCA también puede mirar la superficie afectada, la energía eléctrica consumida y los alquileres devengados. Manda el parámetro que te deje en la categoría más alta. Si tenés un local, la categoría de la tabla puede no ser la tuya.",
        ],
        example: {
          title: "$18.000.000 facturados, cuadro desde el 1/08/2026",
          rows: [
            { label: "Categoría", value: "C" },
            { label: "Tope de la C", value: "$24.670.494" },
            { label: "Cuota servicios", value: "$66.020,12" },
            { label: "Cuota venta de cosas", value: "$64.530,58" },
          ],
        },
      },
      {
        h: "Servicios y bienes no pagan siempre igual",
        paragraphs: [
          "En las categorías A y B la cuota de servicios y la de venta de cosas coinciden. Desde la C se separan: prestar servicios paga más que vender bienes en la misma letra. La cuota de la tabla es la integral publicada, con impuesto, obra social y aporte previsional. Si estás exceptuado de alguno, vas a pagar menos que el número de acá. Si tenés deuda, vas a pagar más. La calculadora no entra a tu cuenta corriente de ARCA.",
          "Pasar el tope de la K deja el monotributo. Ahí el problema no es la cuota del mes: es el régimen. Por eso el resultado dice responsable inscripto en lugar de inventar una letra L. Los topes y las cuotas se actualizan dos veces por año. El cuadro de esta página es el vigente desde el 1 de agosto de 2026, leído de la publicación de ARCA, con un respaldo si esa página no responde.",
        ],
      },
    ],
    follow: [
      { label: "Qué mira el monotributo además de la cuota", to: "/guia/$slug", slug: "monotributo-en-la-practica" },
      { label: "Cuándo recategorizar", to: "/guia/$slug", slug: "recategorizacion" },
      { label: "Pasar la cuota a una tarifa por hora", to: "/freelance" },
    ],
  },
  freelance: {
    sections: [
      {
        h: "La tarifa sale de las horas que se cobran",
        paragraphs: [
          "La cuenta suma tres cosas: el neto que querés en el banco, la cuota del monotributo y los gastos fijos del mes (herramientas, internet, contador). Ese total hay que juntarlo solo con las horas facturables. Las horas de la semana se pasan a mes con 4,33 semanas, y se les resta el porcentaje que no se cobra: mails, presupuestos, reuniones, arreglos.",
          "Cobrar las 40 horas de la semana es la forma más común de terminar ganando menos que en relación de dependencia. Esas horas existen, pero el cliente no las paga. Si el porcentaje no cobrado está en cero, la tarifa queda linda y el mes no cierra.",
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
        h: "Lo que una hora no cubre",
        paragraphs: [
          "La tarifa de arriba no reserva vacaciones, enfermedad ni un mes sin clientes, salvo que los hayas metido en el neto o en los gastos. Un empleo suma aguinaldo y vacaciones pagas. Para acercarte a eso, el año del freelance tiene que rendir más que doce meses del neto deseado. La comparación completa está en la guía de sueldo contra factura.",
          "El dólar es opcional y es el que uses con ese cliente: oficial, MEP o el pactado. Caja Clara no trae una cotización. La cuota conviene sacarla de la calculadora de monotributo con tu facturación de doce meses, no con la categoría que te gustaría pagar.",
        ],
      },
    ],
    follow: [
      { label: "Cuánto cobrar por hora", to: "/guia/$slug", slug: "cuanto-cobrar" },
      { label: "Sueldo o factura", to: "/guia/$slug", slug: "sueldo-o-factura" },
      { label: "Categoría y cuota", to: "/monotributo" },
    ],
  },
  comparar: {
    sections: [
      {
        h: "Primero el neto, después el viaje",
        paragraphs: [
          "Un bruto más alto puede dejar menos plata si el viaje se come la diferencia o si las horas son muchas más. Cada oferta se pasa a neto con los mismos aportes de la calculadora de sueldo (11% + 3% + 3%, sin sindicato y sin Ganancias). A ese neto se le resta lo que gastás para ir y no te reintegran. El resultado se divide por las horas del mes.",
          "La hora es la que decide cuando las jornadas no son iguales. La diferencia en el bolsillo es la que decide cuando lo que te importa es llegar a fin de mes, aunque una hora salga un poco menos.",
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
        h: "Lo que las dos ofertas esconden",
        paragraphs: [
          "Ninguna de las dos columnas suma aguinaldo, vacaciones, obra social mejor o peor, ni un bono. Tampoco resta Ganancias: si una oferta entra en el impuesto y la otra no, el neto real se separa más que acá. El costo empresa ni aparece, porque no es plata tuya.",
          "Cargá las horas de tu semana real, no las del aviso. Una hora extra fija y un colectivo más caro cambian el ganador. Si estás comparando contra facturar, esta página no alcanza: ahí hay cuota, horas que no se cobran y meses flojos. Eso está en la tarifa por hora.",
        ],
      },
    ],
    follow: [
      { label: "Sueldo o factura", to: "/guia/$slug", slug: "sueldo-o-factura" },
      { label: "El detalle de los aportes", to: "/sueldo" },
      { label: "Tarifa por hora", to: "/freelance" },
    ],
  },
};

for (const [key, extra] of Object.entries(TOOL_EXTRA)) {
  const page = TOOL_COPY[key];
  if (page) page.sections.push(...extra);
}
