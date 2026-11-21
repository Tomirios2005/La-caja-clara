export type Faq = { q: string; a: string[] };

export const FAQ: Faq[] = [
  {
    q: "¿El neto de Caja Clara es el que me van a depositar?",
    a: [
      "Es una estimación con los aportes del régimen general: 11% de jubilación, 3% de PAMI y 3% de obra social, hasta la base imponible máxima. El depósito puede ser menor si el recibo tiene Impuesto a las Ganancias, cuota sindical, embargo, préstamo o un descuento del convenio que no cargaste.",
      "Si el número no coincide, manda el recibo. La calculadora no está conectada a tu empleador ni a ANSES.",
    ],
  },
  {
    q: "¿Por qué no calculan Ganancias?",
    a: [
      "La retención de cuarta categoría depende de las deducciones que declares (cargas de familia, alquiler en algunos períodos, gastos admitidos) y de una escala que se actualiza. Sin esos datos, un número «de Ganancias» sería un invento. En el recibo la retención figura aparte. La guía de Ganancias explica qué mirar y qué no promete esta página.",
    ],
  },
  {
    q: "¿El aguinaldo es la mitad del sueldo de este mes?",
    a: [
      "Es la mitad de la mejor remuneración mensual del semestre, no del último mes, y después se le aplican aportes. Si no trabajaste los seis meses, se prorratea. La calculadora prorratea por meses enteros; el recibo puede hacerlo por días si el alta o la baja cayeron a mitad de un mes.",
    ],
  },
  {
    q: "¿De dónde salen el salario mínimo y el monotributo?",
    a: [
      "El SMVM se lee de la serie oficial de la Secretaría de Trabajo. Las cuotas y los topes del monotributo se leen del cuadro de ARCA vigente desde el 1 de agosto de 2026, con un cuadro de respaldo si esa página no responde. El IPC sale del INDEC. El detalle de cada fuente está en Aviso y fuentes.",
    ],
  },
  {
    q: "¿La categoría de monotributo mira solo lo que facturé?",
    a: [
      "En esta calculadora, sí: ubica la letra según la facturación de doce meses y distingue servicios de venta de cosas. ARCA también puede encuadrarte por superficie, energía eléctrica o alquileres devengados, y manda el parámetro más alto. Si tenés un local, confirmá antes de pagar la cuota.",
    ],
  },
  {
    q: "¿El 30% del sueldo para el alquiler es una ley?",
    a: [
      "No. Es una regla vieja de presupuesto familiar. La calculadora muestra qué parte del neto se va en el próximo alquiler, con el porcentaje de aumento que escribas. No busca el IPC, el ICL ni ningún índice: ese porcentaje lo define tu contrato.",
    ],
  },
  {
    q: "¿Guardan los importes que escribo?",
    a: [
      "No. Lo que cargás en una calculadora se queda en tu navegador, en la página, y no se manda a un servidor. Si entrás con Google, en el servidor quedan el correo verificado y las compras que Mercado Pago ya confirmó, para abrirlas en otro equipo. Sin entrar, una compra confirmada queda solo en este navegador.",
    ],
  },
  {
    q: "¿Los avisos cambian el resultado?",
    a: [
      "No. El resultado sale de la cuenta, con las alícuotas públicas. Los espacios marcados «Publicidad» son de Google AdSense. Los marcados «Aviso» son de la tienda del propio sitio. Caja Pro esconde esos espacios en el navegador donde se activó. Sacarlos no cambia un peso del cálculo.",
    ],
  },
  {
    q: "¿Puedo usar el número para una presentación ante ARCA o un juicio?",
    a: [
      "No está pensado para eso. Es una ayuda para leer un sueldo, un alquiler o una factura antes de decidir. Una liquidación, una recategorización o un reclamo necesitan el recibo, la constancia de ARCA o un contador. Si encontrás un error de criterio, escribinos: el correo está en Contacto.",
    ],
  },
  {
    q: "¿Cada cuánto se actualiza el sitio?",
    a: [
      "El salario mínimo y el cuadro del monotributo se vuelven a leer de las publicaciones oficiales. El IPC se actualiza cuando el INDEC difunde otro mes. La base imponible máxima es una referencia del mes que figura en la calculadora de sueldo, no una serie automática. Las guías se corrigen cuando cambia el criterio de una cuenta, no para publicar por publicar.",
    ],
  },
];
