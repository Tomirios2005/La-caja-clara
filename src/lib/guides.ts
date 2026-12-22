export type GuideSection = {
  h: string;
  paragraphs: string[];
  items?: string[];
};

import { GUIDE_TAILS } from "./guide-tails";
import { EXTRA_GUIDE_SECTIONS, MORE_CALCULATORS, NEW_GUIDES } from "./guides-more";

const LCT = {
  label: "Ley de Contrato de Trabajo 20.744, texto actualizado (argentina.gob.ar)",
  href: "https://www.argentina.gob.ar/normativa/nacional/ley-20744-25552/actualizacion",
};

export type Guide = {
  slug: string;
  title: string;
  dek: string;
  minutes: number;
  /** Fecha de publicación, AAAA-MM-DD. */
  published?: string;
  /** Última revisión del contenido, AAAA-MM-DD. Actualizala cuando cambie el texto. */
  updated?: string;
  sections: GuideSection[];
  /** Documentos oficiales que respaldan la guía. */
  sources?: { label: string; href: string }[];
  related: { label: string; slug: string }[];
};

export const GUIDES: Guide[] = [
  {
    slug: "leer-el-recibo",
    title: "Cómo leer el recibo sin que te mareen los porcentajes",
    dek: "Jubilación, PAMI y obra social no son lo mismo, y el neto no es el bruto menos un número redondo.",
    minutes: 8,
    related: [
      { label: "La base imponible", slug: "base-imponible" },
      { label: "Ganancias en el recibo", slug: "ganancias-cuarta" },
    ],
    sections: [
      {
        h: "El bruto no es lo que llega",
        paragraphs: [
          "El sueldo bruto es la base antes de descuentos. Sobre esa base, con un tope que se actualiza, el empleador retiene aportes del trabajador. Lo que ves en la cuenta es el neto: bruto menos esos aportes, más conceptos que a veces no aportan, menos otros descuentos del convenio.",
          "En la práctica más común el trabajador aporta 11% a la jubilación (SIPA), 3% al INSSJP (PAMI) y 3% a la obra social. Son 17 puntos. Sobre un bruto de $1.200.000, si no te pasaste de la base imponible máxima, eso son $204.000. Quedan $996.000. La calculadora de sueldo hace esa cuenta y deja cada renglón separado, para que puedas buscarlos en el recibo.",
        ],
      },
      {
        h: "Tres descuentos que se parecen y no son lo mismo",
        paragraphs: [
          "La jubilación es tu aporte al sistema previsional. No es la contribución que pone la empresa encima del bruto. PAMI (INSSJP) es otro 3%, aunque no uses esa obra social para atenderte. La obra social es el tercer 3%: es el aporte al agente de salud, no la cuota de una prepaga que a veces se descuenta aparte por un plan superador.",
          "Si en el recibo los tres porcentajes no cierran sobre el bruto, las causas habituales son estas.",
        ],
        items: [
          "El sueldo superó la base imponible máxima y los aportes se calcularon sobre el tope.",
          "Hay un concepto no remunerativo: suma al neto y no entra en la base.",
          "El convenio descuenta cuota sindical, seguro o un plus con otro código.",
          "Hay retención de Ganancias, que no forma parte del 17%.",
        ],
      },
      {
        h: "Qué no sale de tu bolsillo",
        paragraphs: [
          "Las contribuciones patronales las paga la empresa encima del bruto. Según la actividad y el tamaño, andan cerca del 18% o del 20,40%. No te las descuentan, pero importan si estás comparando un sueldo con facturar por tu cuenta: el freelance no tiene a nadie poniendo esa parte. Sobre $1.200.000 de bruto, esa parte patronal ronda entre $216.000 y $244.800, además de tu sueldo.",
          "La cuota sindical, si estás afiliado, es otro descuento. No es una ley nacional con un porcentaje único: depende del gremio. En Caja Clara podés prenderla y poner el porcentaje que figura en tu recibo. Si no estás afiliado, dejala apagada. Inventar un 2% «porque es lo usual» ensucia la comparación.",
        ],
      },
      {
        h: "Cómo usar el recibo junto con la calculadora",
        paragraphs: [
          "Anotá el bruto, el neto y cada descuento con su código. Cargá el bruto en la calculadora. Si los tres aportes coinciden y el neto no, la diferencia está en otro renglón: Ganancias, sindicato, préstamo, embargo. Esa diferencia es lo que la calculadora te está diciendo que no mira.",
          "No reemplaza asignaciones familiares ni una liquidación final. Sirve para entender el esquema antes de aceptar una oferta y para no discutir un neto que en realidad es un bruto. Si el número del sitio y el del recibo no coinciden, prevalece el recibo.",
        ],
      },
    ],
  },
  {
    slug: "base-imponible",
    title: "Qué es la base imponible y cuándo deja de crecer el descuento",
    dek: "A partir de un tope, jubilación, PAMI y obra social ya no se calculan sobre todo el bruto.",
    minutes: 7,
    related: [
      { label: "Cómo leer el recibo", slug: "leer-el-recibo" },
      { label: "El salario mínimo", slug: "smvm" },
    ],
    sections: [
      {
        h: "Base y bruto no siempre coinciden",
        paragraphs: [
          "La base imponible de los aportes del trabajador es la remuneración sobre la que se aplican jubilación, PAMI y obra social. En la mayoría de los recibos coincide con el bruto. Deja de coincidir en dos casos: cuando hay conceptos que no aportan, y cuando el bruto supera el tope máximo.",
          "El tope existe para que el descuento no crezca sin límite. Por encima, cada peso extra de bruto llega casi entero a la mano, en lo que a estos tres aportes se refiere. Ganancias, si corresponde, sigue su propia cuenta y puede comerse justo esa parte.",
        ],
      },
      {
        h: "Un ejemplo por encima del tope",
        paragraphs: [
          "La referencia de {{baseMes}} que usa Caja Clara es una base máxima de ${{baseMax}}. No sale de una serie que se refresque sola: es el valor publicado para ese mes. Si la calculadora de sueldo muestra otro número, usá ese.",
          "Con un bruto de $6.000.000, el 17% no se aplica sobre seis millones. Se aplica sobre el tope: alrededor de ${{aporteTope}} de aportes. El neto estimado, sin sindicato y sin Ganancias, queda cerca de ${{netoAlto}}. Si alguien te dice que «de seis millones te sacan el 17% entero», está descontando unos ${{demasTope}} de más.",
        ],
      },
      {
        h: "Lo no remunerativo",
        paragraphs: [
          "Un ítem no remunerativo se cobra y, en el esquema habitual, no integra la base de aportes ni la de contribuciones. Por eso la calculadora lo suma al final. El error frecuente es cargar como no remunerativo un plus que en el convenio sí aporta. El síntoma en el recibo es simple: si ese código tiene descuento de jubilación al lado, no era no remunerativo.",
          "Tampoco conviene usar el casillero para «hacer que cierre» con el depósito. Si no cierra, hay otro descuento. Esconderlo adentro de un no remunerativo te deja una estimación que no vas a poder explicar.",
        ],
      },
    ],
  },
  {
    slug: "smvm",
    title: "Qué es el salario mínimo y qué no te garantiza",
    dek: "Es un piso legal para el trabajo registrado, no el sueldo de tu convenio ni el neto que te depositan.",
    minutes: 6,
    related: [
      { label: "La base imponible", slug: "base-imponible" },
      { label: "Cómo leer el recibo", slug: "leer-el-recibo" },
    ],
    sections: [
      {
        h: "Un piso, no una oferta",
        paragraphs: [
          "El salario mínimo, vital y móvil es el piso que fija el Consejo Nacional del Empleo, la Productividad y el Salario Mínimo, Vital y Móvil para los trabajadores registrados comprendidos en la ley de contrato de trabajo. Caja Clara lo lee de la serie oficial de la Secretaría de Trabajo. En la referencia de {{mes}} es ${{smvm}} por mes y ${{horaSmvm}} la hora. Si la calculadora muestra otro valor, es porque la serie ya publicó uno nuevo: usá el de la pantalla.",
          "Tu convenio puede pagar más. El SMVM no reemplaza la escala del gremio. Si el básico de convenio está por encima, el que manda para tu categoría es el convenio. Si una oferta está por debajo del mínimo y es un empleo de jornada completa registrado, la calculadora lo marca para que lo veas antes de discutir el neto.",
        ],
      },
      {
        h: "Por qué a veces un recibo legal queda debajo",
        paragraphs: [
          "Jornada parcial, un mes de alta a mitad de período o un jornal con horas que no llegan a la mensualización pueden dejar un bruto menor que el SMVM mensual sin que eso, por sí solo, diga que el empleo está mal liquidado. La alerta del sitio es una comparación contra el mínimo mensual de jornada completa. No es un dictamen.",
          "El mínimo es bruto, no neto. Después se le aplican los mismos aportes. Un SMVM de ${{smvm}} deja cerca de ${{smvmNeto}} en mano con el 17%, antes de otros descuentos. Comparar el mínimo contra un alquiler usando el bruto es el mismo error de siempre: el porcentaje queda corto.",
        ],
      },
    ],
  },
  {
    slug: "ganancias-cuarta",
    title: "Por qué el recibo puede traer Ganancias y esta cuenta no",
    dek: "La retención de cuarta categoría no es un porcentaje fijo. Sin tus deducciones, un número sería un invento.",
    minutes: 8,
    related: [
      { label: "Cómo leer el recibo", slug: "leer-el-recibo" },
      { label: "El aguinaldo", slug: "aguinaldo-sac" },
    ],
    sections: [
      {
        h: "No es otro 17%",
        paragraphs: [
          "Jubilación, PAMI y obra social son alícuotas planas, con un tope. El Impuesto a las Ganancias de cuarta categoría no. Es un impuesto progresivo: se mira la ganancia neta del año, se restan deducciones y sobre el resultado se aplica una escala por tramos. Dos personas con el mismo bruto pueden tener retenciones distintas si una deduce cargas de familia y la otra no.",
          "Por eso Caja Clara no muestra «neto con Ganancias». Un porcentaje inventado —«restale 10% más»— acierta de casualidad en algún sueldo y erra en el de al lado. Preferimos un neto que diga lo que es: aportes, y nada más.",
        ],
      },
      {
        h: "Dónde aparece en el recibo",
        paragraphs: [
          "La retención figura como un descuento aparte, con un código del tipo impuesto a las ganancias. No está mezclada con la jubilación. Si el neto de la calculadora y el depósito no coinciden, y ese renglón existe, la diferencia empieza ahí. También puede haber un ajuste por una liquidación anual o por deducciones cargadas tarde.",
          "Las deducciones se informan por el servicio que usa tu empleador, históricamente el SIRADIG. Si no declaraste una carga, el empleador retiene como si no existiera. El sitio no se conecta a ese servicio ni te pide el CUIL para estimarlo.",
        ],
      },
      {
        h: "Qué hacer con una oferta alta",
        paragraphs: [
          "Pedí el neto estimado además del bruto, o el recibo de alguien en un puesto parecido, antes de comparar dos ofertas solo con esta calculadora. Una oferta de $1.100.000 y otra de $1.600.000 no se separan solo por el 17%. La más alta puede entrar en una retención que la más baja no paga.",
          "El aguinaldo también puede tener retención. Contar el SAC como «medio sueldo limpio» cuando el semestre ya venía con Ganancias es la forma más común de planear de más. La calculadora de aguinaldo avisa el mismo límite: aportes sí, Ganancias no.",
        ],
      },
    ],
  },
  {
    slug: "aguinaldo-sac",
    title: "Cómo se arma el aguinaldo y qué te retienen",
    dek: "El SAC es la mitad de la mejor remuneración del semestre. El neto no es esa mitad sin más.",
    minutes: 8,
    related: [
      { label: "Vacaciones", slug: "vacaciones" },
      { label: "Ganancias en el recibo", slug: "ganancias-cuarta" },
    ],
    sections: [
      {
        h: "Qué semestre cuenta",
        paragraphs: [
          "El sueldo anual complementario se paga en dos mitades. La de junio mira lo cobrado de enero a junio. La de diciembre, de julio a diciembre. La base es la mayor remuneración mensual devengada en ese semestre, y el aguinaldo bruto es la mitad de esa cifra.",
          "Si trabajaste el semestre completo, no hay prorrateo. Si entraste a mitad de semestre, la mitad se multiplica por los días trabajados sobre los días del semestre. Un mes incompleto no se redondea a un aguinaldo entero. La calculadora usa meses enteros sobre seis porque es lo que se puede cargar sin una fecha de alta. Si el alta fue un día 10, el recibo va a ser un poco distinto.",
        ],
      },
      {
        h: "Un número, de punta a punta",
        paragraphs: [
          "Mejor bruto del semestre: $1.200.000. Semestre completo: el SAC bruto es $600.000. Los aportes del 17% son $102.000. En mano, sin sindicato y sin Ganancias, quedan $498.000. No quedan $600.000.",
          "Tres meses sobre seis: el bruto baja a $300.000, los aportes a $51.000 y el neto a $249.000. La calculadora de aguinaldo muestra esas tres líneas. Si tu mejor mes fue un retroactivo y no el básico de hoy, cargá el retroactivo. Usar el sueldo de este mes cuando el semestre tuvo uno más alto es el error que deja el plan corto.",
        ],
      },
      {
        h: "Qué remuneración entra en «la mejor»",
        paragraphs: [
          "Entra la remuneración mensual devengada. Horas extra habituales del mes, un plus que integra y, según el caso, la paga de vacaciones pueden hacer que un mes sea el más alto aunque el básico no haya cambiado. Un concepto no remunerativo, si de verdad no integra, no debería empujar la base. El convenio y el recibo definen cada código.",
          "Sobre el SAC se retienen los mismos aportes del trabajador, dentro de la base imponible. Si el empleador ya adelantó una parte, descontala vos al leer el resultado: la calculadora no conoce ese adelanto. Y si el recibo de junio trae Ganancias, el depósito va a ser menor que los $498.000 del ejemplo.",
        ],
      },
    ],
  },
  {
    slug: "vacaciones",
    updated: "2026-12-22",
    title: "Cuántos días de vacaciones corresponden por antigüedad",
    dek: "La escala de la ley, cómo se paga cada día y qué cambió en 2026 con la reforma laboral.",
    minutes: 4,
    related: [
      { label: "El aguinaldo", slug: "aguinaldo-sac" },
      { label: "Sueldo o factura", slug: "sueldo-o-factura" },
    ],
    sources: [LCT],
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
    slug: "leer-el-ipc",
    title: "Cómo leer el IPC sin confundirlo con tu alquiler",
    dek: "El índice nacional es un promedio. Tu canasta y el ajuste de tu contrato pueden ir a otro ritmo.",
    minutes: 8,
    related: [{ label: "Alquiler y sueldo", slug: "alquiler-y-sueldo" }],
    sections: [
      {
        h: "Índice y variación no son lo mismo",
        paragraphs: [
          "El IPC nivel general es un número índice. Con la base de diciembre de 2016, ese mes vale 100. Si el índice pasa de 100 a 102, los precios que mide el INDEC subieron 2% en el mes. La variación mensual es (índice de este mes − índice del mes anterior) / índice del mes anterior.",
          "En Caja Clara esa serie se lee de la publicación oficial. La calculadora de inflación muestra los últimos meses, deja proyectar un monto con el ritmo que elijas y, más abajo, convierte un importe entre dos fechas ya publicadas. El último dato no es una promesa del mes que viene. La proyección repite un ritmo parejo: la inflación real no es una línea recta.",
        ],
      },
      {
        h: "Doce meses no se suman",
        paragraphs: [
          "Un 2% mensual durante un año no es 24%. Cada mes el aumento cae sobre el precio ya aumentado. 1,02 elevado a la 12 da cerca de 1,268: alrededor de 26,8%. Cien mil pesos, a ese ritmo, necesitan cerca de $126.800 para comprar lo mismo dentro de doce meses. Si el monto queda congelado, su poder de compra cae a cerca de $78.800.",
          "La herramienta de fechas no usa ese supuesto. Divide el índice de llegada por el índice de origen y multiplica el monto. Sirve para responder «qué sería hoy un precio de hace un año», con el IPC que ya salió, no con el que imaginás.",
        ],
      },
      {
        h: "Por qué tu gasto no copia el índice",
        paragraphs: [
          "El IPC nacional pondera una canasta de hogares urbanos de todo el país. Si tu gasto fuerte es el alquiler y el contrato se ajusta por otro índice, o si comprás en un barrio que se movió distinto, tu mes no tiene por qué dar el mismo porcentaje. El IPC de una región tampoco es, automáticamente, el de tu cláusula: hay que leer qué dice el contrato.",
          "Usalo para tres preguntas concretas. ¿Cuánto tendría que subir un sueldo congelado para comprar lo mismo dentro de seis meses, si este ritmo siguiera? ¿El próximo ajuste del alquiler se parece al IPC reciente o lo pasa? ¿El presupuesto que pasaste hace un trimestre sigue cubriendo los insumos? La fuente es el INDEC. Si el mes todavía no está publicado, la tabla llega hasta el último período disponible.",
        ],
      },
    ],
  },
  {
    slug: "alquiler-y-sueldo",
    title: "Qué parte del sueldo se te va en el alquiler",
    dek: "El 30% es una regla vieja, no una ley. Igual sirve para ver si el próximo aumento te deja sin resto.",
    minutes: 7,
    related: [
      { label: "Cómo leer el IPC", slug: "leer-el-ipc" },
      { label: "El salario mínimo", slug: "smvm" },
    ],
    sections: [
      {
        h: "Medilo contra el neto, no contra el bruto",
        paragraphs: [
          "El contrato habla de un monto. Tu vida habla del dinero que llega. Si comparás el alquiler con el bruto, el porcentaje miente para abajo, porque los aportes ya se fueron. Un bruto de $1.200.000 deja cerca de $996.000 en mano antes de Ganancias. Un alquiler de $450.000 es el 37,5% del bruto y el 45,2% de ese neto. La segunda cifra es la que importa.",
          "Cargá el neto de la calculadora de sueldo solo si tu recibo no tiene otros descuentos. Si hay Ganancias o un préstamo, usá el depósito real. Si no, el porcentaje del alquiler va a quedar optimista.",
        ],
      },
      {
        h: "El aumento no es solo este mes",
        paragraphs: [
          "Un 8% trimestral no se siente igual que un 8% mensual. La calculadora de alquiler aplica el porcentaje una vez, sobre el alquiler actual, y lo divide por el neto. La de inflación muestra qué pasa si un ritmo se repite. Si el alquiler se ajusta por un índice y el sueldo no, el peso sobre el neto sube aunque no te mudes.",
          "El porcentaje del índice no lo busca el sitio. IPC, ICL, Casa Propia o el que sea tienen publicación propia y una fecha de corte en tu cláusula. Escribís el número que corresponda. Confundir «el IPC del último mes que vi en un diario» con «el índice que dice mi contrato» es un error de lectura, no de la cuenta.",
        ],
      },
      {
        h: "El 30% como alarma, no como regla",
        paragraphs: [
          "Por debajo del 25–30% del neto suele haber aire para el resto. Arriba del 40% la comida, el transporte y la salud quedan apretados en casi cualquier ciudad. En el ejemplo de $495.000 de alquiler sobre $996.000 de neto, el peso es 49,7%. Un 30% de ese neto serían $298.800. La distancia entre los dos números es el dato. No es una orden de firmar o de irte.",
          "Tampoco mide expensas, impuestos ni servicios si no los sumaste al alquiler. Si la expensa es alta y crece por su lado, el porcentaje de la página queda corto. Sumala al monto del alquiler antes de mirar el resultado, o vas a estar midiendo solo una parte del costo de vivir ahí.",
        ],
      },
    ],
  },
  {
    slug: "monotributo-en-la-practica",
    title: "Qué mira el monotributo además de la cuota",
    dek: "La categoría la define el parámetro más alto, no el gusto. Pasarte no es un detalle de fin de año.",
    minutes: 9,
    related: [
      { label: "Recategorización", slug: "recategorizacion" },
      { label: "Cuánto cobrar por hora", slug: "cuanto-cobrar" },
    ],
    sections: [
      {
        h: "La cuota es el piso, no el negocio",
        paragraphs: [
          "Cada categoría tiene un tope de ingresos brutos y una cuota mensual. La cuota de servicios y la de venta de cosas coinciden en la A y en la B. Desde la C, prestar servicios paga más que vender bienes. La tabla que usa Caja Clara es la difundida para octubre de 2026, vigente desde el 1 de agosto, leída del cuadro de ARCA.",
          "Tu cuota real puede ser menor si no pagás obra social o el aporte previsional, o mayor si tenés deuda. La calculadora muestra la escala publicada, no tu cuenta corriente. Confirmar el débito en ARCA sigue siendo necesario.",
        ],
      },
      {
        h: "Facturación no es el único parámetro",
        paragraphs: [
          "El encuadre también puede mirar la superficie afectada a la actividad, la energía eléctrica consumida y los alquileres devengados. Si uno de esos parámetros cae en una categoría más alta que tus ingresos, esa es la categoría. La calculadora no pide metros ni kilovatios: si trabajás en un local, el resultado puede quedarse corto.",
          "Los ingresos se miran hacia atrás, doce meses. No alcanza con que este mes hayas facturado poco. Un buen trimestre empuja la letra aunque ahora estés flojo. Con $18.000.000 en doce meses, en el cuadro vigente, la facturación sola cae en la C (tope $24.670.494). La cuota de servicios de esa letra es $66.020,12. El margen hasta el tope es lo que todavía podés facturar sin pasar de letra por ingresos. Energía o alquiler pueden haberle ganado de mano.",
        ],
      },
      {
        h: "Pasarse de la K no es «pagar un poco más»",
        paragraphs: [
          "Facturar por encima del tope de la categoría K deja el monotributo. El problema deja de ser la cuota del mes y pasa a ser el régimen: responsable inscripto, con otra forma de facturar y de pagar impuestos. La calculadora lo marca en lugar de inventar una categoría siguiente.",
          "Si ya estás cerca del tope, el próximo trabajo grande conviene cotizarlo sabiendo la cuota de arriba y, si hace falta, el costo de salir del régimen. Una tarifa por hora armada con una categoría baja y una facturación que no entra en esa categoría es una tarifa falsa.",
        ],
      },
    ],
  },
  {
    slug: "recategorizacion",
    title: "Cuándo se recategoriza el monotributo y qué mirar antes",
    dek: "Dos veces por año se contrasta el año que pasó con la tabla. Esperar a que venza la cuota no alcanza.",
    minutes: 7,
    related: [
      { label: "El monotributo en la práctica", slug: "monotributo-en-la-practica" },
      { label: "Sueldo o factura", slug: "sueldo-o-factura" },
    ],
    sections: [
      {
        h: "Enero y julio",
        paragraphs: [
          "La recategorización es semestral: en enero y en julio se mira si los parámetros de los doce meses anteriores te dejan en la misma letra. Si no te corresponden cambios, igual hay que confirmarlo en el procedimiento de ARCA cuando corresponde. No es optativo quedarse en una categoría barata porque la cuota de la nueva duele.",
          "La tabla de valores, además, se actualiza. El cuadro que muestra Caja Clara es el vigente desde el 1 de agosto de 2026. Una recategorización de enero usa la escala que esté publicada en ese momento, que puede no ser esta. La letra se decide con tus números; el importe de la cuota, con la escala vigente.",
        ],
      },
      {
        h: "Qué juntar antes de sentarte",
        paragraphs: [
          "Sumá los comprobantes de los doce meses, no el promedio de los últimos tres. Separá servicios de venta de cosas si hacés las dos cosas: los topes y las cuotas no son idénticos desde la C. Si alquilás un local o la actividad tiene una superficie y un consumo eléctrico relevantes, anotalos. La calculadora solo te va a decir la letra de la facturación.",
          "Si la suma supera el tope de la K, la conversación ya no es «qué letra». Es si seguís en el monotributo. Hacer esa cuenta en junio, y no el día en que vence el trámite, deja margen para no tomar un trabajo que te saque del régimen sin haberlo puesto en el precio.",
        ],
      },
      {
        h: "La cuota dentro de la tarifa",
        paragraphs: [
          "Una categoría nueva es un costo fijo más alto. En la tarifa por hora se reparte entre las horas que de verdad facturás. Pasar de la C de servicios ($66.020,12) a una letra bastante más alta no se nota en un mes lleno de horas y se nota mucho en un mes de veinte horas cobradas. Conviene rehacer la tarifa el mismo día en que confirmás la letra, no el mes en que el débito ya salió.",
        ],
      },
    ],
  },
  {
    slug: "cuanto-cobrar",
    title: "Cuánto cobrar por hora si facturás solo",
    dek: "El sueldo en mano de un empleado no es tu tarifa. Tenés que cubrir la cuota, los meses flojos y las horas que no se facturan.",
    minutes: 8,
    related: [
      { label: "Sueldo o factura", slug: "sueldo-o-factura" },
      { label: "El monotributo en la práctica", slug: "monotributo-en-la-practica" },
    ],
    sections: [
      {
        h: "Empezá por el número que querés en el banco",
        paragraphs: [
          "Elegí un neto mensual que te cierre, no una tarifa porque suena profesional. A eso sumale lo que sí o sí sale: la cuota del monotributo y los gastos fijos (herramientas, internet, contador). Ese total es lo que tus horas facturables tienen que rendir. La calculadora de tarifa arma esa suma y la divide.",
          "Con los valores iniciales de la página —$900.000 de neto, la cuota de la categoría B de la tabla vigente ($56.379,08, redondeada en el ejemplo a $56.379) y $40.000 de gastos— hay que facturar $996.379 en el mes. Si la cuota de tu letra es otra, cambiala. Usar la B cuando facturás como F es regalarte una tarifa que no paga la cuota real.",
        ],
      },
      {
        h: "No todas las horas se cobran",
        paragraphs: [
          "Si trabajás 35 horas pero un 25% se va en mails, presupuestos y arreglos, facturás el 75%. A 4,33 semanas por mes son cerca de 113,7 horas cobrables, no 151. Dividir $996.379 por esas horas deja una tarifa cerca de $8.766. Dividir por las 151 deja una tarifa más baja que no alcanza cuando llega el fin de mes.",
          "El 4,33 no es un capricho: un mes no tiene cuatro semanas justas (52 semanas / 12 meses). Usar 4 deja la tarifa un poco corta todos los meses, y el año cierra mal sin que ningún cliente te haya pagado de menos.",
        ],
      },
      {
        h: "Vacaciones, enfermedad y el mes vacío",
        paragraphs: [
          "La tarifa anterior no reserva semanas sin facturar. Un empleo, con todos sus descuentos, igual paga aguinaldo, vacaciones y licencia por enfermedad. Si querés eso, el neto deseado tiene que ser más alto o las horas facturables del año tienen que ser menos. Las dos cosas suben la hora. No hay una tercera opción en la que el tiempo salga gratis.",
          "El presupuesto es el momento de cobrar esa hora. Una tarifa en la cabeza no entra a Mercado Pago. Un presupuesto con ítems, plazo y total sí. La hoja de presupuesto de la tienda escribe la misma cuenta para el cliente. El precio del proyecto, en el ejemplo, 40 horas por unos $8.766, queda cerca de $350.600 antes de pensar en seña y plazo.",
        ],
      },
    ],
  },
  {
    slug: "sueldo-o-factura",
    title: "Comparar un sueldo con facturar por tu cuenta",
    dek: "El bruto de la oferta y la factura del mes no están en la misma unidad. Hay que llevar los dos al neto.",
    minutes: 8,
    related: [
      { label: "Cuánto cobrar por hora", slug: "cuanto-cobrar" },
      { label: "Vacaciones", slug: "vacaciones" },
      { label: "Recategorización", slug: "recategorizacion" },
    ],
    sections: [
      {
        h: "Llevá las dos ofertas a plata en el banco",
        paragraphs: [
          "Una oferta en relación de dependencia se mira en neto: bruto menos jubilación, PAMI y obra social, y menos Ganancias si el recibo lo tiene. Caja Clara no calcula Ganancias. Si la oferta es alta, pedí el neto estimado antes de comparar. Un bruto de $1.200.000 deja cerca de $996.000 con los aportes solos.",
          "Facturar se mira al revés. De lo que cobrás salen la cuota del monotributo, los gastos que en un empleo paga la empresa y las horas que nadie paga. Una factura mensual de $996.000 no es un sueldo de $996.000. Es un ingreso antes de cuota, herramientas y los meses en los que no hay factura.",
        ],
      },
      {
        h: "Lo que el sueldo trae y la factura no",
        paragraphs: [
          "El empleo suma aguinaldo, vacaciones pagas y licencia por enfermedad. Una factura igual al neto no empata eso. Para acercarte, el año tiene que rendir el equivalente de trece sueldos más el tiempo de vacaciones, no doce meses justos. La guía de vacaciones tiene la escala de días; no la conviertas en un porcentaje mágico, pero no la dejes en cero.",
          "El empleador además pone contribuciones encima del bruto, cerca del 18% o del 20,40%. Ese dinero no llega a tu cuenta ni en un caso ni en el otro, pero explica por qué una empresa puede ofrecer un bruto menor que tu factura y seguir teniendo un costo alto. Discutir «te pago lo mismo que facturás» sin pasar las dos cifras a neto es discutir en dos monedas.",
        ],
      },
      {
        h: "El orden de las cuentas",
        paragraphs: [
          "Primero el neto del sueldo, con la calculadora de sueldo. Después la cuota, con la de monotributo, usando doce meses de facturación y no la letra que te gustaría. Después la tarifa, con las horas que de verdad se cobran. Si los dos caminos dejan un número parecido, la decisión ya no es la cuenta: es el horario, el cliente único y si podés bancar un mes flojo.",
          "La página de comparar ofertas sirve cuando las dos opciones son empleos. No sirve para emplear contra facturar, porque no resta la cuota ni las horas administrativas. Usarla para eso hace ganar al empleo o a la factura según cómo hayas disfrazado el bruto.",
        ],
      },
    ],
  },
];

