import type { Guide, GuideSection } from "./guides";

export const EXTRA_GUIDE_SECTIONS: Record<string, GuideSection[]> = {
  "base-imponible": [
    {
      h: "Cómo mirarlo en un recibo de verdad",
      paragraphs: [
        "En el recibo, la base no siempre tiene un renglón que diga «base imponible». A veces hay que reconstruirla: bruto remunerativo menos lo que el empleador marcó como no remunerativo, y después el tope si el número sigue siendo más alto que el máximo del mes. Si la jubilación del recibo dividida por 0,11 da un número menor que el bruto, ese resultado es la base que usaron. Si da el bruto, no había tope ni exclusiones, o el redondeo es de unos pesos.",
        "Ejemplo debajo del tope. Bruto remunerativo $1.200.000. 11% son $132.000, 3% son $36.000 y el otro 3% son otros $36.000. Si el recibo muestra exactamente esos tres importes, la base fue el bruto entero. Si la jubilación es menor, o el bruto incluye un plus que no aportó, no insistas en que el sitio «falló»: estás comparando dos bases distintas.",
        "Ejemplo por encima del tope de referencia de noviembre de 2026, $4.861.685. El 17% de ese tope es cerca de $826.486. Un bruto de $6.000.000 no aporta el 17% de seis millones (eso sería $1.020.000). Aporta alrededor de $826.486 y el neto estimado, sin otros descuentos, queda cerca de $5.173.500. Ganancias puede comerse después precisamente la parte que los aportes ya no tocaron. Por eso un sueldo alto «con pocos aportes» no es un sueldo alto en mano.",
        "El tope que muestra Caja Clara es una referencia publicada para ese mes, no una serie automática como el salario mínimo. Si tu recibo de un mes posterior usa otro máximo, manda el recibo. La calculadora avisa cuando aplica el tope al bruto que cargaste. No avisa si el tope de tu empleador es distinto del de la pantalla: esa comparación la tenés que hacer vos, dividiendo la jubilación del recibo por 0,11.",
      ],
    },
  ],
  smvm: [
    {
      h: "El mínimo en la calculadora y en la vida",
      paragraphs: [
        "La calculadora de sueldo compara el bruto que escribís contra el SMVM mensual de la serie oficial. Si está debajo, muestra un aviso. No bloquea la cuenta: igual calcula el 17% y el neto. El aviso es para que no normalices un número de jornada completa por debajo del piso sin mirarlo. En la referencia de noviembre de 2026 el mensual es $398.800 y la hora $1.994. Si la pantalla muestra otro, la serie ya publicó uno nuevo y ese es el que hay que usar.",
        "El neto del mínimo no es el mínimo. Con el 17% de aportes y sin otros descuentos, $398.800 dejan cerca de $331.000 en mano. Un alquiler comparado contra $398.800 está comparado contra el bruto. Comparado contra $331.000, el mismo alquiler pesa más. Esa es la misma trampa de siempre, ahora con el piso legal en lugar de una oferta.",
        "Jornada parcial: el piso suele mirarse en proporción a las horas, no como si media jornada debiera cobrar el mensual completo. Un mes de alta el día 20 tampoco tiene que mostrar el mensual entero. La alerta del sitio no resuelve esos casos. Si el empleo es de tiempo completo, registrado, y el básico de convenio más el mínimo nacional dejan el bruto por debajo sin una razón de jornada, ahí sí el aviso importa, y el lugar para discutirlo es el recibo y el convenio, no una captura de la calculadora.",
        "Los convenios colectivos pueden fijar básicos por categoría muy por encima del SMVM. El sitio no los carga: son cientos de escalas y se actualizan por su cuenta. Decir que «el mínimo es lo que corresponde» cuando tu gremio tiene un básico más alto es usar el piso nacional para bajar una escala. El SMVM es el suelo general, no el techo ni el sueldo de tu categoría.",
      ],
    },
  ],
  "ganancias-cuarta": [
    {
      h: "Qué son las deducciones, sin convertirlas en una cuenta",
      paragraphs: [
        "Antes de la escala, a la ganancia bruta del año se le restan deducciones. Las más habladas son las cargas de familia (cónyuge, hijos, y otras que la ley admita en cada período), un mínimo no imponible y una deducción especial de los trabajadores en relación de dependencia. En algunos períodos también entraron alquileres u otros gastos, con topes y requisitos que cambian. No voy a poner acá un importe: esos montos se actualizan y un número viejo en una guía es peor que ninguno.",
        "Esas deducciones no se adivinan. Se informan en el servicio que usa el empleador —durante años, el SIRADIG— para que la retención mensual se acerque a lo que va a dar la liquidación anual. Si no declaraste un hijo, el empleador retiene como si no existiera. El sitio no pide CUIL, no se conecta a ese servicio y no guarda una ficha tuya. Por eso no hay un botón de «restar Ganancias».",
        "La escala es progresiva: cada tramo de ganancia neta paga un porcentaje distinto, y solo ese tramo. No es «el 35% de todo el sueldo» porque entraste en el último tramo que escuchaste en la radio. Dos brutos iguales pueden retener distinto. Un mismo bruto puede retener distinto en enero que en noviembre si se cargaron deducciones a mitad de año o si la escala se actualizó.",
        "En el recibo, la retención es un renglón aparte de jubilación, PAMI y obra social. Si el neto de Caja Clara y el depósito no coinciden, buscá ese renglón antes de corregir el 17%. El aguinaldo también puede tenerlo. Para una oferta alta, pedí el neto estimado además del bruto. Para tu propio recibo, el documento manda. Un contador o la liquidación del empleador cierran lo que esta página deja abierto a propósito.",
      ],
    },
  ],
  vacaciones: [
    {
      h: "Qué no hace esta guía con la plata",
      paragraphs: [
        "Los días del artículo 150 son el mínimo legal en días corridos para quien cumplió el requisito de trabajo del año. Un convenio puede dar más. La paga es la remuneración de ese período, abonada antes de que empiecen las vacaciones. Algunos convenios agregan un extra con otro nombre. No hay en esta guía un «plus vacacional del 10%» porque ese porcentaje no es universal: si tu recibo lo trae, es de tu convenio, no de una fórmula del sitio.",
        "Por eso Caja Clara no convierte los 14, 21, 28 o 35 días en pesos. Hacer «sueldo dividido 30 por 14» ignora cómo tu empleador mensualiza, qué códigos integran y si el mes de vacaciones tiene otros plus. El resultado queda lindo y no coincide con el recibo. Si querés estimar el impacto en el semestre del aguinaldo, mirá el recibo del mes en que te las pagaron y usá ese bruto si fue el más alto.",
        "Quien factura no tiene estos días pagos por un empleador. Si comparás un sueldo con una tarifa, esas semanas tienen que estar adentro del neto que querés o tenés que aceptar que no entra plata. La calculadora de tarifa no las reserva sola. Bajar las horas facturables del año, o subir el neto deseado, son las dos maneras de no regalarlas. La escala de días sirve para no dejar el número en cero, no para multiplicar por un porcentaje inventado.",
        "Tampoco calculamos vacaciones no gozadas al egreso ni la licencia por enfermedad. Tienen reglas propias, plazos y cómputo de antigüedad que un formulario corto iba a simplificar de más. Si el conflicto es ese, el recibo, el convenio y quien te asesore están por encima de esta nota.",
      ],
    },
  ],
  recategorizacion: [
    {
      h: "Un ejemplo para no llegar justo",
      paragraphs: [
        "Supongamos $18.000.000 facturados en doce meses, solo por ingresos, en el cuadro vigente desde el 1 de agosto de 2026. La B no alcanza (el tope está cerca de $17,6 millones). La C sí, con tope de $24.670.494,31. El margen es cerca de $6,67 millones. Una cuota de servicios de esa letra es $66.020,12. Si en los próximos meses vas a facturar un trabajo de $8 millones, por ingresos te vas de la C antes de la próxima foto de doce meses, aunque este mes estés tranquilo. La calculadora, con el número ya sumado, te muestra la letra nueva. Con el número de hoy, te muestra el margen para que hagas esa suma vos.",
        "Enero y julio miran hacia atrás. No miran «cómo viene el año» en el sentido de un promedio optimista. Si el trabajo grande ya está facturado, entra en los doce meses. Si todavía no lo facturaste, no entra, pero el precio que cotices hoy debería saber que la cuota de mañana puede ser otra. Esperar al vencimiento del trámite para rehacer la tarifa es pagar la diferencia de tu bolsillo.",
        "La escala de pesos de enero puede no ser la de agosto. Esta guía cita la tabla que el sitio muestra ahora, leída de ARCA para el período que empieza el 1 de agosto de 2026. No cites estos importes en enero como si fueran eternos. Citá el procedimiento: sumar doce meses, mirar superficie, energía y alquileres si existen, quedarte con el parámetro más alto, y leer la cuota de la escala vigente ese día.",
        "Si la suma supera el tope de la K ($126.610.838,75 en esta escala), la conversación deja de ser la letra. Es el régimen. La calculadora lo marca. No presenta la baja del monotributo ni calcula el IVA de un responsable inscripto. Ese paso no se resuelve con una tabla.",
      ],
    },
  ],
};

