import { useState } from "react";
import { Button } from "@/components/ui";

export function LicenseKey({ value, compact = false }: { value: string; compact?: boolean }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const area = document.createElement("textarea");
      area.value = value;
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className={compact ? "" : "mt-6 rounded-lg border border-brass bg-surface p-4"}>
      {compact ? null : (
        <p className="text-xs uppercase tracking-widest text-muted">Clave de licencia</p>
      )}
      <p className="mt-2 select-all break-all font-mono text-xl tracking-wide sm:text-2xl">
        {value}
      </p>
      <Button className="mt-4 w-full sm:w-auto" onClick={copy}>
        {copied ? "Copiada" : "Copiar clave"}
      </Button>
      {compact ? null : (
        <p className="mt-3 text-sm leading-relaxed text-muted">
          En la PC principal, abrí Gestión Pro y andá a Configuración › Licencia. Pegá la clave y
          confirmá.
        </p>
      )}
    </div>
  );
}
