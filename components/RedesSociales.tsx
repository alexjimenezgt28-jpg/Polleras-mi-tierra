import Image from "next/image";
import {
  INSTAGRAM_URL,
  INSTAGRAM_USUARIO,
  enlaceWhatsApp,
  telefonoVisible,
} from "@/lib/contacto";

const publicaciones = [
  {
    codigo: "DgWGcBHOmD7",
    imagen: "/instagram/musa-chepo-2026.jpg",
    titulo: "Musa Encantadora · Chepo 2026",
    detalle: "Organdí suizo, punto chiquito y degradación menta.",
  },
  {
    codigo: "DgUO_vjxkCc",
    imagen: "/instagram/coronacion-chepo-2026.jpg",
    titulo: "Pollera de coronación",
    detalle: "Coral y naranja, con tembleques en ámbar.",
  },
  {
    codigo: "DgYwxDdkbxo",
    imagen: "/instagram/mes-de-la-patria-2026.jpg",
    titulo: "Mes de la patria",
    detalle: "Una despedida de noviembre llena de color.",
  },
  {
    codigo: "DgTnu3Olgvr",
    imagen: "/instagram/soberana-2026.jpg",
    titulo: "Soberana 2026",
    detalle: "Tradición e identidad en cada hilo.",
  },
  {
    codigo: "DgJTB3jjutT",
    imagen: "/instagram/pollera-blanca-2026.jpg",
    titulo: "Letín bordado a mano",
    detalle: "Mundillos, trencillas y encaje suizo.",
  },
  {
    codigo: "DgOJU8PIFjj",
    imagen: "/instagram/tradicion-en-tv-2026.jpg",
    titulo: "Tradición en televisión",
    detalle: "Nuestras polleras en A Toda Hora.",
  },
];

const ideas = [
  {
    red: "Instagram",
    formato: "Reel",
    titulo: "Detrás de la aguja",
    texto:
      "Muestra el proceso: marcar, enjaretar y armar el rebozo. Los videos de manos trabajando generan confianza y se guardan.",
  },
  {
    red: "Instagram",
    formato: "Carrusel",
    titulo: "La pollera del mes",
    texto:
      "Cuenta la historia de una pieza, su técnica, colores y a quién le quedó. Cierra con disponibilidad y un llamado a WhatsApp.",
  },
  {
    red: "Instagram",
    formato: "Colaboración",
    titulo: "Créditos compartidos",
    texto:
      "Publica junto a fotógrafos, maquilladores y reinados. Etiquetar y compartir el post abre la puerta a nuevas audiencias.",
  },
  {
    red: "WhatsApp",
    formato: "Catálogo",
    titulo: "Selección por fecha",
    texto:
      "Envía tres opciones según la fecha y el tipo de evento, con precio y enlace a la ficha. Menos preguntas, más decisión.",
  },
  {
    red: "WhatsApp",
    formato: "Postventa",
    titulo: "Recordatorios útiles",
    texto:
      "Confirma prueba, entrega y devolución. Un mensaje claro el día anterior reduce ausencias y estrés.",
  },
  {
    red: "Ambas",
    formato: "Prueba social",
    titulo: "Testimonios reales",
    texto:
      "Pide permiso para compartir fotos y frases de clientas. La prueba social pesa más que cualquier anuncio.",
  },
];

const calendario = [
  { dia: "Lunes", idea: "Detalle: un bordado, un tembleque o una tela." },
  { dia: "Miércoles", idea: "Historia: técnica, origen o anécdota de la pieza." },
  { dia: "Viernes", idea: "Probador: caída, movimiento y combinaciones." },
  { dia: "Sábado", idea: "Clienta: foto autorizada y testimonio corto." },
];

