import { SOURCES, type Source } from "./sources";

export type GuideSection = {
  h: string;
  paragraphs: string[];
  items?: string[];
};

type CalculatorPath =
  | "/sueldo"
  | "/aguinaldo"
  | "/alquiler"
  | "/inflacion"
  | "/monotributo"
  | "/freelance"
  | "/comparar";

export type Guide = {
  slug: string;
  title: string;
  dek: string;
  /** Minutos de lectura. Se calculan con el largo real del texto. */
  minutes: number;
  /** Fecha de publicación, AAAA-MM-DD. */
  published: string;
  /** Última revisión del contenido, AAAA-MM-DD. Actualizala cuando cambie el texto. */
  updated?: string;
  sections: GuideSection[];
  /** Documentos oficiales que respaldan la guía. */
  sources: Source[];
  calculator: { label: string; to: CalculatorPath };
  related: { label: string; slug: string }[];
};

const CALC = {
  sueldo: { label: "Abrir la calculadora de sueldo", to: "/sueldo" },
  aguinaldo: { label: "Abrir la calculadora de aguinaldo", to: "/aguinaldo" },
  alquiler: { label: "Abrir la calculadora de alquiler", to: "/alquiler" },
  monotributo: { label: "Abrir la calculadora de monotributo", to: "/monotributo" },
  freelance: { label: "Abrir la calculadora de tarifa", to: "/freelance" },
} satisfies Record<string, Guide["calculator"]>;

