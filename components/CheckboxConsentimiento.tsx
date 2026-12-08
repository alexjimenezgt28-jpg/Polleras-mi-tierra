import { VERSION_LEGAL } from "@/lib/legal-contenido";

type Variante = "cliente" | "equipo";

// Dos casillas separadas y obligatorias: una para Términos y otra para Privacidad.
// Cada enlace abre el documento en una pestaña nueva para no perder el formulario.
// Los nombres de los campos (aceptaTerminos / aceptaPrivacidad) los valida el
// servidor, de modo que no basta con manipular el HTML del navegador.
// La variante "equipo" la usa el personal cuando registra datos en nombre de la
// clienta: en ese caso la casilla es una constancia, no un consentimiento propio.
export default function CheckboxConsentimiento({
  idPrefijo,
  variante = "cliente",
}: {
  idPrefijo: string;
  variante?: Variante;
}) {
  const enlace = "font-semibold text-vino underline underline-offset-2 hover:text-rosa";
  const esEquipo = variante === "equipo";

  return (
    <fieldset className="border border-vino/20 bg-white/70 p-4">
      <legend className="px-1 text-[10px] font-bold uppercase tracking-[0.16em] text-vino">
        {esEquipo ? "Consentimientos de la clienta" : "Consentimientos obligatorios"}
      </legend>

      <label
        htmlFor={`${idPrefijo}-terminos`}
        className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-tinta"
      >
        <input
          id={`${idPrefijo}-terminos`}
          name="aceptaTerminos"
          type="checkbox"
          required
          className="mt-0.5 size-4 shrink-0 accent-vino"
        />
        <span>
          {esEquipo ? "Confirmo que la clienta leyó y aceptó los " : "He leído y acepto los "}
          <a href="/terminos" target="_blank" rel="noopener noreferrer" className={enlace}>
            Términos y Condiciones
          </a>{" "}
          (versión {VERSION_LEGAL}).
        </span>
      </label>

      <label
        htmlFor={`${idPrefijo}-privacidad`}
        className="mt-3 flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-tinta"
      >
        <input
          id={`${idPrefijo}-privacidad`}
          name="aceptaPrivacidad"
          type="checkbox"
          required
          className="mt-0.5 size-4 shrink-0 accent-vino"
        />
        <span>
          {esEquipo
            ? "Confirmo que la clienta aceptó la "
            : "He leído y acepto la "}
          <a href="/privacidad" target="_blank" rel="noopener noreferrer" className={enlace}>
            Política de Privacidad
          </a>{" "}
          {esEquipo
            ? "y el tratamiento de sus datos para gestionar la reserva."
            : "y el tratamiento de mis datos para gestionar la reserva."}
        </span>
      </label>
    </fieldset>
  );
}
