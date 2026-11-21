import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/shell";
import { Kicker } from "@/components/ui";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/privacidad")({
  head: () =>
    pageHead({
      title: "Política de privacidad — Caja Clara",
      description:
        "Qué datos guarda Caja Clara, qué cookies usan Google AdSense y Google Tag Manager, y cómo escribirnos.",
      path: "/privacidad",
      keywords: ["política de privacidad", "cookies", "AdSense", "Google Tag Manager", "Caja Clara"],
    }),
  component: PrivacidadPage,
});

function PrivacidadPage() {
  return (
    <Shell>
      <article className="mx-auto max-w-3xl px-4 py-8 md:px-6">
        <Kicker>Privacidad</Kicker>
        <h1 className="mt-2 font-serif text-4xl leading-tight">Política de privacidad</h1>
        <div className="mt-6 space-y-4 leading-relaxed">
          <p>
            Caja Clara (lacajaclara.com.ar) es un sitio independiente de calculadoras e información sobre sueldos,
            aguinaldo, alquiler, inflación y monotributo en Argentina. Esta página explica qué datos se tratan. El
            contacto es{" "}
            <a className="text-brass" href="mailto:hola@lacajaclara.com.ar">
              hola@lacajaclara.com.ar
            </a>{" "}
            o el{" "}
            <Link to="/contacto" className="text-brass">
              formulario
            </Link>
            .
          </p>
          <h2 className="pt-4 font-serif text-2xl">Lo que escribís en una calculadora</h2>
          <p>
            Los importes de las calculadoras se procesan en tu navegador para mostrar el resultado. No se envían a un
            servidor de Caja Clara como ficha tuya. Cerrar la página los descarta. No armamos un perfil de sueldo ni de
            facturación.
          </p>
          <h2 className="pt-4 font-serif text-2xl">Cookies, anuncios y analítica</h2>
          <p>
            El sitio carga Google AdSense con el publicador ca-pub-2091064770384589. Google puede usar cookies y
            identificadores para mostrar y medir anuncios, incluso según tu actividad en otros sitios, de acuerdo con
            su propia política. Caja Clara no elige el aviso ni recibe los datos de tu cuenta de Google.
          </p>
          <p>
            También carga Google Tag Manager, contenedor GTM-W3CC33WL. Ese contenedor puede incorporar etiquetas de
            medición (por ejemplo, analítica) que usen cookies propias o de terceros para saber qué páginas se visitan.
            Esas cookies no son necesarias para calcular un sueldo. Podés limitarlas desde el navegador, bloqueando
            cookies de terceros o las de los dominios de Google, con el efecto de que la medición y los anuncios dejen
            de funcionar como Google los diseñó.
          </p>
          <p>
            Las políticas de Google que aplican a esos servicios son las de Google Privacy y las de Google Marketing
            Platform / AdSense, publicadas por Google. No las copiamos acá para no quedar desactualizados.
          </p>
          <h2 className="pt-4 font-serif text-2xl">Cuenta de Google y pagos</h2>
          <p>
            Si entrás con Google, guardamos el correo que Google verifica y las compras que Mercado Pago ya confirmó,
            para abrirlas en otro navegador. La sesión queda en una cookie de este sitio. Salir borra la sesión. Sin
            entrar, una compra confirmada queda solo en el almacenamiento local de ese navegador. No guardamos la
            tarjeta ni la clave de Mercado Pago: el cobro lo hace Mercado Pago.
          </p>
          <h2 className="pt-4 font-serif text-2xl">Formulario de contacto</h2>
          <p>
            Si escribís por el formulario, recibimos el nombre, el correo y el mensaje que mandes, para poder
            responder. No los usamos para armar una lista de publicidad. El mensaje llega al buzón
            hola@lacajaclara.com.ar.
          </p>
          <h2 className="pt-4 font-serif text-2xl">Qué no hacemos</h2>
          <p>
            No vendemos datos personales. No pedimos CUIL para calcular. No somos ARCA, el INDEC ni ANSES. Las fuentes
            de las alícuotas están en{" "}
            <Link to="/legal" className="text-brass">
              Aviso y fuentes
            </Link>
            . El uso del sitio está en los{" "}
            <Link to="/terminos" className="text-brass">
              términos
            </Link>
            .
          </p>
        </div>
      </article>
    </Shell>
  );
}
