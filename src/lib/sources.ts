export type Source = { label: string; href: string };

const NORMATIVA = "https://www.argentina.gob.ar/normativa/nacional";
export const SOURCES = {
  lct: {
    label: "Ley de Contrato de Trabajo 20.744, texto actualizado (argentina.gob.ar)",
    href: `${NORMATIVA}/ley-20744-25552/actualizacion`,
  },
  jubilaciones: {
    label: "Ley 24.241, sistema de jubilaciones, texto actualizado (argentina.gob.ar)",
    href: `${NORMATIVA}/ley-24241-639/actualizacion`,
  },
  obrasSociales: {
    label: "Ley 23.660 de obras sociales, artículo 16 (argentina.gob.ar)",
    href: `${NORMATIVA}/ley-23660-62/actualizacion`,
  },
  contribuciones: {
    label: "Ley 27.541, artículo 19: contribuciones patronales (argentina.gob.ar)",
    href: `${NORMATIVA}/ley-27541-333564/actualizacion`,
  },
  baseAnses: {
    label: "Resolución ANSES 327/2026: base imponible de diciembre de 2026 (Boletín Oficial)",
    href: "https://www.boletinoficial.gob.ar/detalleAviso/primera/351086/20261201",
  },
  smvm: {
    label: "Serie del salario mínimo, Secretaría de Trabajo (datos.gob.ar)",
    href: "https://datos.gob.ar/series/api/series/?ids=57.1_SMVMM_0_M_34",
  },
  ganancias: {
    label: "Impuesto a las Ganancias (ARCA)",
    href: "https://www.arca.gob.ar/gananciasYBienes/ganancias/",
  },
  categorias: {
    label: "Montos y categorías vigentes del monotributo (ARCA)",
    href: "https://www.arca.gob.ar/monotributo/categorias.asp",
  },
  recategorizacion: {
    label: "Recategorización del monotributo (ARCA)",
    href: "https://www.arca.gob.ar/monotributo/ayuda/recategorizacion.asp",
  },
  ipc: {
    label: "Índice de precios al consumidor (INDEC)",
    href: "https://www.indec.gob.ar/indec/web/Nivel4-Tema-3-5-31",
  },
} satisfies Record<string, Source>;