function IconoInstagram({ className = "size-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function IconoWhatsApp({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.52 3.48A11.82 11.82 0 0 0 12.05 0C5.5 0 .18 5.32.18 11.86c0 2.09.55 4.13 1.6 5.93L0 24l6.36-1.67a11.8 11.8 0 0 0 5.69 1.45h.01c6.54 0 11.86-5.32 11.86-11.86 0-3.17-1.23-6.15-3.4-8.44ZM12.06 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.77.99 1.01-3.68-.24-.38a9.86 9.86 0 0 1-1.51-5.28c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.9 6.99c0 5.46-4.44 9.94-9.87 9.94Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.48-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

export default function RedesSociales() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:pb-20">
        <div className="grid gap-4 lg:grid-cols-2">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative isolate flex min-h-[21rem] flex-col justify-between overflow-hidden border border-vino bg-vino p-7 text-crema transition duration-300 hover:-translate-y-1"
          >
            <span className="pointer-events-none absolute -right-16 -top-16 -z-10 size-56 rounded-full bg-rosa/30 blur-3xl" />
            <span className="pointer-events-none absolute -bottom-20 -left-10 -z-10 size-52 rounded-full bg-oro/20 blur-3xl" />

            <div className="flex items-start justify-between gap-4">
              <span className="grid size-12 place-items-center rounded-full border border-crema/25">
                <IconoInstagram className="size-6" />
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-oro">
                Abrir Instagram ↗
              </span>
            </div>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-oro">
                Instagram
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
                @{INSTAGRAM_USUARIO}
              </h2>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-crema/70">
                Historia, técnica y las piezas que salen del taller. Síguenos para ver las
                publicaciones completas.
              </p>
            </div>
          </a>

          <a
            href={enlaceWhatsApp()}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative isolate flex min-h-[21rem] flex-col justify-between overflow-hidden border border-vino/15 bg-white/70 p-7 text-vino transition duration-300 hover:-translate-y-1 hover:border-emerald-700/30 hover:bg-white"
          >
            <span className="pointer-events-none absolute -right-14 top-10 -z-10 size-48 rounded-full bg-emerald-100/80 blur-3xl" />

            <div className="flex items-start justify-between gap-4">
              <span className="grid size-12 place-items-center rounded-full border border-emerald-700/25 bg-emerald-50 text-emerald-700">
                <IconoWhatsApp className="size-6" />
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-emerald-700">
                Respuesta directa
              </span>
            </div>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-emerald-700">
                WhatsApp
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
                {telefonoVisible()}
              </h2>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-humo">
                Escríbenos para consultar disponibilidad, precios o coordinar una visita. Te
                responde el equipo.
              </p>
            </div>
          </a>
        </div>
      </section>

      <section className="border-y border-vino/10 bg-white/35 py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="etiqueta-seccion">En Instagram</p>
              <h2 className="titulo-editorial mt-4 text-vino">La tradición, publicada.</h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-humo">
                Una muestra de las publicaciones reales del perfil. Toca una imagen para abrirla
                en Instagram y ver el resto.
              </p>
            </div>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="boton-contorno"
            >
              Ver perfil completo ↗
            </a>
          </div>

          <div className="mt-9 grid grid-cols-2 gap-3 md:grid-cols-3">
            {publicaciones.map((publicacion) => (
              <article
                key={publicacion.codigo}
                className="group overflow-hidden border border-vino/15 bg-crema/80"
              >
                <a
                  href={`https://www.instagram.com/p/${publicacion.codigo}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative block aspect-square overflow-hidden"
                >
                  <Image
                    src={publicacion.imagen}
                    alt={`Publicación de Instagram: ${publicacion.titulo}`}
                    fill
                    sizes="(min-width: 768px) 30vw, 46vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <span className="absolute right-3 top-3 border border-crema/30 bg-vino/65 px-2 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-crema backdrop-blur-sm">
                    Ver en IG ↗
                  </span>
                </a>
                <div className="p-4">
                  <p className="font-display text-lg font-semibold text-vino">
                    {publicacion.titulo}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-humo">{publicacion.detalle}</p>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-4 text-xs leading-relaxed text-humo">
            Publicaciones reales tomadas del perfil público de Instagram. Los créditos completos
            están en cada publicación.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-14">
          <div>
            <p className="etiqueta-seccion">Ideas para redes</p>
            <h2 className="titulo-editorial mt-4 text-vino">Contenido que vende confianza.</h2>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-humo">
              No se trata de publicar por publicar. Cada pieza debe mostrar el trabajo, resolver
              una duda o acercar a la próxima clienta a su fecha.
            </p>

            <div className="mt-7 border border-vino/15 bg-white/60 p-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-oro">
                Ritmo semanal
              </p>
              <ul className="mt-3 grid gap-3">
                {calendario.map((item) => (
                  <li
                    key={item.dia}
                    className="grid gap-1 border-b border-vino/10 pb-3 last:border-b-0 last:pb-0 sm:grid-cols-[5.5rem_1fr] sm:gap-3"
                  >
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-rosa">
                      {item.dia}
                    </span>
                    <span className="text-sm leading-relaxed text-humo">{item.idea}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {ideas.map((idea) => (
              <article
                key={`${idea.red}-${idea.titulo}`}
                className="border border-vino/15 bg-crema/80 p-5 transition duration-300 hover:-translate-y-1 hover:border-rosa/40 hover:bg-white"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-rosa">
                    {idea.red}
                  </span>
                  <span className="border border-oro/50 px-2 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-vino/60">
                    {idea.formato}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-vino">{idea.titulo}</h3>
                <p className="mt-2 text-sm leading-relaxed text-humo">{idea.texto}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
