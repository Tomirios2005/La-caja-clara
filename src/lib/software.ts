/**
 * Gestión Pro: el punto de venta para Windows que se vende con licencia.
 * Lo que esté vacío se oculta en la página.
 */
export const GESTION_PRO = {
  id: "gestion-pro",
  name: "Gestión Pro",
  blurb:
    "Un punto de venta para Windows: productos, stock, ventas y varias cajas en red sobre la misma base. Lo hace el mismo autor de Caja Clara.",
  features: [
    "Ventas con escáner, tickets numerados y descuento de stock en el momento.",
    "Productos por unidad o por peso, con hasta tres decimales en kilos.",
    "Varias cajas en el local conectadas a una PC principal por la red.",
    "Usuarios master y cajeros, con copia de seguridad descargable.",
    "Asistente opcional por WhatsApp para consultar ventas y stock.",
    "Si se corta internet, sigue funcionando siete días.",
  ],
  requirements: ["Windows 10 u 11", "No pide permisos de administrador para instalarse"],
  /**
   * Prueba gratis: el mismo instalador de siempre, en el bucket R2 "gestionpro-descargas".
   * Para publicar una versión: subir el .exe al bucket y cambiar trialFile y trialVersion.
   * trialUrl vacío = la página muestra "próximamente".
   */
  trialUrl: "/descargas/gestion-pro",
  trialFile: "GestionPro-Setup-1.3.1.exe",
  trialVersion: "1.3.1",
  trialDays: 15,
};

export type LicensePlan = {
  id: string;
  name: string;
  /** Precio en pesos. */
  price: number;
  /** Máximo de PCs: la principal más las cajas. */
  maxMachines: number;
  /** Días de vigencia. 0 = no vence. */
  days: number;
  /** Texto que se guarda como plan en el servidor de licencias. */
  plan: string;
};

export const LICENSE_PLANS: LicensePlan[] = [
  {
    id: "gp-3pc-12m",
    name: "Hasta 3 PCs, 1 año",
    price: 100000,
    maxMachines: 3,
    days: 365,
    plan: "3pc-12m",
  },
  {
    id: "gp-5pc-12m",
    name: "De 3 a 5 PCs, 1 año",
    price: 150000,
    maxMachines: 5,
    days: 365,
    plan: "5pc-12m",
  },
  {
    id: "gp-5pc-6m",
    name: "Hasta 5 PCs, 6 meses",
    price: 60000,
    maxMachines: 5,
    days: 182,
    plan: "5pc-6m",
  },
];

export function getLicensePlan(id: string) {
  return LICENSE_PLANS.find((plan) => plan.id === id);
}

export function planIncludes(plan: LicensePlan) {
  const months = Math.round(plan.days / 30.4);
  return [
    `Hasta ${plan.maxMachines} PCs: la principal y ${plan.maxMachines - 1} cajas`,
    plan.days > 0
      ? months >= 12
        ? `Vale ${Math.round(months / 12)} año`
        : `Vale ${months} meses`
      : "Sin vencimiento",
    "La clave queda guardada en tu cuenta",
  ];
}
