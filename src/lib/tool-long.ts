import type { ProseSection } from "@/components/reading";

/** Texto extra para que cada calculadora tenga una explicación larga, no solo el formulario. */
export const TOOL_EXTRA: Record<string, ProseSection[]> = {
  sueldo: [
    {
      h: "Una liquidación de punta a punta",
      paragraphs: [
        "Tomá un bruto de $1.200.000, que es el valor con el que abre la calculadora. La base coincide con el bruto porque está debajo del tope de noviembre de 2026 ($4.861.685). Jubilación: 1.200.000 × 0,11 = 132.000. PAMI: 1.200.000 × 0,03 = 36.000. Obra social: otros 36.000. Los tres descuentos suman 204.000. El neto, sin sindicato y sin nada más, es 996.000. Si el recibo deposita otra cifra, la diferencia no es un error de redondeo: es un concepto que esta cuenta no mira.",
        "Ahora sumá un no remunerativo de $80.000, de esos que en el recibo no tienen aporte al lado. No entra en la base, así que los 204.000 de aportes no se mueven. El neto pasa a 1.076.000. Si ese plus en realidad aporta, el recibo va a mostrar más descuento y esta estimación va a quedar alta. Por eso el casillero arranca en cero.",
        "Con cuota sindical al 2% el descuento extra es 24.000, calculado sobre el bruto y no sobre el neto. El neto baja a 972.000 si no hay no remunerativo. El porcentaje no es nacional: es el de tu gremio, el que figura en el recibo. Poner 2% porque «es lo usual» cuando tu convenio dice otra cosa, o cuando no estás afiliado, ensucia la comparación entre dos ofertas.",
      ],
    },
    {
      h: "Qué pedirle a una oferta antes de aceptar",
      paragraphs: [
        "Una oferta escrita solo como bruto no alcanza para saber qué llega a la cuenta. Pedí el bruto, si hay no remunerativos, si descuentan cuota sindical y si ya estiman retención de Ganancias. Con el bruto y el sindicato podés reproducir el 17% acá. Con Ganancias no: esa retención depende de deducciones que el empleador aplica si las declaraste, y la calculadora no las tiene.",
        "Si la oferta está por debajo del salario mínimo de jornada completa que muestra el sitio, la página lo marca. Eso no declara ilegal un contrato de media jornada ni un mes de alta a mitad de período: el mínimo mensual se compara contra un empleo de tiempo completo. El detalle está en la guía del SMVM. El convenio de tu actividad puede fijar un básico más alto que el mínimo nacional. El sitio no carga escalas de gremio.",
        "Las contribuciones patronales no salen de tu neto y no cambian el depósito. Sirven para una sola conversación: cuánto le cuesta a la empresa tenerte en relación de dependencia, frente a pagarte una factura. Sobre $1.200.000, un 18% son $216.000 y un 20,40% son $244.800, encima del bruto. Esas dos alícuotas son las que usa el sitio como rango habitual según actividad y tamaño, no una liquidación de cargas sociales de un caso concreto.",
      ],
    },
    {
      h: "Cómo usar el resultado sin pelearte con el recibo",
      paragraphs: [
        "El orden útil es: cargá el bruto, mirá los tres aportes por separado y buscalos en el recibo con el mismo importe o uno muy cercano. Si jubilación, PAMI y obra social coinciden y el neto no, el resto está en otro renglón. Anotalo. Recién ahí tiene sentido hablar de Ganancias, préstamo, embargo o un código del convenio.",
        "No uses el neto de esta página para una demanda, una presentación ante ARCA ni una liquidación final. Es una estimación para leer una oferta y entender el esquema del régimen general. El recibo de tu empleador, y si hace falta un contador o el sindicato, mandan cuando no coinciden. Si encontrás un tope o una alícuota desactualizados, el correo del sitio está en Contacto: la base imponible de esta pantalla es una referencia de noviembre de 2026, no una serie que se refresque sola.",
      ],
    },
  ],
  aguinaldo: [
    {
      h: "El semestre no es el mes en que te pagan",
      paragraphs: [
        "Junio paga la mitad de la mejor remuneración devengada entre enero y junio. Diciembre, la de julio a diciembre. Si en marzo cobraste un retroactivo más alto que el sueldo de junio, la base del SAC de junio es marzo, no junio. Cargar el sueldo de este mes porque es el que tenés a mano es el error que deja el plan corto. La calculadora no mira tus recibos: el «mejor bruto» lo escribís vos.",
        "Con un mejor bruto de $1.200.000 y los seis meses trabajados, el SAC bruto es 600.000. Los aportes del 17% son 102.000. En mano quedan 498.000, sin sindicato y sin Ganancias. Si el semestre tuvo solo tres meses, la calculadora hace 600.000 × 3/6 = 300.000 de bruto, 51.000 de aportes y 249.000 en mano. Eso es meses enteros sobre seis. La ley prorratea por días trabajados sobre los días del semestre. Un alta el día 10 no es un mes redondo, y el recibo puede diferir en unos días de sueldo.",
        "La mejor remuneración puede no ser el básico. Horas extra habituales de un mes, un plus que integra el sueldo o la paga de vacaciones caída en el semestre pueden ser el pico. Un concepto no remunerativo, si de verdad no integra, no debería empujar esa base. El código del recibo lo define; la calculadora no clasifica conceptos. Si ya te adelantaron una parte del SAC, restala al leer el resultado: acá no hay un casillero de adelantos.",
      ],
    },
    {
      h: "Qué hace el 17% sobre el aguinaldo",
      paragraphs: [
        "El SAC no se deposita «limpio». Lleva los mismos aportes del trabajador que un sueldo mensual: 11% de jubilación, 3% de PAMI y 3% de obra social, dentro de la base imponible máxima. Si el mejor bruto del semestre ya estaba por encima del tope, el aguinaldo bruto también puede tocar ese tope. La calculadora reutiliza la misma función del sueldo, así que el tope de la referencia de noviembre de 2026 se aplica si el SAC bruto lo supera. No inventa una alícuota distinta para junio o diciembre.",
        "No descuenta cuota sindical ni Impuesto a las Ganancias. Las dos cosas aparecen en recibos reales de SAC. Si el semestre ya venía con retención de cuarta categoría, contar 498.000 como plata disponible es contar de más. La guía de Ganancias explica por qué no hay un porcentaje fijo para restar. La de vacaciones explica por qué la paga de vacaciones puede ser, ella misma, la mejor remuneración del semestre.",
        "Sirve para tres decisiones chicas: separar el alquiler del mes en que cobra el SAC, no prometer un gasto antes de ver los aportes, y no confundir medio sueldo con medio depósito. No sirve para discutir una liquidación final ni un SAC proporcional por despido, que tiene reglas propias y fechas de días. Para eso está el recibo o el convenio, no esta página.",
      ],
    },
  ],
  alquiler: [
    {
      h: "Un caso con el neto de la otra calculadora",
      paragraphs: [
        "Un bruto de $1.200.000 deja cerca de $996.000 en mano con el 17% y sin otros descuentos. Ese es el neto con el que abre esta página. Un alquiler de $450.000 con un aumento del 10% pasa a $495.000. Esos 495.000 son el 49,7% de 996.000. El mismo alquiler, si lo hubieras comparado con el bruto, daría 41,3% antes del aumento y 37,5% el actual: el porcentaje miente para abajo porque ignora los aportes que ya se fueron.",
        "Un 30% de ese neto serían $298.800. La distancia entre 298.800 y 495.000 es el dato incómodo, no una orden de mudarte. El 30% no está en la ley de alquileres. Es una regla vieja de presupuesto familiar para ver si queda resto para comida, transporte y salud. En algunas ciudades el mercado está por encima y la alarma no te consigue un departamento. Igual conviene verla antes de firmar, no después del segundo ajuste.",
        "Si tu depósito real es menor que 996.000 porque hay Ganancias, un préstamo o la cuota del gremio, cargá ese depósito. Usar el neto «ideal» de la calculadora de sueldo cuando el recibo trae más descuentos deja el porcentaje del alquiler optimista. La página no se conecta al recibo ni al contrato.",
      ],
    },
    {
      h: "El aumento lo escribe tu contrato, no el INDEC solo",
      paragraphs: [
        "Esta calculadora aplica una sola vez el porcentaje que escribís. No busca IPC, ICL, Casa Propia ni el índice que esté de moda. Si la cláusula dice un índice, el número correcto es el que ese índice publique para la fecha de corte del contrato. Podés mirar el IPC reciente en la calculadora de inflación para tener un orden de magnitud, y después escribir acá el porcentaje que de verdad corresponda. Confundir «el último mes que vi en un diario» con «el índice de mi cláusula» es un error de lectura.",
        "Expensas, municipal e impuestos que pagues además del alquiler no entran solos. Si la expensa es alta, sumala al monto antes de mirar el porcentaje, o vas a estar midiendo solo una parte del costo de vivir ahí. Dos inquilinos que parten el alquiler a medias tienen que partir también el neto o cargar solo su mitad del alquiler: si no, el porcentaje describe al hogar entero contra un solo sueldo.",
        "Un ajuste que se repite no se ve en esta página, que muestra el mes que viene. Si el contrato ajusta cada tres o cuatro meses y el sueldo no se mueve, el peso sobre el neto sube aunque no te mudes. Esa repetición está en la proyección de inflación, en compuesto, no en una suma de porcentajes. Un 8% trimestral no es un 8% mensual, y doce meses al 2% no son 24%.",
      ],
    },
  ],
  inflacion: [
    {
      h: "De dónde sale el ritmo y qué no promete",
      paragraphs: [
        "El porcentaje mensual con el que abre la página, cuando la serie responde, es la última variación del IPC nivel general nacional publicada por el INDEC. No es un promedio del año ni una meta del gobierno. Podés cambiarlo. La cuenta de arriba no pronostica: repite ese ritmo, parejo, la cantidad de meses que pidas. El último dato publicado no es el mes que viene. Si el INDEC todavía no difundió el período, la tabla llega hasta el último que sí publicó.",
        "La serie no se inventa en el navegador. Sale del catálogo oficial, con el detalle de la fuente escrito en Aviso y fuentes: la tabla del INDEC si el hosting tiene el token, o la serie abierta que publica el mismo índice. El nivel general usa la base diciembre 2016 = 100. Una variación del 2% significa que el índice de este mes es el del mes anterior multiplicado por 1,02, no que todos los precios que pagás subieron 2%.",
        "Tu canasta puede ir a otro ritmo. El IPC nacional pondera hogares urbanos de todo el país. Un alquiler ajustado por otro índice, un colegio o un barrio que se movió distinto no tienen la obligación de copiar el nivel general. Por eso la página sirve para una pregunta acotada —cuánta plata haría falta si este ritmo siguiera— y no para decirte cuánto va a salir el supermercado.",
      ],
    },
    {
      h: "Compuesto, y la otra herramienta de fechas",
      paragraphs: [
        "Doce meses al 2% no se suman. Cada mes el aumento cae sobre el monto ya aumentado. 1,02 elevado a la 12 es cerca de 1,2682: alrededor de 26,8%, no 24%. Cien mil pesos de hoy piden cerca de $126.820 para comprar lo mismo dentro de un año a ese ritmo parejo. Al revés, si el monto queda congelado, su poder de compra cae a cerca de $78.850. Seis meses al 2% son cerca de 12,6%, no 12%: 1,02 elevado a la 6 es aproximadamente 1,126.",
        "Más abajo, la conversión entre dos fechas no usa ese supuesto. Toma el índice publicado del mes de origen y el del mes de llegada, divide uno por el otro y multiplica el monto. Responde «qué sería en esta fecha un precio de aquella», con inflación que ya ocurrió. No sirve para el mes que el INDEC todavía no publicó. Si elegís dos meses iguales, la variación es cero.",
        "Para un alquiler, el uso concreto es este: mirá el ritmo reciente, escribí en la calculadora de alquiler el porcentaje que dice tu contrato —que puede no ser este IPC— y comparalo con el neto. Para un presupuesto que vas a cobrar en cuotas, la proyección muestra cuánto se achica un monto congelado. No reemplaza una cláusula de ajuste ni un índice de un contrato de locación.",
      ],
    },
  ],
  monotributo: [
    {
      h: "Cómo se elige la letra con un ejemplo",
      paragraphs: [
        "La calculadora ordena las categorías de la A a la K y se queda con la primera cuyo tope anual alcanza para cubrir lo que cargaste. Con $18.000.000 de facturación en doce meses, la A (tope cerca de $12,0 millones) y la B (cerca de $17,6 millones) no alcanzan. La C sí: el tope publicado para esa letra, en el cuadro vigente desde el 1 de agosto de 2026, es $24.670.494,31. El margen hasta ese tope es la facturación que todavía entra en la C por ingresos, unos $6,67 millones. No es un permiso para ignorar los otros parámetros.",
        "En la A y en la B, la cuota de servicios y la de venta de cosas son la misma. Desde la C se separan. En la C de servicios la cuota integral publicada es $66.020,12. En venta de cosas, $64.530,58. La cuota incluye el componente impositivo, la obra social y el aporte previsional de la escala. Si estás exceptuado de alguno, pagás menos. Si tenés deuda o una cuota distinta por tu situación, pagás otra cosa. Esta tabla no entra a tu cuenta corriente de ARCA.",
        "Los topes de más arriba, en la misma escala de agosto de 2026, siguen subiendo hasta la K, cuyo tope es $126.610.838,75. Pasar ese número no crea una letra L. El resultado dice que eso ya no es monotributo. La cuota de la K de servicios es mucho más alta que la de la C: $1.614.446,04 contra $66.020,12. Cotizar un trabajo grande con la cuota de la letra de hace un año, cuando ya estás en otra, es armar un precio falso.",
      ],
    },
    {
      h: "Lo que la tabla no decide",
      paragraphs: [
        "ARCA puede encuadrarte también por la superficie afectada, la energía eléctrica consumida y los alquileres devengados. Manda el parámetro que te deje en la categoría más alta. Un local chico con facturación de categoría B puede no ser B. La calculadora no pide metros ni kilovatios, y lo dice en el resultado solo de forma indirecta: muestra la letra de la facturación. Si tenés local, confirmá antes de pagar.",
        "La recategorización se hace en enero y en julio, mirando los doce meses anteriores, no el mes en curso. La escala de importes, además, se actualiza. El cuadro de esta página es el vigente desde el 1 de agosto de 2026, leído de ARCA, con un respaldo si esa página no responde. Una recategorización de enero puede usar otra escala. La letra sale de tus números; el importe de la cuota, de la escala que esté publicada en ese momento.",
        "Esta página no te inscribe, no presenta declaraciones y no calcula IVA ni ingresos brutos de un responsable inscripto. Si el resultado dice que te pasaste de la K, el paso siguiente no es «pagar un poco más de monotributo». Es revisar el régimen con un contador o en ARCA. Usá el margen hasta el tope para no enterarte el día en que vence el trámite.",
      ],
    },
  ],
  freelance: [
    {
      h: "La cuenta de los valores iniciales, desarmada",
      paragraphs: [
        "La página abre con un neto deseado de $900.000, una cuota de $56.379 (el orden de la categoría B de la tabla vigente desde agosto de 2026) y $40.000 de gastos fijos. Hay que facturar $996.379 en el mes para que, después de cuota y gastos, queden esos 900.000. Si tu letra es otra, la cuota de la B es un adorno. Sacala de la calculadora de monotributo con los doce meses que de verdad facturaste.",
        "Las horas se pasan a mes con 4,33 semanas, porque un año tiene 52 semanas y no 48. Treinta y cinco horas por semana son 151,55 horas de reloj al mes. Si un 25% no se cobra —presupuestos, mails, arreglos— quedan cerca de 113,7 horas facturables. 996.379 dividido 113,7 es una tarifa cerca de $8.766 la hora. Un proyecto de 40 horas, a esa tarifa, queda cerca de $350.600. Si ponés el porcentaje no cobrado en cero, la hora baja y el mes no cierra: esas horas existen, pero el cliente no las paga.",
        "El dólar es opcional y es el que pactes con ese cliente. El sitio no trae cotización oficial, MEP ni blue. Si lo dejás vacío, no hay hora en dólares. No convierte la cuota del monotributo a dólares ni actualiza el neto cuando se mueve el tipo de cambio. Si cobrás en dólares y gastás en pesos, la tarifa en dólares tiene que bancar la cuota en pesos del mes en que la pagás.",
      ],
    },
    {
      h: "Lo que la hora todavía no reserva",
      paragraphs: [
        "Esos $8.766 no incluyen vacaciones, enfermedad ni un mes sin clientes, salvo que los hayas metido en el neto deseado o en los gastos. Un empleo, con todos sus descuentos, igual paga aguinaldo y licencia. Para acercarte, o subís el neto que querés en el banco, o bajás las horas facturables del año. Las dos cosas suben la hora. No hay una tercera en la que el tiempo salga gratis.",
        "Tampoco reserva el salto de categoría. Si este trabajo te empuja de letra, la cuota del mes que viene no es la que cargaste. Conviene rehacer la tarifa el día en que ves el margen hasta el tope, no el día en que el débito de la letra nueva ya salió. La guía de recategorización tiene el calendario de enero y julio.",
        "La tarifa no es el presupuesto. El presupuesto es la hora por la cantidad, con alcance, plazo y qué queda afuera. Una hora linda en la cabeza no entra a Mercado Pago. Si el proyecto tiene reuniones que no contaste en las 40 horas, ya estás regalando el porcentaje que habías reservado para administración. Cargá esas horas en el proyecto o en el porcentaje, no en la buena voluntad.",
      ],
    },
  ],
  comparar: [
    {
      h: "Por qué la hora y el bolsillo pueden elegir distinto",
      paragraphs: [
        "La página abre con dos ofertas. La A: bruto $1.100.000, 160 horas, $80.000 de viaje. El 17% de 1.100.000 es 187.000, así que el neto es 913.000. Después del viaje quedan 833.000. Por hora, 833.000 / 160 es cerca de $5.206. La B: bruto $1.300.000, 180 horas, $150.000 de viaje. El neto es 1.079.000. Después del viaje, 929.000. Por hora, 929.000 / 180 es cerca de $5.161.",
        "La B deja más plata en el mes: 96.000 pesos de diferencia en el bolsillo. La A paga un poco más la hora, porque son menos horas y menos viaje. El cartel de la página declara ganadora a la que paga más por hora, no a la que deja más a fin de mes. Si lo que te importa es llegar a los gastos fijos, mirá la diferencia en el bolsillo, que también está escrita. Si lo que te importa es no regalar tiempo, mirá la hora. Las dos cifras salen de la misma cuenta; no dicen lo mismo.",
        "Ninguna resta Ganancias. Si la oferta más alta entra en retención de cuarta categoría y la más baja no, el neto real se separa más —o al revés de lo que muestra el 17%— de lo que ves acá. Tampoco suma aguinaldo, vacaciones ni un bono. Dos brutos parecidos con uno solo alcanzado por Ganancias no se comparan bien en esta página. Pedí el neto estimado o el recibo de un puesto parecido.",
      ],
    },
    {
      h: "Qué cargar para que el ganador sea el tuyo",
      paragraphs: [
        "Las horas son las de tu semana real, pasadas a mes, no las del aviso. Una hora extra fija todos los días cambia el divisor. El viaje es lo que gastás para ir y no te reintegran: colectivo, combustible, estacionamiento, un peaje. Si te pagan vianda o abono, no lo cargues como gasto. Si almorzás más caro solo porque el trabajo queda lejos, eso también es costo de ir, aunque no sea un pasaje.",
        "Esta comparación es entre dos empleos en relación de dependencia, con los mismos aportes y sin sindicato. No resta la cuota del monotributo ni las horas que un freelance no factura. Usarla para emplear contra facturar hace ganar al lado que hayas disfrazado de bruto. Para eso están la calculadora de sueldo, la de monotributo y la de tarifa, en ese orden: primero el neto, después la cuota de doce meses, después las horas cobrables.",
        "El resultado no es una recomendación de aceptar o rechazar. No mira obra social, horario, estabilidad ni un cliente único. Sirve para que el bruto más alto no gane la conversación antes de restar el viaje y dividir por las horas. El recibo, cuando exista, manda sobre esta estimación.",
      ],
    },
  ],
};
