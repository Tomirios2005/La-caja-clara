import type { GuideSection } from "./guides";

/** Cierra cada guía nueva con un tramo concreto para pasar de una nota corta a un texto utilizable. */
export const GUIDE_TAILS: Record<string, GuideSection> = {
  "base-imponible": {
    h: "Qué anotar al lado del recibo",
    paragraphs: [
      "Hacé tres divisiones y no discutas el neto hasta tenerlas. La jubilación del recibo dividida por 0,11 es la base que usó el empleador para ese aporte. Repetí con PAMI dividido 0,03 y con la obra social. Si los tres resultados coinciden y son iguales al bruto, no hubo tope ni exclusiones. Si coinciden entre sí pero son menores que el bruto, o hay no remunerativo o hay tope. Si no coinciden entre sí, hay un redondeo raro o un código que no aporta a los tres por igual, y eso ya no lo explica esta calculadora.",
      "Anotá también el mes del recibo. El tope de la pantalla es la referencia de noviembre de 2026, $4.861.685, no una serie que se mueva sola como el salario mínimo. Un recibo de otro mes puede usar otro máximo y seguir estando bien liquidado. La guía no reemplaza ese recibo. Sirve para no restar el 17% de un bruto que ya no es la base, que es el error que más plata inventa en los sueldos altos.",
    ],
  },
  smvm: {
    h: "El mínimo al lado de un alquiler y de una oferta",
    paragraphs: [
      "Con el SMVM de referencia de noviembre de 2026, $398.800, el 17% de aportes son cerca de $67.800 y el neto, sin otros descuentos, queda cerca de $331.000. Un alquiler de $200.000 es la mitad del bruto mínimo y cerca del 60% de ese neto. La segunda cifra es la que importa, y ya está por encima de la vieja regla del 30%, que no es una ley. Si la oferta que te hicieron está en el mínimo y el alquiler no, la cuenta del hogar no cierra aunque el empleo sea legal.",
      "Si la oferta está por debajo del mínimo y es jornada completa registrada, el aviso de la calculadora alcanza para preguntar, no para redactar un telegrama. Media jornada, un alta a mitad de mes o un jornal con pocas horas pueden quedar debajo del mensual sin que el aviso tenga razón. El convenio puede estar muy por encima del mínimo: en ese caso el SMVM no es «lo que corresponde», es el suelo nacional. El básico de tu categoría, si existe, manda más arriba.",
    ],
  },
  "ganancias-cuarta": {
    h: "Cómo comparar dos ofertas sin el impuesto",
    paragraphs: [
      "Si las dos ofertas están claramente debajo de cualquier retención, el 17% alcanza para compararlas y esta laguna no cambia el orden. Si una o las dos son altas, el orden puede darse vuelta cuando aparezca la retención, y la calculadora no te va a avisar con un número. Pedí el neto estimado por escrito. Si no te lo dan, no completes el hueco con un 10% de memoria: anotá que la comparación está incompleta.",
      "En tu propio recibo el camino es el de siempre. Hacé coincidir jubilación, PAMI y obra social con la calculadora. Lo que sobre de diferencia, buscalo en el renglón de Ganancias, en el sindicato, en un préstamo o en un embargo. El SAC de junio y de diciembre puede repetir esa retención. Ninguno de esos renglones se esconde metiendo un no remunerativo hasta que el neto coincida. Coincidir a la fuerza es perder el renglón que querías entender.",
    ],
  },
  vacaciones: {
    h: "Antigüedad, días corridos y el mes del recibo",
    paragraphs: [
      "La escala vuelve a escribirse porque es lo único estable que esta guía puede afirmar sin inventar un plus: hasta 5 años, 14 días corridos; más de 5 y hasta 10, 21; más de 10 y hasta 20, 28; más de 20, 35. Son corridos, no hábiles. Hace falta haber trabajado, como mínimo, la mitad de los días hábiles del año; si no, un día cada veinte trabajados. Un convenio puede mejorarlos. La plata se paga antes de salir de vacaciones y no es un porcentaje único en todo el país.",
      "Si ese pago cae en el semestre, puede ser la mejor remuneración y empujar el aguinaldo. Mirá el recibo de ese mes antes de cargar el básico en la calculadora de SAC. Quien factura no cobra estos días. Para no regalarlos en la tarifa, hay que subir el neto deseado o bajar las horas facturables del año. Esta nota no liquida vacaciones no gozadas ni licencias. Esos conflictos no caben en un formulario.",
    ],
  },
  recategorizacion: {
    h: "El día que conviene rehacer la tarifa",
    paragraphs: [
      "El calendario es enero y julio, con la foto de los doce meses anteriores, no con el ánimo del mes. La escala de pesos puede no ser la de agosto de 2026 que cita el sitio. El método sí: sumar comprobantes, mirar superficie, energía y alquileres si existen, quedarse con el parámetro más alto y leer la cuota de la tabla de ese día. Si la suma supera el tope de la K de la escala vigente, ya no es una letra.",
      "Rehacé la hora el mismo día en que ves el margen corto, no el día en que el débito nuevo ya salió. Una cuota de la C de servicios, $66.020,12 en esta escala, repartida en muchas horas casi no se nota. La de una letra bastante más alta, en un mes de pocas horas cobradas, se come la tarifa. La calculadora de monotributo muestra la letra de la facturación y el margen. No muestra los metros del local. Si hay local, la letra de la pantalla puede ser optimista.",
    ],
  },
  "liquidacion-de-sueldo": {
    h: "Del papel otra vez a la calculadora",
    paragraphs: [
      "El caso base queda en cuatro números que se pueden tipear: bruto 1.200.000, jubilación 132.000, PAMI 36.000, obra social 36.000, neto 996.000. Si agregás un no remunerativo de 80.000 que de verdad no aporta, los aportes no se mueven y el neto pasa a 1.076.000. Si ese plus sí aporta y lo metés en el bruto, el bruto es 1.280.000, los aportes 217.600 y el neto 1.062.400. La diferencia entre las dos maneras de cargarlo es el 17% de 80.000, o sea 13.600. Ese es el precio de adivinar el código.",
      "Con sindicato al 2% sobre 1.200.000 se van 24.000 más y el neto del caso base baja a 972.000. El porcentaje es un ejemplo, no la ley. Por encima del tope de referencia, 4.861.685, un bruto de 6.000.000 aporta cerca de 826.486 y no el 17% de seis millones. Cuando el recibo no cierre, no ajustes el no remunerativo hasta que coincida: buscá el renglón que falta. Ganancias, préstamo y embargo no están en esta liquidación y no van a aparecer por más que repitas la cuenta. Si el bruto del recibo ya incluye las horas extra del mes, no las vuelvas a sumar: el caso base de $1.200.000 es un básico solo, sin ese pico.",
    ],
  },
  "horas-extra": {
    h: "Un ejemplo cerrado y lo que no cierra",
    paragraphs: [
      "Si el recibo dice que la hora común vale $4.000, una hora con recargo del 50% vale $6.000 y una con recargo del 100% vale $8.000. Diez horas al 50% son $60.000 de bruto, no de bolsillo. Si esas horas son remunerativas y el mes no superó el tope, el 17% se lleva $10.200 y quedan $49.800 antes de Ganancias. Sumá esos $60.000 al bruto del mes y pasá el total por la calculadora de sueldo: los tres aportes tienen que parecerse a los del recibo. Si no se parecen, el sospechoso es el tope o un código que no aporta, no el recargo.",
      "No uses la hora del SMVM, $1.994 en la referencia de noviembre de 2026, salvo que tu sueldo sea ese mínimo y la jornada sea la de esa hora. No dividas el mensual por 200 porque cierra redondo. El divisor es el de tu convenio o el que ya usó el empleador en un recibo anterior. El 50% y el 100% son pisos de la ley de contrato de trabajo sobre la hora común, no un aumento del sueldo mensual, y un convenio puede pagar más. La calculadora no tiene casillero de horas porque le falta ese valor hora. Si ya están liquidadas, están dentro del bruto.",
    ],
  },
  "costo-empresa": {
    h: "Los dos números, en la misma mesa",
    paragraphs: [
      "Sobre un bruto de $1.200.000 el trabajador aporta $204.000 y le quedan cerca de $996.000, sin sindicato y sin Ganancias. La empresa, encima, pone cerca del 18% ($216.000) o del 20,40% ($244.800). El costo alto ronda $1.444.800, antes de ART, aguinaldo y vacaciones. Ese costo no es tu sueldo. Si te ofrecen «lo mismo que facturás» y tu factura es $1.200.000, te están ofreciendo un bruto, no tu neto. Si tu factura es $996.000, no empataste el empleo: faltan cuota, horas no facturadas y meses vacíos.",
      "El rango 18% a 20,40% es el que usa el sitio, no la alícuota de un CUIT. Hay actividades y regímenes que pagan otra cosa. No lo uses para depositar cargas ni para una indemnización. Usalo para que nadie reste las contribuciones de tu neto y para que la comparación con una factura esté en plata que llega al banco, mes a mes y en el año, con el SAC incluido del lado del empleo. La calculadora de sueldo muestra el costo empresa del bruto que cargues, con la alícuota alta, al lado del neto.",
    ],
  },
  "escala-monotributo": {
    h: "Cómo no leer la fila equivocada",
    paragraphs: [
      "Los topes de la escala vigente desde el 1 de agosto de 2026, en pesos enteros para leerlos, van de la A ($12.009.410) a la K ($126.610.839). Los centavos están en la calculadora: para encuadrarte usá esa tabla. $18.000.000 no entran en la B, que se queda cerca de $17,6 millones, y sí en la C, hasta $24.670.494. La cuota íntegra de servicios de esa C es $66.020,12; la de bienes, $64.530,58. Desde la C las dos cuotas se separan, y más arriba la diferencia deja de ser un detalle: en la K, servicios figura en $1.614.446,04 y bienes en $702.103,24.",
      "Elegir el botón más barato no cambia la actividad que facturás. Si estás exceptuado de obra social o del aporte previsional, el débito real es menor que la tabla; si hay deuda, es mayor. Superficie, energía y alquileres pueden subirte de letra aunque la facturación quepa. Pasar el tope de la K no inventa una letra: sale del monotributo. Releé la escala el día de la recategorización, porque los pesos de enero pueden no ser estos. El método —doce meses y el parámetro más alto— es lo que no cambia.",
    ],
  },
  "deducciones-ganancias": {
    h: "Lo que se puede decir sin un importe",
    paragraphs: [
      "Se restan, cuando corresponden, un mínimo no imponible, una deducción especial del trabajador en relación de dependencia y las cargas de familia. Otros conceptos, como una parte del alquiler, entraron en algunos períodos con topes que no voy a copiar: se desactualizan y un número viejo parece vigente. Esas deducciones se informan por el canal del empleador, durante años el SIRADIG. Si no están informadas, la retención sale como si no existieran. El sitio no pide CUIL ni se conecta a ese servicio.",
      "La escala es por tramos: no es el porcentaje del último tramo aplicado a todo el sueldo. En el recibo la retención tiene su propio código, separado del 17%. Si los aportes coinciden con la calculadora y el depósito no, ese código es el primer lugar donde mirar, también en el aguinaldo. Para una oferta alta, pedí el neto estimado. Para el tuyo, el recibo manda. Un porcentaje de memoria no va a convertirse en esta guía en un botón, porque sería el invento que la página está evitando.",
    ],
  },
  "expensas-y-servicios": {
    h: "El mismo ejemplo, con la expensa adentro",
    paragraphs: [
      "Alquiler $450.000 con 10% de aumento: $495.000. Sobre un neto de $996.000, que es el de un bruto de $1.200.000 con el 17% y sin otros descuentos, eso es el 49,7%. Una expensa ordinaria de $80.000 que no se va lleva el costo a $575.000 y el peso al 57,7%. Un 30% de ese neto seguirían siendo $298.800. La regla del 30% no es ley; la distancia sí es un dato. Si cargás alquiler más expensa en el mismo casillero, el porcentaje de aumento del contrato se le aplica también a la expensa. Si no querés eso, sumá la expensa después, a mano.",
      "Dos personas que pagan tienen que partir el monto o sumar los netos. Un arreglo de un solo mes no es costo permanente. El denominador es el depósito, no el bruto: cargar 1.200.000 como «sueldo en mano» deja el porcentaje corto. Esta cuenta no dice si el contrato conviene ni si el índice es el correcto. Dice qué parte del dinero que llega se va en la vivienda cuando dejás de olvidarte la expensa. El índice se resuelve en la otra guía, leyendo la cláusula, no el diario.",
    ],
  },
  "indices-del-contrato": {
    h: "El día del aumento, en orden",
    paragraphs: [
      "El IPC nivel general, base diciembre 2016 = 100, no es un porcentaje: la variación entre dos meses sí lo es. Un índice que pasa de 100 a 102 subió 2%, no 102. Doce meses al 2% no son 24% sino cerca de 26,8%, porque el aumento se compone. Eso sirve si tu cláusula acumula un año de inflación. Si nombra un mes suelto, no acumules el año. Si nombra otro índice, el IPC de la calculadora es contexto, no el aumento. El sitio no busca ICL ni Casa Propia.",
      "El orden del día es corto. Leé el nombre del índice y la fecha de corte. Buscá ese número en su fuente. Escribilo en la calculadora de alquiler junto con el alquiler y el neto real. Sumá expensas solo si estás midiendo el costo de vivir, y no les apliques un índice que no les toca. Si el contrato da un aumento distinto del último titular del IPC, no está automáticamente mal: puede ser otra ventana u otro índice. Discutirlo sin abrir la cláusula es discutir otro alquiler.",
    ],
  },
};