const CALCULATOR: Record<
  string,
  | {
      label: string;
      to:
        | "/sueldo"
        | "/aguinaldo"
        | "/alquiler"
        | "/inflacion"
        | "/monotributo"
        | "/freelance"
        | "/comparar";
    }
  | undefined
> = {
  "leer-el-recibo": { label: "Abrir la calculadora de sueldo", to: "/sueldo" },
  "base-imponible": { label: "Abrir la calculadora de sueldo", to: "/sueldo" },
  smvm: { label: "Abrir la calculadora de sueldo", to: "/sueldo" },
  "ganancias-cuarta": { label: "Abrir la calculadora de sueldo", to: "/sueldo" },
  "aguinaldo-sac": { label: "Abrir la calculadora de aguinaldo", to: "/aguinaldo" },
  vacaciones: { label: "Abrir la calculadora de aguinaldo", to: "/aguinaldo" },
  "leer-el-ipc": { label: "Abrir la calculadora de inflación", to: "/inflacion" },
  "alquiler-y-sueldo": { label: "Abrir la calculadora de alquiler", to: "/alquiler" },
  "monotributo-en-la-practica": {
    label: "Abrir la calculadora de monotributo",
    to: "/monotributo",
  },
  recategorizacion: { label: "Abrir la calculadora de monotributo", to: "/monotributo" },
  "cuanto-cobrar": { label: "Abrir la calculadora de tarifa", to: "/freelance" },
  "sueldo-o-factura": { label: "Comparar dos ofertas", to: "/comparar" },
  ...MORE_CALCULATORS,
};

for (const guide of GUIDES) {
  guide.published ??= "2026-11-07";
  guide.updated ??= "2026-11-21";
  const extra = EXTRA_GUIDE_SECTIONS[guide.slug];
  if (extra) guide.sections.push(...extra);
}
for (const guide of NEW_GUIDES) guide.published ??= "2026-11-21";
GUIDES.push(...NEW_GUIDES);
for (const guide of GUIDES) {
  const tail = GUIDE_TAILS[guide.slug];
  if (tail) guide.sections.push(tail);
}

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((guide) => guide.slug === slug);
}

export function guideCalculator(slug: string) {
  return CALCULATOR[slug];
}