const calc = {
  sueldo: { label: "Abrir la calculadora de sueldo", to: "/sueldo" as const },
  aguinaldo: { label: "Abrir la calculadora de aguinaldo", to: "/aguinaldo" as const },
  alquiler: { label: "Abrir la calculadora de alquiler", to: "/alquiler" as const },
  inflacion: { label: "Abrir la calculadora de inflación", to: "/inflacion" as const },
  monotributo: { label: "Abrir la calculadora de monotributo", to: "/monotributo" as const },
  freelance: { label: "Abrir la calculadora de tarifa", to: "/freelance" as const },
  comparar: { label: "Comparar dos ofertas", to: "/comparar" as const },
};

export const MORE_CALCULATORS = {
  "liquidacion-de-sueldo": calc.sueldo,
  "horas-extra": calc.sueldo,
  "costo-empresa": calc.sueldo,
  "escala-monotributo": calc.monotributo,
  "deducciones-ganancias": calc.sueldo,
  "expensas-y-servicios": calc.alquiler,
  "indices-del-contrato": calc.inflacion,
};

export const NEW_GUIDES: Guide[] = [
  {
    slug: "liquidacion-de-sueldo",
    title: "Una liquidación de sueldo, línea por línea",
    dek: "Un bruto de $1.200.000, los tres aportes y el neto. Después, qué cambia si aparece un plus o el sindicato.",
    minutes: 9,
    related: [
      { label: "Cómo leer el recibo", slug: "leer-el-recibo" },
      { label: "La base imponible", slug: "base-imponible" },
      { label: "Ganancias en el recibo", slug: "ganancias-cuarta" },
    ],
    sections: [
      {
        h: "El caso base",
        paragraphs: [
          "Esta nota sigue un solo número, el mismo con el que abre la calculadora de sueldo, para que puedas repetirlo en un papel. Bruto remunerativo: $1.200.000. No hay no remunerativo. No hay cuota sindical. No estamos calculando Ganancias. El bruto está debajo de la base imponible máxima de referencia de noviembre de 2026, así que la base y el bruto coinciden.",
          "Jubilación, 11%: 1.200.000 × 0,11 = 132.000. PAMI, 3%: 36.000. Obra social, 3%: 36.000. Suma de aportes del trabajador: 204.000. Neto estimado: 1.200.000 − 204.000 = 996.000. Son 17 puntos justos. Si tu recibo, con el mismo bruto y sin otros descuentos, no da estos tres renglones, la base que usó el empleador no es la que estás mirando.",
        ],
      },
      {
        h: "Cuando aparece un plus",
        paragraphs: [
          "Un no remunerativo de $80.000 no entra en la base. Los aportes siguen en 204.000. El neto pasa a 1.076.000: el plus se suma después. Eso solo es cierto si el recibo no le descuenta jubilación a ese código. Si al lado del plus hay un aporte, no era no remunerativo y la calculadora, con el casillero lleno, te está mintiendo a favor.",
          "Un presentismo que sí aporta se carga en el bruto, no en el otro casillero. El bruto pasa a 1.280.000, el 17% es 217.600 y el neto es 1.062.400. La diferencia contra tratarlo como no remunerativo es de 13.600 pesos, que son exactamente el 17% de 80.000. Ese es el costo de clasificar mal un código.",
        ],
      },
      {
        h: "El sindicato y lo que sigue faltando",
        paragraphs: [
          "Cuota sindical del 2% sobre el bruto de 1.200.000: 24.000. No es el 2% del neto. El neto baja de 996.000 a 972.000. El 2% no es una ley nacional. Es un ejemplo. Si tu recibo dice 1,5% o 3%, o si no estás afiliado, usá ese dato o dejá el casillero apagado. Inventar el porcentaje para que «quede más real» lo único que hace es que deje de coincidir con el recibo.",
          "Ganancias, un embargo, la cuota de un préstamo de la mutual o un adelanto no están en ninguno de estos números. Si el depósito es 900.000 y los tres aportes cierran en 204.000, faltan 96.000 en otros renglones. Esos 96.000 son el trabajo de lectura del recibo. La calculadora ya hizo la parte plana. No la uses para forzar el neto hasta que coincida: vas a esconder el renglón que querías encontrar.",
        ],
      },
      {
        h: "Por encima del tope, el mismo método",
        paragraphs: [
          "Con un bruto de $6.000.000 y el tope de referencia de $4.861.685, los aportes dejan de ser el 17% del bruto. Son el 17% del tope: cerca de $826.486. El neto estimado, sin otros descuentos, queda cerca de $5.173.500. Si alguien resta 1.020.000 (el 17% de seis millones), está descontando de más unos 193.500 pesos. El sitio avisa cuando aplica el tope. El aviso no reemplaza el tope que figure en tu propio recibo si el mes ya cambió la base.",
          "Nada de esto es una liquidación para firmar. Es el camino para leer la que te dieron. El orden, otra vez: bruto, tres aportes, recién después el resto. La guía del recibo recorre los nombres de cada descuento. La de la base imponible explica el tope con más detalle. La de Ganancias explica por qué el último renglón no tiene un porcentaje único.",
        ],
      },
    ],
  },
  {
    slug: "horas-extra",
    title: "Cómo entran las horas extra al bruto, y por qué no las calculamos",
    dek: "El recargo existe en la ley. El valor de cada hora sale de tu recibo y de tu convenio, no de un porcentaje suelto.",
    minutes: 9,
    related: [
      { label: "Una liquidación línea por línea", slug: "liquidacion-de-sueldo" },
      { label: "La base imponible", slug: "base-imponible" },
    ],
    sections: [
      {
        h: "Primero el valor de la hora común",
        paragraphs: [
          "Una hora extra no se calcula sobre el neto. Se calcula sobre el valor de la hora normal, y después se le aplica el recargo. El sitio muestra, al lado del salario mínimo, una hora de ese mínimo: en la referencia de noviembre de 2026, $1.994. Esa hora es del SMVM, no la tuya. Tu hora sale de tu sueldo y de la jornada que diga el contrato o el convenio. Dividir el bruto mensual por 160, por 180 o por 200 cambia el resultado, y el divisor correcto no es el que te quede redondo.",
          "Por eso la calculadora de sueldo no tiene un casillero de horas extra. Si ya te las liquidaron, están dentro del bruto de ese mes, o en un código al lado. Cargá el bruto ya sumado. Si todavía no te las liquidaron y querés estimarlas, necesitás el valor hora que usa tu empleador, no el del salario mínimo, salvo que tu sueldo sea exactamente el mínimo y la jornada sea la de esa hora.",
        ],
      },
      {
        h: "El recargo legal, como piso",
        paragraphs: [
          "La ley de contrato de trabajo pone un recargo mínimo: 50% sobre la hora común en los días hábiles, y 100% en el sábado después de las 13, el domingo y los feriados. Es un piso. Un convenio puede pagar más. No puede, para quien está alcanzado por esa ley, pagar la hora extra como si fuera una hora común. Caja Clara no aplica estos porcentajes en la calculadora porque le falta el valor hora de tu recibo y la cantidad de horas de cada tipo.",
          "Un ejemplo solo para ver la forma, no para copiar el divisor. Si la hora común de tu recibo fuera $4.000, una hora al 50% vale $6.000 y una hora al 100% vale $8.000. Diez horas al 50% son $60.000 de bruto adicional, no de neto. Esos $60.000 entran a la base de aportes si el concepto es remunerativo, que es lo habitual, y después se les aplica el 17% mientras no superes el tope. El neto de esas horas no es $60.000. Es $60.000 menos los aportes, y menos Ganancias si el recibo ya retiene.",
        ],
      },
      {
        h: "El mes en que las horas cambian el aguinaldo",
        paragraphs: [
          "Las horas extra remunerativas de un mes pueden convertir a ese mes en la mejor remuneración del semestre. El SAC mira ese pico, no el básico. Si en agosto hubo un pico por horas y en diciembre el sueldo volvió al básico, el aguinaldo de diciembre puede estar mirando agosto. Cargar el básico en la calculadora de aguinaldo, en ese caso, la deja corta.",
          "También al revés: estimar el año como si todos los meses tuvieran el pico de horas es armar un neto que no vas a cobrar cuando las horas bajen. Para comparar dos ofertas, la página de comparar usa las horas que cargues como jornada, no como extra con recargo. Si una oferta «paga más» solo porque asume diez horas extra todas las semanas, poné esas horas en el divisor y no celebres el bruto.",
        ],
      },
      {
        h: "Qué hacer con el número",
        paragraphs: [
          "Si las horas ya están en el recibo, sumá el bruto total y pasalo por la calculadora de sueldo. Contrastá jubilación, PAMI y obra social. Si no cierran, el tope o un código no remunerativo son los primeros sospechosos, no el recargo. Si las horas todavía no están liquidadas, pedí el valor hora por escrito o mirá el último recibo que las haya tenido. No uses la hora del SMVM para un sueldo que no es el mínimo.",
          "Esta nota no dice si te corresponden las horas, si estaban autorizadas ni si el tope de jornada de tu actividad es otro. Eso es el convenio y, si hay conflicto, quien te asesore. Acá solo se separa el recargo, que existe, del neto, que llega después de los aportes. El 50% y el 100% son del valor hora, no un 50% más de sueldo mensual.",
        ],
      },
    ],
  },
  {
    slug: "costo-empresa",
    title: "Qué pone el empleador encima de tu bruto",
    dek: "Las contribuciones patronales no salen de tu neto. Explican por qué una factura y un sueldo no cuestan lo mismo.",
    minutes: 8,
    related: [
      { label: "Sueldo o factura", slug: "sueldo-o-factura" },
      { label: "Cómo leer el recibo", slug: "leer-el-recibo" },
    ],
    sections: [
      {
        h: "Dos bolsillos distintos",
        paragraphs: [
          "De tu bruto salen los aportes del trabajador: 11% de jubilación, 3% de PAMI y 3% de obra social, con tope. Encima de tu bruto, la empresa pone contribuciones patronales. No las ves en el neto. No las podés «recuperar» facturando. Están para comparar el costo de un empleo con el costo de una factura, no para restarlas de lo que te depositan.",
          "Caja Clara usa un rango habitual de cerca del 18% al 20,40%, según actividad y tamaño. No es la liquidación de cargas de un CUIT concreto: hay alícuotas, topes y reducciones que dependen de la actividad, de la zona y de regímenes promocionales. El sitio muestra el rango para que el orden de magnitud exista. Si estás negociando un costo laboral fino, este rango no alcanza y un contador de la empresa tiene la alícuota real.",
        ],
      },
      {
        h: "El número sobre $1.200.000",
        paragraphs: [
          "Bruto $1.200.000. Aportes tuyos, 17%: $204.000. Neto estimado: $996.000. Contribución al 18%: $216.000. Contribución al 20,40%: $244.800. Costo aproximado para la empresa, bruto más contribución alta: cerca de $1.444.800, antes de otros conceptos que la empresa pague (ART, asignaciones, un acuerdo). Ese costo no es tu sueldo. Tu sueldo en mano sigue siendo $996.000, y menos si hay Ganancias.",
          "Si alguien dice «te pago lo mismo que facturás» y tu factura es $1.200.000, no te está ofreciendo tu neto actual. Te está ofreciendo un bruto de $1.200.000, que en mano son cerca de $996.000, mientras a la empresa el empleo le cuesta bastante más que la factura. Al revés, si tu factura es $996.000, no empataste el empleo: te faltan la cuota del monotributo, las horas que no facturás y los meses sin trabajo. Las dos comparaciones flojas se parecen, y las dos dejan a alguien convencido con el número equivocado.",
        ],
      },
      {
        h: "Qué no entra en el 18% ni en el 20,40%",
        paragraphs: [
          "El aguinaldo es otro costo del empleador, porque también lo paga, y también tiene aportes y contribuciones. Las vacaciones también. Una comparación mes a mes que ignora el SAC está comparando doce meses de factura contra doce sueldos, cuando el empleo en el año paga más meses. La guía de sueldo o factura lo dice de otra manera: el año del freelance tiene que rendir más que doce netos si quiere acercarse.",
          "ART, seguro de vida obligatorio y otros conceptos pueden sumar. No están en la calculadora. El rango del sitio es solo el de las contribuciones patronales que usa como referencia. Sumarle «un 30% de costo empresa» genérico, de memoria, mezcla cosas distintas y no se puede contrastar con un recibo. Mejor el rango explícito, y la frase de que no sale de tu bolsillo.",
        ],
      },
      {
        h: "Para qué sirve saberlo",
        paragraphs: [
          "Sirve cuando pasás de empleado a factura, o al revés, y el otro lado habla de «el mismo número». Pedí que los dos números estén en la misma unidad: plata en tu banco, por mes y por año. El costo empresa explica la reticencia de quien contrata. No te aumenta el neto. Si el bruto ofrecido ya descuenta «las cargas» antes de decirte el número, preguntá si ese número es bruto o neto. La calculadora de sueldo asume que lo que cargás es bruto.",
          "No uses el costo empresa para calcular una indemnización ni una carga social a depositar. No es una declaración jurada. Es el contexto del 17% que sí te descuentan. El detalle de ese 17% está en la liquidación línea por línea. El cruce con facturar está en la guía de sueldo o factura y en la tarifa por hora.",
        ],
      },
    ],
  },
  {
    slug: "escala-monotributo",
    title: "Cómo se lee la escala del monotributo, letra por letra",
    dek: "Topes y cuotas del cuadro vigente desde agosto de 2026. La letra la define el parámetro más alto, no solo la factura del mes.",
    minutes: 10,
    related: [
      { label: "El monotributo en la práctica", slug: "monotributo-en-la-practica" },
      { label: "Recategorización", slug: "recategorizacion" },
    ],
    sections: [
      {
        h: "Qué hay en cada fila",
        paragraphs: [
          "Cada categoría tiene un tope de ingresos brutos de doce meses y una cuota mensual. La cuota que muestra Caja Clara es la integral publicada: impuesto integrado, obra social y aporte previsional. En la A y en la B, servicios y venta de cosas pagan la misma cuota. Desde la C, servicios paga más que bienes. El cuadro del sitio es el vigente desde el 1 de agosto de 2026, leído de ARCA, con un respaldo si esa página no responde.",
          "La calculadora no promedia el mes. Busca el primer tope que alcance para cubrir la facturación de doce meses que escribís. Si estás en el medio de dos letras, no «redondea para abajo». Si te pasás por un peso del tope, la letra es la de arriba. El margen que muestra es tope menos lo que cargaste, solo por ingresos.",
        ],
      },
      {
        h: "Los topes de esta escala",
        paragraphs: [
          "En pesos, el cuadro que usa el sitio deja estos topes anuales, redondeados al peso para leerlos: A hasta $12.009.410; B hasta $17.595.183; C hasta $24.670.494; D hasta $30.628.651; E hasta $36.028.231; F hasta $45.151.659; G hasta $53.995.799; H hasta $81.924.660; I hasta $91.699.762; J hasta $105.012.519; K hasta $126.610.839. Los centavos están en la tabla de la calculadora. Para encuadrarte, usá esa tabla, no este redondeo.",
          "Un ejemplo que ya usamos en la calculadora: $18.000.000 caen en la C, porque la B se queda corta cerca de los $17,6 millones y la C llega hasta $24,67 millones. La cuota de servicios de la C es $66.020,12. La de bienes, $64.530,58. No es la cuota de la A ($49.527,18), aunque este mes hayas facturado poco. Doce meses mandan.",
        ],
      },
      {
        h: "Dónde la cuota se separa de verdad",
        paragraphs: [
          "La diferencia entre servicios y bienes es chica en la C y deja de serlo más arriba. En la H, la cuota de servicios publicada es $522.706,68 y la de bienes $317.895,01. En la K, servicios llega a $1.614.446,04 y bienes a $702.103,24. Elegir «venta de cosas» en la calculadora cuando prestás servicios no es un ahorro: es otra actividad. Si hacés las dos, el encuadre no se resuelve apretando el botón que queda más barato. ARCA mira qué facturás.",
          "Esas cuotas son las de la escala íntegra. Si no pagás obra social o el componente previsional porque estás exceptuado, tu débito es menor. Si arrastrás deuda, es mayor. La tabla no lo sabe. Confirmá el importe en ARCA antes de tomar la cuota de acá como el débito del mes. La tarifa por hora, si la armás con una cuota exceptuada que en realidad no tenés, queda corta todos los meses.",
        ],
      },
      {
        h: "Los otros parámetros y el fin de la K",
        paragraphs: [
          "Ingresos no son el único parámetro. Superficie afectada, energía eléctrica consumida y alquileres devengados pueden dejarte en una letra más alta. Manda la más alta. La calculadora no los pide. Si trabajás en un local, la letra de esta escala por facturación puede ser un piso, no el encuadre. Anotá esos datos antes de enero o de julio, que es cuando se recategoriza, mirando los doce meses anteriores.",
          "Por encima de $126.610.838,75 de ingresos en esta escala no hay categoría siguiente. Hay otro régimen. La calculadora lo dice. No calcula el costo de ser responsable inscripto, que no es «la cuota de la K más un poco». Si estás cerca, el margen es el dato urgente, y el precio del próximo trabajo grande tiene que saberlo. La escala de enero puede traer otros pesos. El método —doce meses, el parámetro más alto, la cuota de la tabla de ese día— no cambia porque cambien los importes.",
        ],
      },
    ],
  },
  {
    slug: "deducciones-ganancias",
    title: "Qué se deduce en Ganancias y por qué no lo restamos del neto",
    dek: "Cargas de familia, mínimo no imponible y deducción especial cambian la retención. Sin esos datos, un porcentaje es un invento.",
    minutes: 9,
    related: [
      { label: "Por qué no calculamos Ganancias", slug: "ganancias-cuarta" },
      { label: "Una liquidación línea por línea", slug: "liquidacion-de-sueldo" },
    ],
    sections: [
      {
        h: "El impuesto no es un cuarto aporte",
        paragraphs: [
          "Jubilación, PAMI y obra social son tres alícuotas planas, con un tope. Se pueden aplicar a un bruto y obtener un neto reproducible. El Impuesto a las Ganancias de cuarta categoría no entra en esa lista. Primero se arma una ganancia del año, se restan deducciones y sobre lo que queda se aplica una escala por tramos. Recién ahí hay un impuesto. La retención mensual es un anticipo de esa cuenta, no un 17% más.",
          "Caja Clara se niega a mostrar «neto con Ganancias» porque le faltarían los datos que cambian el resultado de una persona a la otra. Dos empleados con el mismo bruto y distintas cargas de familia no tienen la misma retención. Un porcentaje fijo acierta en algún sueldo y erra en el de al lado. Preferimos un neto que diga lo que es.",
        ],
      },
      {
        h: "Qué se resta antes de la escala",
        paragraphs: [
          "En el esquema general de cuarta categoría se restan, cuando corresponden, un mínimo no imponible, una deducción especial para el trabajador en relación de dependencia y deducciones por cargas de familia. En distintos períodos la ley o el decreto de turno admitieron otros conceptos, como una parte del alquiler, con topes, requisitos y montos que se actualizan. No copio esos importes en esta guía: se desactualizan y un número viejo parece una deducción que ya no existe, o esconde una que sí existe.",
          "Esas deducciones las tiene que conocer el empleador para retener mejor. El canal habitual fue el SIRADIG: ahí se informan las cargas y otros conceptos. Si no lo hiciste, la retención sale como si no estuvieran. El sitio no se conecta a ese servicio, no pide tu CUIL y no guarda una declaración. Cargar «tengo dos hijos» en una calculadora pública, sin el monto vigente de la deducción y sin el resto de tu año, produciría un neto falso con pinta de preciso.",
        ],
      },
      {
        h: "Cómo se ve en el recibo",
        paragraphs: [
          "La retención aparece con su propio código, separada de la jubilación. Si los tres aportes del 17% coinciden con la calculadora y el depósito no, el primer lugar donde mirar es ese código. También puede haber un ajuste por una liquidación anual, o por deducciones cargadas tarde, que corrige meses anteriores en un solo recibo. Ese mes el neto no se parece a ningún porcentaje estable.",
          "El aguinaldo puede tener su propia retención. Contar el SAC como medio sueldo limpio, cuando el semestre ya venía con Ganancias, es planear gastos con plata que el recibo de junio o de diciembre no va a traer. La calculadora de aguinaldo repite el mismo límite: aportes sí, Ganancias no.",
        ],
      },
      {
        h: "Qué hacer en la práctica",
        paragraphs: [
          "Para leer tu neto, usá el recibo. Para entender la parte plana, usá la calculadora de sueldo y la liquidación línea por línea. Para una oferta que todavía no tiene recibo, pedí el neto estimado si el bruto es alto: la diferencia entre dos ofertas puede estar más en la retención que en el 17%. Para saber si te conviene informar una carga, el lugar es el servicio de tu empleador o un contador, con los montos de este año.",
          "Si más adelante el sitio calcula Ganancias, va a tener que pedir deducciones, mostrar la escala con fecha y decir que es una estimación de la retención, no el impuesto anual. Hasta que eso exista, no hay un atajo. Un atajo con un porcentaje de memoria es el tipo de número que después se discute como si fuera el recibo.",
        ],
      },
    ],
  },
  {
    slug: "expensas-y-servicios",
    title: "El alquiler no es el único número del mes",
    dek: "Expensas, servicios y el aumento del contrato se comen el neto juntos. La calculadora mide lo que vos sumes.",
    minutes: 8,
    related: [
      { label: "Alquiler y sueldo", slug: "alquiler-y-sueldo" },
      { label: "El índice del contrato", slug: "indices-del-contrato" },
    ],
    sections: [
      {
        h: "El porcentaje mira un solo monto",
        paragraphs: [
          "La calculadora de alquiler toma el alquiler de este mes, le aplica el porcentaje de aumento que escribís y divide el resultado por el sueldo en mano. No sabe si además pagás expensas, ABL, luz o un seguro. Si esas cosas son grandes y las dejás afuera, el porcentaje queda amable y el mes no. La forma de meterlas es sumarlas al monto del alquiler antes de mirar el resultado, o hacer la cuenta dos veces y quedarte con la que incluye todo lo fijo de la vivienda.",
          "Ejemplo con los valores iniciales. Alquiler $450.000 más 10% = $495.000. Neto $996.000. Peso: 49,7%. Si la expensa ordinaria es $80.000 y no se va a ir, el costo de vivir ahí el mes que viene es $575.000, el 57,7% de ese neto. El 30% de $996.000 seguiría siendo $298.800. La alarma no cambió de naturaleza: cambió la distancia. El 30% sigue sin ser una ley.",
        ],
      },
      {
        h: "Qué sumar y qué no",
        paragraphs: [
          "Sumá lo que vas a pagar todos los meses por estar en esa casa y que no dependa de un capricho de la semana: expensa ordinaria, una expensa extraordinaria que ya está votada y se cobra en cuotas, impuestos que el contrato te pase. Un arreglo puntual de un mes no es el costo permanente. Meterlo una sola vez infla el porcentaje para siempre si lo dejás cargado.",
          "Si son dos los que pagan, no uses el alquiler entero contra un solo neto salvo que ese neto sea el único ingreso del hogar. Cargá tu parte del alquiler y de la expensa, o sumá los dos netos. Las dos versiones responden preguntas distintas: «qué parte de mi sueldo» y «qué parte del ingreso de la casa». Mezclarlas es la manera de asustarse o de quedarse tranquilo con el número del otro.",
        ],
      },
      {
        h: "El aumento no le llega igual a todo",
        paragraphs: [
          "El porcentaje de la calculadora se aplica al monto que cargaste. Si cargaste alquiler más expensas, le estás aplicando el aumento del alquiler también a la expensa. A veces es aproximadamente cierto, porque la expensa también sube, y a veces no: la expensa sube por otro lado, el día en que la asamblea vota otro gasto. Si solo querés ver el ajuste del contrato, cargá el alquiler solo y sumá la expensa después, a mano, al resultado.",
          "El contrato puede ajustar cada tres, cuatro o seis meses. Esta página muestra un solo salto. El salto que viene, si el sueldo no se mueve, deja el porcentaje más alto aunque el departamento sea el mismo. Para ver una repetición de un ritmo mensual, la proyección de inflación compone el porcentaje. No uses esa proyección como si fuera el índice de tu cláusula: el índice es el que el contrato nombre, en la fecha que el contrato diga.",
        ],
      },
      {
        h: "El neto que hay que escribir",
        paragraphs: [
          "El denominador es lo que llega, no el bruto. $1.200.000 de bruto dejan cerca de $996.000 con el 17% y sin otros descuentos. Si el recibo tiene Ganancias o un préstamo, el denominador es menor y el alquiler pesa más. Cargar 1.200.000 en «sueldo en mano» es el error que deja el porcentaje en 41% en lugar de cerca de 50%, con el mismo departamento.",
          "Nada de esto dice si el contrato es conveniente, si el índice es legal o si te conviene mudarte. Dice qué parte del depósito se va en la vivienda cuando sumás lo que de verdad pagás. El resto de la discusión —depósito, plazo, quién paga qué impuesto— está en el contrato, no en la calculadora. La guía de alquiler y sueldo recorre el 30% como alarma. La del índice explica por qué el porcentaje no lo busca el sitio.",
        ],
      },
    ],
  },
  {
    slug: "indices-del-contrato",
    title: "El índice del alquiler no es el IPC que viste este mes",
    dek: "La cláusula dice qué índice y qué fecha. La calculadora aplica el porcentaje que escribas, no el que esté en los diarios.",
    minutes: 9,
    related: [
      { label: "Cómo leer el IPC", slug: "leer-el-ipc" },
      { label: "Expensas y servicios", slug: "expensas-y-servicios" },
    ],
    sections: [
      {
        h: "Tres cosas distintas",
        paragraphs: [
          "El IPC nivel general nacional es un índice de precios al consumidor que publica el INDEC. Una variación mensual de ese índice es la cuenta entre dos meses publicados. El ajuste de un alquiler es lo que diga el contrato: puede nombrar el IPC, otro índice, o un esquema que ya no se usa en contratos nuevos y sigue vigente en uno viejo. Caja Clara no decide cuál te toca. No busca ICL, Casa Propia ni el coeficiente de un banco.",
          "La calculadora de inflación muestra el IPC y deja proyectar un ritmo. La de alquiler aplica un porcentaje a un monto. El puente entre las dos lo tenés que cruzar vos, leyendo la cláusula. Si la cláusula dice IPC de un mes puntual, el número no es «el último que haya» ni el promedio del semestre. Es ese mes. Si dice otro índice, el IPC sirve como contexto y no como el aumento.",
        ],
      },
      {
        h: "Cómo no leer el IPC",
        paragraphs: [
          "El índice nivel general, base diciembre 2016 = 100, no es un porcentaje. El porcentaje es la variación. Si el índice pasa de 100 a 102, la variación es 2%, no 102. Confundir el nivel con la variación produce aumentos absurdos. La guía del IPC lo separa con calma. La herramienta de fechas de la calculadora convierte un monto entre dos meses ya publicados, dividiendo índices, sin pedirte que interpretes el nivel como un porcentaje.",
          "Doce variaciones no se suman. Un 2% mensual durante un año es cerca de 26,8%, porque cada mes se aplica sobre lo ya aumentado. Si tu contrato ajusta una vez por año por la inflación acumulada, la cuenta es esa, la compuesta, no la suma de los titulares de cada mes. Si ajusta por un mes suelto, no acumules el año. La cláusula elige. La proyección del sitio, si le dejás un ritmo parejo, compone. No lee tu contrato.",
        ],
      },
      {
        h: "Un orden para el día del aumento",
        paragraphs: [
          "Leé qué índice nombra el contrato y qué fecha de publicación usa. Buscá ese número en la fuente de ese índice, no en un resumen de otro. Escribí el porcentaje en la calculadora de alquiler, junto con el alquiler actual y el neto que de verdad te depositan. Mirá el peso sobre el neto. Si hay expensas, decidí si las sumás, como explica la otra guía, sin aplicarle al expensa un índice que no le corresponde.",
          "Si el contrato y el IPC reciente se parecen, no ganaste nada mágico: se parecen. Si el contrato da un aumento bastante más alto que el IPC de los últimos meses, el porcentaje no está «mal» por eso. Puede ser otro índice, otra ventana de meses, o una cláusula de un esquema anterior. Discutirlo con el número del diario, sin abrir el contrato, es discutir otro alquiler.",
        ],
      },
      {
        h: "Qué no va a hacer el sitio",
        paragraphs: [
          "No va a decirte si tu cláusula se puede renegociar, si un decreto cambió los contratos nuevos o si un índice dejó de publicarse. Eso se mueve, y una guía que cite el régimen de alquileres de un año como si fuera eterno envejece mal. Lo que no se mueve es el método: el porcentaje sale del contrato, el neto sale del depósito, el peso es la división de las dos cosas.",
          "El IPC que muestra la calculadora es el nivel general nacional, hasta el último mes que el INDEC difundió. No es el IPC de tu ciudad, aunque exista una desagregación regional, salvo que tu cláusula lo nombre y vos escribas esa variación a mano. Para la fuente de la serie, Aviso y fuentes detalla el catálogo. Para el 30% como alarma y no como ley, la guía de alquiler y sueldo.",
        ],
      },
    ],
  },
];
