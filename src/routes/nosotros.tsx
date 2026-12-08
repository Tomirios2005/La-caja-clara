import { createFileRoute, Link } from "@tanstack/react-router";
import { AUTHOR } from "@/lib/author";
import { Shell } from "@/components/shell";
import { Kicker } from "@/components/ui";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/nosotros")({
  head: () =>
    pageHead({
      title: "Quién publica Caja Clara",
      description:
        "Caja Clara es un sitio independiente de calculadoras de sueldo neto, monotributo, alquiler e inflación para Argentina.",
      path: "/nosotros",
      keywords: ["Caja Clara", "calculadoras Argentina", "sueldo neto", "monotributo"],
    }),
  component: NosotrosPage,
});

function NosotrosPage() {
  return (
    <Shell>
      <article className="mx-auto max-w-3xl px-4 py-8 md:px-6">
        <Kicker>El sitio</Kicker>
        <h1 className="mt-2 font-serif text-4xl leading-tight">Quién publica Caja Clara</h1>
        <div className="mt-6 space-y-4 leading-relaxed">
          <p>
            Caja Clara es un sitio independiente. No es un estudio contable, no es ARCA y no es el
            INDEC. Lo armamos para que una persona en Argentina pueda mirar un número de todos los
            días —el neto de un sueldo, el aguinaldo, la cuota del monotributo, qué parte del
            ingreso se va en el alquiler— sin abrir una planilla ni esperar un turno.
          </p>
          <p>
            Las calculadoras usan alícuotas y topes públicos, citados en{" "}
            <Link to="/legal" className="text-brass">
              Aviso y fuentes
            </Link>
            . La inflación mensual del IPC sale de la serie oficial del INDEC. Cada resultado es una
            estimación: el recibo de tu empleador o la liquidación de tu contador mandan si no
            coinciden.
          </p>
          <p>
            {AUTHOR.name ? (
              <>
                Caja Clara lo escribe y lo mantiene {AUTHOR.name}. {AUTHOR.about}{" "}
              </>
            ) : null}
            No es un estudio contable: las cuentas siguen un método público. Las alícuotas del
            trabajador son las del régimen general (11% de jubilación, 3% de PAMI y 3% de obra
            social), el salario mínimo se lee de la serie de la Secretaría de Trabajo, el cuadro del
            monotributo se lee de ARCA y el IPC se lee del INDEC. Cuando una de esas fuentes cambia,
            cambia el número de la calculadora. Cuando el criterio de una guía está mal, se corrige
            y la guía muestra la fecha de la última revisión. El correo para eso está más abajo.
          </p>
          <h2 className="pt-4 font-serif text-2xl">Cómo se mantiene</h2>
          <p>
            El salario mínimo y el cuadro del monotributo se vuelven a leer de las publicaciones
            oficiales. El IPC se actualiza cuando el INDEC difunde otro mes. La base imponible
            máxima es una referencia del mes que figura en la calculadora de sueldo. Las guías se
            corrigen cuando cambia el criterio de una cuenta. No publicamos notas para llenar el
            sitio: si una página no ayuda a leer un número, no tiene por qué estar.
          </p>
          <p>
            Cada calculadora dice, debajo del resultado, qué alícuotas usa, un ejemplo y qué deja
            afuera. Las guías desarrollan ese criterio. Las preguntas frecuentes responden lo que se
            repite: Ganancias, el aguinaldo, la categoría, el 30% del alquiler y qué se guarda.
          </p>
          <p>
            Si una alícuota, un tope o un ejemplo están mal, escribinos. Corregir la cuenta es parte
            del sitio. El correo es{" "}
            <a className="text-brass" href="mailto:hola@lacajaclara.com.ar">
              hola@lacajaclara.com.ar
            </a>
            .
          </p>
          <h2 className="pt-4 font-serif text-2xl">Qué vas a encontrar</h2>
          <ul className="list-disc space-y-2 pl-5">
            <li>Sueldo neto, aguinaldo y comparación de dos ofertas.</li>
            <li>Monotributo por categoría y tarifa por hora si facturás solo.</li>
            <li>Alquiler contra el neto, e inflación con el IPC publicado.</li>
            <li>
              <Link to="/guias" className="text-brass">
                Guías
              </Link>{" "}
              para leer el recibo, el SAC, el monotributo y el índice.
            </li>
          </ul>
          <p>
            Si una cuenta no te cierra, contrastala con el recibo o con ARCA antes de decidir. Lo
            que escribís en una calculadora no se manda a un servidor. Si entrás con Google, en el
            servidor se guardan el correo y las compras ya confirmadas por Mercado Pago, para
            abrirlas en otro equipo; si comprás una licencia de Gestión Pro, también los datos del
            negocio que cargás para la licencia.
          </p>
          <p>
            Para una consulta o una sugerencia de mejora, el correo es{" "}
            <a className="text-brass" href="mailto:hola@lacajaclara.com.ar">
              hola@lacajaclara.com.ar
            </a>
            . También hay un{" "}
            <Link to="/contacto" className="text-brass">
              formulario
            </Link>{" "}
            que llega a ese mismo buzón.
          </p>
        </div>
      </article>
    </Shell>
  );
}