/** Las cifras que cambian mes a mes van como {{token}}: ver live-text.ts. */
const CONTENT: Omit<Guide, "minutes">[] = [
  {
    slug: "leer-el-recibo",
    title: "Cómo leer el recibo de sueldo, línea por línea",
    dek: "Un bruto de $1.200.000, los tres aportes y el neto. Después, qué cambia con un plus, el sindicato o un renglón que no esperabas.",
    published: "2026-11-07",
    updated: "2026-12-22",
    calculator: CALC.sueldo,
    related: [
      { label: "La base imponible", slug: "base-imponible" },
      { label: "Ganancias en el recibo", slug: "ganancias-cuarta" },
    ],
    sources: [SOURCES.jubilaciones, SOURCES.obrasSociales, SOURCES.lct],
    sections: [
      {
        h: "Los tres descuentos de casi todos los recibos",
        paragraphs: [
          "Del sueldo bruto salen tres aportes del trabajador. Con un bruto de $1.200.000 quedan así:",
        ],
        items: [
          "Jubilación, 11%: $132.000. Es tu aporte al sistema previsional.",
          "PAMI, 3%: $36.000. En el recibo suele figurar como INSSJP o Ley 19.032. Se descuenta aunque no uses PAMI.",
          "Obra social, 3%: $36.000. La diferencia por un plan superior de prepaga va en otro renglón.",
          "Total: $204.000, el 17%. En mano quedan $996.000.",
        ],
      },
      {
        h: "Cuando aparece un plus",
        paragraphs: [
          "Lo que importa es si el plus es remunerativo, es decir, si lleva aportes. Tomá un plus de $80.000 sobre el mismo sueldo. Si es no remunerativo, se suma entero después de los descuentos y el neto pasa a $1.076.000. Si es remunerativo, entra en el bruto: el 17% se calcula sobre $1.280.000 y el neto es $1.062.400.",
          "La diferencia son $13.600, el 17% del plus. Para saber cuál es el tuyo, mirá en qué columna del recibo está. Un presentismo, por ejemplo, suele llevar aportes, pero lo define el convenio y no el nombre.",
        ],
      },
      {
        h: "La cuota sindical",
        paragraphs: [
          "Si te descuentan sindicato, el porcentaje es el de tu gremio y se calcula sobre el bruto. Un 2% de $1.200.000 son $24.000, y el neto baja a $972.000. No hay un porcentaje nacional: usá el que figura en tu recibo.",
        ],
      },
      {
        h: "Si los números no cierran",
        paragraphs: ["Compará primero los tres aportes y después el neto. Según qué falle, la causa suele ser una de estas:"],
        items: [
          "Los aportes dan menos del 17% del bruto: hay un concepto no remunerativo, o el sueldo supera la base imponible máxima.",
          "Los aportes cierran, pero el neto es menor: buscá Ganancias, sindicato, un préstamo, un embargo o un adelanto.",
          "El neto es mayor: puede haber un no remunerativo, un reintegro o un ajuste de meses anteriores.",
        ],
      },
      {
        h: "Qué hacer si encontrás un error",
        paragraphs: [
          "Anotá el código y el importe del renglón, y pedí por escrito a Recursos Humanos o a quien liquida que te expliquen ese concepto. Guardá los recibos anteriores: comparar dos meses seguidos es la forma más rápida de ver qué cambió. Si no hay respuesta, el sindicato o un abogado laboralista pueden revisar la liquidación. Esta guía y la calculadora sirven para entender el recibo, no para reemplazarlo.",
        ],
      },
    ],
  },
  {
    slug: "base-imponible",
    title: "Qué es la base imponible y cuándo deja de crecer el descuento",
    dek: "Desde cierto sueldo, jubilación, PAMI y obra social dejan de calcularse sobre todo el bruto.",
    published: "2026-11-07",
    updated: "2026-12-22",
    calculator: CALC.sueldo,
    related: [
      { label: "Cómo leer el recibo", slug: "leer-el-recibo" },
      { label: "Ganancias en el recibo", slug: "ganancias-cuarta" },
    ],
    sources: [SOURCES.baseAnses, SOURCES.jubilaciones],
    sections: [
      {
        h: "La base no siempre es el bruto",
        paragraphs: [
          "La base imponible es el monto sobre el que se aplica el 17% de aportes. En la mayoría de los recibos coincide con el bruto. Se separan en dos casos: cuando hay conceptos no remunerativos, que no aportan, y cuando el sueldo supera un tope.",
          "Ese tope lo actualiza ANSES por resolución. En {{baseMes}}, el último valor cargado en este sitio, es de ${{baseMax}}.",
        ],
      },
      {
        h: "Un sueldo por encima del tope",
        paragraphs: [
          "Con un bruto de $6.000.000, el 17% no se calcula sobre los seis millones. Se calcula sobre el tope: son ${{aporteTope}} de aportes y quedan cerca de ${{netoAlto}} en mano, antes de Ganancias. Quien aplica el 17% a todo el sueldo descuenta unos ${{demasTope}} de más.",
          "Por encima del tope, cada peso extra de bruto ya no paga estos tres aportes. Eso no significa que llegue entero: en esos sueldos suele aparecer la retención de Ganancias, que tiene otra cuenta.",
        ],
      },
      {
        h: "Cómo saber qué base usó tu empleador",
        paragraphs: [
          "Dividí el descuento de jubilación por 0,11. Si la jubilación es de $132.000, la base fue $1.200.000. Si el resultado es menor que tu bruto, hubo un concepto que no aportó o se aplicó el tope del mes. Si te da distinto del tope que ves acá, fijate de qué mes es el recibo: el tope cambia y manda el del período liquidado.",
        ],
      },
    ],
  },
  {
    slug: "smvm",
    title: "Qué es el salario mínimo y qué no te garantiza",
    dek: "Cuánto es hoy, cuánto queda en mano y por qué tu convenio puede pagar más.",
    published: "2026-11-07",
    updated: "2026-12-22",
    calculator: CALC.sueldo,
    related: [
      { label: "Cómo leer el recibo", slug: "leer-el-recibo" },
      { label: "Alquiler y sueldo", slug: "alquiler-y-sueldo" },
    ],
    sources: [SOURCES.smvm, SOURCES.lct],
    sections: [
      {
        h: "Cuánto es",
        paragraphs: [
          "En {{mes}}, el salario mínimo, vital y móvil es de ${{smvm}} por mes para la jornada legal completa y de ${{horaSmvm}} por hora. Lo fija el Consejo Nacional del Empleo, la Productividad y el Salario Mínimo, y este sitio lo lee de la serie oficial.",
          "Es un valor bruto. Con el 17% de aportes, unos ${{smvmAportes}}, en mano quedan cerca de ${{smvmNeto}}.",
        ],
      },
      {
        h: "Cuándo un sueldo puede ser menor",
        paragraphs: ["Que un recibo esté por debajo del mínimo mensual no siempre es un error:"],
        items: [
          "Jornada reducida: el mínimo se calcula en proporción a las horas.",
          "Mes incompleto: si entraste el día 20, cobrás los días trabajados.",
          "Trabajo por hora: se compara contra el valor hora, no contra el mensual.",
        ],
      },
      {
        h: "Tu convenio puede estar por encima",
        paragraphs: [
          "El mínimo es un piso general. Si tu actividad tiene convenio colectivo, el básico de tu categoría suele ser más alto, y ese es el que corresponde. Este sitio no carga las escalas de cada gremio: buscá la tuya en el sindicato o pedila en el trabajo.",
          "Si trabajás jornada completa y el bruto no llega ni al mínimo ni al básico de convenio, pedí que te expliquen la liquidación por escrito.",
        ],
      },
    ],
  },
  {
    slug: "ganancias-cuarta",
    title: "Ganancias en el sueldo: qué se deduce y por qué acá no lo calculamos",
    dek: "Dos personas con el mismo bruto pueden tener retenciones distintas. Qué datos la cambian y dónde se informan.",
    published: "2026-11-07",
    updated: "2026-12-22",
    calculator: CALC.sueldo,
    related: [
      { label: "Cómo leer el recibo", slug: "leer-el-recibo" },
      { label: "La base imponible", slug: "base-imponible" },
    ],
    sources: [SOURCES.ganancias],
    sections: [
      {
        h: "No es un porcentaje fijo",
        paragraphs: [
          "Jubilación, PAMI y obra social son porcentajes parejos. Ganancias funciona de otra manera: se toma lo que ganás en el año, se restan las deducciones que te correspondan y, sobre lo que queda, se aplica una escala por tramos. Cada tramo paga su propio porcentaje. Llegar a un tramo más alto no hace que todo el sueldo pague esa tasa.",
          "El empleador retiene todos los meses un anticipo de ese impuesto anual. Por eso el importe puede cambiar de un mes a otro aunque el sueldo sea el mismo.",
        ],
      },
      {
        h: "Qué se puede restar",
        paragraphs: ["Los montos se actualizan y los publica ARCA. Los conceptos más comunes son:"],
        items: [
          "Mínimo no imponible y deducción especial, que se aplican a quien trabaja en relación de dependencia.",
          "Cargas de familia, como cónyuge e hijos, si cumplen los requisitos.",
          "Otros gastos admitidos, con topes que cambian según el período.",
        ],
      },
      {
        h: "Dónde se informa",
        paragraphs: [
          "Las deducciones se cargan con clave fiscal en SIRADIG, dentro de la página de ARCA, y de ahí las toma tu empleador. Si no informaste a un hijo, la retención se calcula como si no existiera. Al cargar un dato atrasado, la diferencia se corrige en los recibos siguientes o en la liquidación anual.",
        ],
      },
      {
        h: "Por qué la calculadora no lo resta",
        paragraphs: [
          "Para dar un número correcto harían falta tus deducciones, lo que cobraste en el año y la escala vigente. Un porcentaje a ojo acertaría en algún sueldo y fallaría en el de al lado. Por eso el neto de Caja Clara es antes de Ganancias, y lo dice en cada resultado.",
          "Si estás comparando ofertas altas, pedí el neto estimado por escrito. El impuesto puede acortar bastante la diferencia entre dos brutos, y el aguinaldo también puede tener retención.",
        ],
      },
    ],
  },
  {
    slug: "vacaciones",
    title: "Cuántos días de vacaciones corresponden por antigüedad",
    dek: "La escala de la ley, cómo se paga cada día y qué cambió en 2026 con la reforma laboral.",
    published: "2026-11-07",
    updated: "2026-12-22",
    calculator: CALC.aguinaldo,
    related: [
      { label: "Horas extra", slug: "horas-extra" },
      { label: "Sueldo o factura", slug: "sueldo-o-factura" },
    ],
    sources: [SOURCES.lct],
    sections: [
      {
        h: "La escala de la ley",
        paragraphs: [
          "El artículo 150 de la Ley de Contrato de Trabajo fija un mínimo de días corridos según la antigüedad que tengas al 31 de diciembre del año al que corresponden las vacaciones. La reforma laboral de 2026 (Ley 27.802) no cambió esta escala:",
        ],
        items: [
          "Hasta 5 años de antigüedad: 14 días corridos.",
          "Más de 5 y hasta 10 años: 21 días corridos.",
          "Más de 10 y hasta 20 años: 28 días corridos.",
          "Más de 20 años: 35 días corridos.",
        ],
      },
      {
        h: "Si entraste a mitad de año",
        paragraphs: [
          "Para tener el período completo hay que haber trabajado, como mínimo, la mitad de los días hábiles del año (artículo 151). Si no llegás, corresponde un día de descanso por cada 20 días de trabajo efectivo (artículo 153). Con 80 días trabajados, por ejemplo, son 4 días de vacaciones.",
        ],
      },
      {
        h: "Qué cambió en 2026",
        paragraphs: [
          "El artículo 154, con la redacción vigente, mantiene el período general entre el 1 de octubre y el 30 de abril, y suma margen para acordar:",
        ],
        items: [
          "Empleador y trabajador pueden acordar que las vacaciones se tomen fuera de ese período.",
          "También pueden acordar partirlas, siempre que cada tramo tenga 7 días o más.",
          "La fecha de inicio se avisa por escrito con al menos 30 días de anticipación, salvo que el convenio tenga otro sistema.",
          "Si no salen todos a la vez, a cada persona le tiene que tocar en temporada de verano al menos una vez cada tres años.",
        ],
      },
      {
        h: "Cuánto se paga cada día",
        paragraphs: [
          "Con sueldo mensual, el artículo 155 divide el sueldo por 25, no por 30. Un bruto de $1.200.000 da $48.000 por día: 14 días son $672.000 brutos. Ese importe reemplaza el sueldo de los días que no trabajás; no se suma entero al sueldo del mes. La diferencia a favor aparece porque el día de vacaciones se divide por 25.",
          "Si cobrás por día o por hora, se toma lo que te correspondía en la jornada anterior a salir. Si tenés comisiones u otros variables, se promedian. El pago tiene que estar hecho al empezar el descanso. Sobre ese bruto también se descuentan aportes, y tu convenio puede mejorar los días o la paga: en ese caso manda el convenio.",
        ],
      },
      {
        h: "El cruce con el aguinaldo y con facturar",
        paragraphs: [
          "La paga de vacaciones es remuneración. Si cae en el semestre, puede hacer que ese mes sea el más alto y empujar el aguinaldo. Antes de cargar el básico en la calculadora de aguinaldo, mirá el recibo de ese mes.",
          "Quien factura no tiene estos días pagos. Para comparar un sueldo con una tarifa, hay que subir el neto deseado o bajar las horas facturables del año.",
        ],
      },
    ],
  },
  {
    slug: "horas-extra",
    title: "Horas extra: cómo se pagan y qué es el banco de horas",
    dek: "El recargo del 50% y del 100%, un ejemplo hasta el neto y qué se puede acordar desde 2026.",
    published: "2026-11-21",
    updated: "2026-12-22",
    calculator: CALC.sueldo,
    related: [
      { label: "Cómo leer el recibo", slug: "leer-el-recibo" },
      { label: "Vacaciones", slug: "vacaciones" },
    ],
    sources: [SOURCES.lct],
    sections: [
      {
        h: "El recargo de la ley",
        paragraphs: ["El artículo 201 de la Ley de Contrato de Trabajo fija dos recargos sobre el salario habitual. Un convenio puede mejorarlos:"],
        items: [
          "50% en días comunes.",
          "100% los sábados después de las 13, los domingos y los feriados.",
        ],
      },
      {
        h: "Un ejemplo hasta el neto",
        paragraphs: [
          "Si tu hora común vale $4.000, una hora al 50% vale $6.000 y una al 100%, $8.000. Diez horas al 50% suman $60.000 brutos. Como llevan aportes, el 17% se lleva $10.200 y quedan $49.800, antes de Ganancias.",
          "Para sacar tu hora común hay que dividir el sueldo por las horas del mes, y ese divisor depende de tu jornada y de tu convenio. No uses uno cualquiera: con un sueldo de $1.200.000, dividir por 200 da $6.000 y dividir por 160 da $7.500. Miralo en un recibo donde ya te hayan pagado extras.",
        ],
      },
      {
        h: "Banco de horas: qué cambió en 2026",
        paragraphs: [
          "La Ley 27.802, publicada el 6 de marzo de 2026, dejó igual el recargo. Lo que cambió es el artículo 197 bis: ahora empleador y trabajador pueden acordar que las horas extra se compensen de otra forma, por ejemplo con un banco de horas o con francos. El acuerdo tiene condiciones:",
        ],
        items: [
          "Es voluntario y va por escrito.",
          "Tiene que decir que las horas extra son voluntarias, qué límites tienen y cómo funciona el sistema.",
          "Lleva un registro de horas trabajadas y horas a favor que las dos partes puedan controlar.",
          "Respeta los descansos mínimos. También lo puede pactar la representación sindical en la empresa.",
        ],
      },
      {
        h: "También mueven el aguinaldo",
        paragraphs: [
          "El aguinaldo se calcula sobre el mes más alto del semestre. Si en agosto hiciste muchas horas extra, ese puede ser el mes que cuente en diciembre, aunque después hayas vuelto al básico. En la calculadora de aguinaldo cargá ese bruto, con las extras incluidas.",
        ],
      },
    ],
  },
  {
    slug: "costo-empresa",
    title: "Cuánto le cuesta tu sueldo a la empresa",
    dek: "Las contribuciones patronales no salen de tu neto, pero explican por qué un sueldo y una factura no cuestan lo mismo.",
    published: "2026-11-21",
    updated: "2026-12-22",
    calculator: CALC.sueldo,
    related: [
      { label: "Sueldo o factura", slug: "sueldo-o-factura" },
      { label: "Cómo leer el recibo", slug: "leer-el-recibo" },
    ],
    sources: [SOURCES.contribuciones, SOURCES.obrasSociales],
    sections: [
      {
        h: "Qué paga la empresa además del bruto",
        paragraphs: ["Tus aportes se descuentan del bruto. Las contribuciones patronales, en cambio, se suman encima y las paga la empresa:"],
        items: [
          "Seguridad social: 18% para la mayoría de los empleadores privados. Sube al 20,40% en empresas de servicios o comercio cuyas ventas superan el límite de mediana tramo 2.",
          "Obra social: otro 6% de la remuneración.",
          "En total, entre 24% y 26,4% del bruto.",
        ],
      },
      {
        h: "El número sobre $1.200.000",
        paragraphs: [
          "Con un bruto de $1.200.000, las contribuciones van de $288.000 a $316.800. A la empresa ese sueldo le cuesta entre $1.488.000 y $1.516.800 por mes. A vos te llegan cerca de $996.000, antes de Ganancias.",
          "Aparte quedan la ART, el seguro de vida obligatorio, el aguinaldo y lo que agregue el convenio. También hay empresas con reducciones o regímenes especiales. Tomalo como un orden de magnitud, no como la liquidación de una empresa concreta.",
        ],
      },
      {
        h: "Para qué te sirve saberlo",
        paragraphs: [
          "Sirve al negociar un pase de empleo a factura, o al revés. Si te ofrecen facturar lo mismo que tu bruto, la empresa se ahorra las contribuciones y el aguinaldo, y vos pasás a pagar el monotributo y a cubrir vacaciones y licencias. Preguntá siempre si el número del que hablan es bruto, neto o costo total: son tres cifras distintas del mismo puesto.",
        ],
      },
    ],
  },
  {
    slug: "sueldo-o-factura",
    title: "Sueldo o factura: cómo comparar las dos ofertas",
    dek: "Un bruto en blanco y una factura por el mismo monto no dejan la misma plata. La cuenta anual, paso a paso.",
    published: "2026-11-07",
    updated: "2026-12-22",
    calculator: CALC.freelance,
    related: [
      { label: "El costo para la empresa", slug: "costo-empresa" },
      { label: "La escala del monotributo", slug: "escala-monotributo" },
    ],
    sources: [SOURCES.categorias, SOURCES.lct],
    sections: [
      {
        h: "Llevá todo a plata en mano por año",
        paragraphs: [
          "Un bruto de $1.200.000 deja cerca de $996.000 por mes. Con el aguinaldo, el año suma trece sueldos: unos $12.948.000 en mano, con vacaciones pagas incluidas y antes de Ganancias.",
          "Para empatar eso facturando, primero sacá los meses sin ingresos. Si te tomás un mes entre vacaciones, enfermedad y trabajo que no entra, quedan once meses para juntar la misma plata: cerca de $1.177.000 por mes. A eso sumale la cuota del monotributo, los gastos que antes ponía la empresa e Ingresos Brutos, si en tu provincia se paga aparte.",
        ],
      },
      {
        h: "Un ejemplo con cuota y gastos",
        paragraphs: [
          "Facturar unos $1.300.000 por mes durante once meses son $14.300.000 en el año. Con la escala del monotributo vigente desde el {{monoDesde}}, eso cae en la categoría {{facCat}}, con una cuota de servicios de ${{facCuota}} por mes. Con $40.000 mensuales de gastos, en el año quedan cerca de ${{facNeto}}. Es parecido al empleo, pero con una factura más alta que el bruto y sin nadie que pague una licencia.",
        ],
      },
      {
        h: "Lo que no entra en la cuenta",
        paragraphs: ["Si los dos números quedan cerca, decidí por esto:"],
        items: [
          "Estabilidad: el empleo tiene preaviso e indemnización; un cliente puede irse de un mes a otro.",
          "Dependencia: si vas a tener un solo cliente, horario fijo y jefe, eso se parece a un empleo. Consultalo antes de firmar.",
          "Cobertura: compará la obra social del empleo con la que te da el monotributo, sobre todo si tenés familia a cargo.",
          "Tiempo: presupuestar, facturar y cobrar también son horas de trabajo.",
        ],
      },
    ],
  },
  {
    slug: "escala-monotributo",
    title: "Monotributo: cómo saber tu categoría",
    dek: "No alcanza con mirar la facturación. Los cuatro parámetros, el límite de cada letra y un ejemplo.",
    published: "2026-11-07",
    updated: "2026-12-22",
    calculator: CALC.monotributo,
    related: [
      { label: "Recategorización", slug: "recategorizacion" },
      { label: "Sueldo o factura", slug: "sueldo-o-factura" },
    ],
    sources: [SOURCES.categorias],
    sections: [
      {
        h: "Manda el parámetro más alto",
        paragraphs: ["ARCA mira cuatro datos. Si uno te ubica en una letra más alta que los demás, esa es tu categoría:"],
        items: [
          "Ingresos brutos de los últimos doce meses.",
          "Superficie afectada a la actividad. No se considera en localidades de hasta 40.000 habitantes, salvo excepciones que fija ARCA.",
          "Energía eléctrica consumida en el año.",
          "Alquileres devengados en el año, si alquilás un local u oficina.",
        ],
      },
      {
        h: "Superficie y energía por categoría",
        paragraphs: ["La calculadora usa solo la facturación. Si tenés local, compará también con estos límites:"],
        items: [
          "A: 30 m² y 3.330 kWh.",
          "B: 45 m² y 5.000 kWh.",
          "C: 60 m² y 6.700 kWh.",
          "D: 85 m² y 10.000 kWh.",
          "E: 110 m² y 13.000 kWh.",
          "F: 150 m² y 16.500 kWh.",
          "G a K: 200 m² y 20.000 kWh.",
        ],
      },
      {
        h: "Un ejemplo",
        paragraphs: [
          "Con $18.000.000 facturados en doce meses y la escala vigente desde el {{monoDesde}}, por ingresos corresponde la categoría {{ejCat}}, que llega hasta ${{ejTope}}. La cuota es de ${{ejServicios}} si prestás servicios y de ${{ejBienes}} si vendés cosas. Si para eso usás un local de 100 m², la superficie te lleva a la E y la cuota pasa a ser la de esa letra.",
        ],
      },
      {
        h: "Qué incluye la cuota",
        paragraphs: [
          "La cuota suma tres partes: el impuesto, el aporte jubilatorio y la obra social. Por eso no todos pagan el total de la tabla. Quien ya aporta por un empleo en relación de dependencia, por ejemplo, puede quedar exceptuado de las dos últimas. En cambio, por cada familiar que sumes a la obra social se paga otra vez ese aporte.",
          "En las letras altas, la diferencia entre servicios y venta de cosas es grande. En la K, la cuota es de ${{kServicios}} para servicios y de ${{kBienes}} para venta de cosas. No se elige la que conviene: depende de lo que facturás.",
        ],
      },
      {
        h: "Si te pasás de la K",
        paragraphs: [
          "Por encima de ${{kTope}} en doce meses ya no hay categoría siguiente: corresponde el régimen general, con IVA y Ganancias. Si estás cerca, hablalo con un contador antes de tomar el próximo trabajo grande, porque cambia el precio que tenés que pasar.",
        ],
      },
    ],
  },
  {
    slug: "recategorizacion",
    title: "Recategorización del monotributo: cuándo y cómo",
    dek: "Se hace en febrero y en agosto, hasta el día 5. Qué juntar, cuándo no hay que hacer nada y qué pasa si no la hacés.",
    published: "2026-11-07",
    updated: "2026-12-22",
    calculator: CALC.monotributo,
    related: [
      { label: "Cómo saber tu categoría", slug: "escala-monotributo" },
      { label: "Sueldo o factura", slug: "sueldo-o-factura" },
    ],
    sources: [SOURCES.recategorizacion, SOURCES.categorias],
    sections: [
      {
        h: "Las dos fechas del año",
        paragraphs: [
          "La recategorización se hace dos veces por año, en febrero y en agosto, hasta el día 5. Cada vez se miran los últimos doce meses: ingresos, alquileres, energía y superficie. ARCA a veces mueve el vencimiento, así que confirmá la fecha en su página.",
        ],
      },
      {
        h: "Cuándo no hay que hacer nada",
        paragraphs: ["No todos tienen que hacer el trámite. ARCA no te pide ninguna acción si:"],
        items: [
          "Seguís en la misma categoría. Si no hacés nada, el sistema entiende que no hubo cambios.",
          "Tenés menos de seis meses de actividad.",
        ],
      },
      {
        h: "Cómo se hace",
        paragraphs: [
          "Entrá con clave fiscal al portal Monotributo y elegí la recategorización. El sistema muestra lo que facturaste en el año. Tené a mano, además, lo que pagaste de alquiler, los kWh de las facturas de luz y los metros del lugar de trabajo. Se puede subir o bajar de categoría.",
        ],
      },
      {
        h: "Si no la hacés",
        paragraphs: [
          "ARCA puede recategorizarte de oficio cuando tus compras, gastos o acreditaciones bancarias superan el límite de ingresos de tu categoría. El aviso llega al Domicilio Fiscal Electrónico y se puede apelar dentro de los 15 días de recibido.",
        ],
      },
      {
        h: "Hacé la cuenta antes",
        paragraphs: [
          "En enero o en julio, sumá los comprobantes de doce meses y mirá cuánto te falta para el tope. Con $18.000.000 facturados estás en la {{ejCat}} y te quedan ${{ejMargen}} de margen. Si ya sabés que vas a subir, pasá la cuota nueva a tu tarifa ahora y no cuando llegue el primer débito.",
        ],
      },
    ],
  },
  {
    slug: "alquiler-y-sueldo",
    title: "Alquiler y sueldo: cuánto pesa y cómo se calcula el aumento",
    dek: "La cuenta con expensas, qué índice usar y un orden para el día en que toca ajustar.",
    published: "2026-11-07",
    updated: "2026-12-22",
    calculator: CALC.alquiler,
    related: [
      { label: "Cómo leer el recibo", slug: "leer-el-recibo" },
      { label: "El salario mínimo", slug: "smvm" },
    ],
    sources: [SOURCES.ipc],
    sections: [
      {
        h: "Contra el neto y con todo adentro",
        paragraphs: [
          "Un alquiler de $450.000 es el 37,5% de un bruto de $1.200.000, pero el 45,2% de los $996.000 que llegan a la mano. La segunda cuenta es la que sirve. Si tenés Ganancias, un préstamo u otro descuento, usá lo que de verdad te depositan.",
          "Sumá también lo que pagás todos los meses por vivir ahí. Con un aumento del 10%, ese alquiler pasa a $495.000: el 49,7% del neto. Con $80.000 de expensas, el costo es de $575.000 y el peso sube al 57,7%.",
        ],
      },
      {
        h: "El 30% es una referencia, no una ley",
        paragraphs: [
          "Se suele decir que la vivienda no debería pasar del 30% del ingreso. En este ejemplo serían $298.800. Es una regla de presupuesto, no una norma, y en muchas ciudades cuesta cumplirla. Usala para ver cuánto te queda para comida, transporte y salud antes de firmar.",
          "Si pagan entre dos, compará el total con la suma de los dos netos, o tu parte con tu neto. Mezclar las dos cuentas da un número que no describe a nadie.",
        ],
      },
      {
        h: "Qué índice corresponde",
        paragraphs: [
          "El aumento sale de tu contrato, no de la noticia del mes. La cláusula dice qué índice se usa, cada cuánto se ajusta y qué meses se toman. Puede ser el IPC, el ICL, Casa Propia u otro, y cada uno se publica en un lugar distinto.",
          "Si el contrato acumula varios meses, los porcentajes no se suman: se encadenan. Tres meses de 2% dan 6,12%, no 6%. Doce meses de 2% dan 26,8%, no 24%. Para el IPC, la calculadora de inflación compara dos meses ya publicados y te da el porcentaje exacto.",
        ],
      },
      {
        h: "El día del aumento, en orden",
        paragraphs: ["Con el contrato a mano, son cuatro pasos:"],
        items: [
          "Leé qué índice nombra la cláusula y entre qué meses se calcula.",
          "Buscá ese dato en la página del organismo que lo publica.",
          "Aplicá el porcentaje solo al alquiler. Las expensas suben por su cuenta.",
          "Sumá las expensas al resultado y comparalo con tu neto.",
        ],
      },
    ],
  },
];

function readingMinutes(sections: GuideSection[]) {
  const text = sections.flatMap((s) => [s.h, ...s.paragraphs, ...(s.items ?? [])]).join(" ");
  return Math.max(1, Math.round(text.split(/\s+/).length / 200));
}

export const GUIDES: Guide[] = CONTENT.map((guide) => ({
  ...guide,
  minutes: readingMinutes(guide.sections),
}));

/** Guías que se unieron a otra página. La dirección vieja redirige con un 301. */
export const MOVED_GUIDES: Record<string, string> = {
  "aguinaldo-sac": "/aguinaldo",
  "leer-el-ipc": "/inflacion",
  "cuanto-cobrar": "/freelance",
  "liquidacion-de-sueldo": "/guia/leer-el-recibo",
  "deducciones-ganancias": "/guia/ganancias-cuarta",
  "monotributo-en-la-practica": "/guia/escala-monotributo",
  "expensas-y-servicios": "/guia/alquiler-y-sueldo",
  "indices-del-contrato": "/guia/alquiler-y-sueldo",
};

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((guide) => guide.slug === slug);
}
