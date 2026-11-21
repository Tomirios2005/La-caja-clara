import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { Kicker } from "@/components/ui";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/terminos")({
  head: () =>
    pageHead({
      title: "Términos de uso — Caja Clara",
      description:
        "Las calculadoras de Caja Clara son estimaciones informativas. No reemplazan un recibo, una constancia de ARCA ni un asesoramiento profesional.",
      path: "/terminos",
      keywords: ["términos de uso", "estimación", "Caja Clara"],
    }),
  component: TerminosPage,
});

function TerminosPage() {
  return (
    <Shell>
      <article className="mx-auto max-w-3xl px-4 py-8 md:px-6">
        <Kicker>Términos</Kicker>
        <h1 className="mt-2 font-serif text-4xl leading-tight">Términos de uso</h1>
        <div className="mt-6 space-y-4 leading-relaxed">
          <p>
            Al usar lacajaclara.com.ar aceptás que el sitio es informativo. Las calculadoras estiman con alícuotas y
            topes públicos. No son una liquidación de haberes, una recategorización ante ARCA ni un consejo contable,
            impositivo o laboral para tu caso.
          </p>
          <h2 className="pt-4 font-serif text-2xl">Qué podés esperar</h2>
          <p>
            Podés usar las calculadoras y leer las guías para entender un sueldo, un aguinaldo, un alquiler, un índice
            o una categoría de monotributo. El criterio está escrito en cada página y en{" "}
            <Link to="/legal" className="text-brass">
              Aviso y fuentes
            </Link>
            . Si el resultado no coincide con tu recibo, tu contrato o tu constancia, prevalece el documento oficial.
          </p>
          <h2 className="pt-4 font-serif text-2xl">Qué no cubre el resultado</h2>
          <p>
            El sueldo neto de acá no descuenta Impuesto a las Ganancias, embargos ni préstamos. El aguinaldo se
            prorratea por meses enteros, no por días. El monotributo se encuadra solo por facturación de doce meses:
            superficie, energía y alquileres pueden dejarte en otra categoría. El porcentaje de un alquiler lo escribís
            vos. Nada de eso es un dictamen.
          </p>
          <h2 className="pt-4 font-serif text-2xl">Decisiones y responsabilidad</h2>
          <p>
            Las decisiones de trabajo, alquiler, facturación o impuestos son tuyas. Caja Clara no responde por
            decisiones tomadas solo con estos números, ni por una alícuota que una fuente oficial haya cambiado y el
            sitio todavía no haya reflejado. Si ves un error de criterio, escribinos a{" "}
            <a className="text-brass" href="mailto:hola@lacajaclara.com.ar">
              hola@lacajaclara.com.ar
            </a>
            .
          </p>
          <h2 className="pt-4 font-serif text-2xl">Herramientas de pago</h2>
          <p>
            Si en algún momento el sitio ofrece una herramienta de un solo pago, el cobro lo hace Mercado Pago y el
            precio es el publicado en esa página. Esas herramientas no cambian las alícuotas de las calculadoras
            gratuitas. Hoy no se promocionan en el inicio ni en el menú.
          </p>
          <p>
            El tratamiento de datos, cookies, AdSense y Google Tag Manager está en la{" "}
            <Link to="/privacidad" className="text-brass">
              política de privacidad
            </Link>
            . Quién publica el sitio, sin atribuirle una matrícula que no tiene, está en{" "}
            <Link to="/nosotros" className="text-brass">
              Quiénes somos
            </Link>
            .
          </p>
        </div>
      </article>
    </Shell>
  );
}
