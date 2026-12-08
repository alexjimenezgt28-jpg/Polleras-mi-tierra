// Contenido legal centralizado: una sola fuente de verdad, versionada.
// IMPORTANTE: antes de publicar, reemplaza RESPONSABLE.nombreComercial, el correo
// oficial y los datos fiscales con los del negocio real. Se dejan aquí (no en las
// páginas) para que todas las políticas usen el mismo dato y sea fácil actualizarlo.

export const DATOS_RESPONSABLE = {
  nombreComercial: "Polleras de Mi Tierra",
  pais: "Panamá",
  // Canal de atención para ejercer derechos de datos personales (Ley 81 de 2019).
  canalContacto: "WhatsApp +507 6629-9085 e Instagram @pollerasdemitierra507",
  // Se recomienda añadir un correo oficial de privacidad cuando se tenga dominio propio.
  correoOficial: "pendiente-de-correo-oficial",
} as const;

export const VERSION_LEGAL = "1.0";
export const FECHA_LEGAL = "07 de diciembre de 2026";
export const AUTORIDAD_DATOS = "la Autoridad Nacional de Transparencia y Acceso a la Información (ANTAI)";

export type SlugLegal = "terminos" | "privacidad" | "cookies" | "reembolso";

export type SeccionLegal = {
  id: string;
  titulo: string;
  parrafos: string[];
};

export type DocumentoLegal = {
  slug: SlugLegal;
  titulo: string;
  version: string;
  actualizado: string;
  resumen: string;
  secciones: SeccionLegal[];
};

// Términos y Condiciones
const terminos: DocumentoLegal = {
  slug: "terminos",
  titulo: "Términos y Condiciones",
  version: VERSION_LEGAL,
  actualizado: FECHA_LEGAL,
  resumen:
    "Reglas para el alquiler y la venta de polleras típicas panameñas: reservas, depósito, pruebas, entregas, devoluciones y responsabilidades.",
  secciones: [
    {
      id: "prestador",
      titulo: "1. Identificación del prestador",
      parrafos: [
        `Este servicio es ofrecido por ${DATOS_RESPONSABLE.nombreComercial}, con atención en ${DATOS_RESPONSABLE.pais}. Para cualquier consulta puedes escribirnos por ${DATOS_RESPONSABLE.canalContacto}.`,
      ],
    },
    {
      id: "objeto",
      titulo: "2. Objeto y aceptación",
      parrafos: [
        "Estos Términos y Condiciones regulan el uso del sitio web y la contratación del alquiler y la venta de polleras típicas panameñas y accesorios.",
        "Al marcar la casilla de aceptación y enviar una solicitud, confirmas que leíste, entendiste y aceptas estos Términos. Si no estás de acuerdo, no debes enviar la solicitud.",
      ],
    },
    {
      id: "servicios",
      titulo: "3. Servicios",
      parrafos: [
        `${DATOS_RESPONSABLE.nombreComercial} ofrece alquiler de polleras (sola o con prendas y tembleques) y, cuando se indique en el catálogo, venta de prendas.`,
        "La información del catálogo (tallas, colores, técnicas y precios) es descriptiva. Las fotografías pueden variar ligeramente respecto al producto final por la naturaleza artesanal de las prendas.",
      ],
    },
    {
      id: "reservas",
      titulo: "4. Reservas y depósito",
      parrafos: [
        "Una solicitud de reserva queda registrada en estado pendiente y no aparta la pollera hasta que el equipo confirme el depósito.",
        "El depósito es el pago anticipado que asegura la fecha y la prenda. Por la naturaleza perecedera del alquiler y la logística de preparación, el depósito no es reembolsable, salvo lo previsto en la Política de Reembolso.",
        "Las reservas requieren un mínimo de tres (3) días de anticipación, salvo acuerdo expreso con el equipo.",
      ],
    },
    {
      id: "pagos",
      titulo: "5. Precios y pagos",
      parrafos: [
        "Los precios se muestran en balboas panameñas (PAB) y son los vigentes al momento de la solicitud.",
        "Los pagos se coordinan con el equipo mediante Yappy o transferencia bancaria. El saldo pendiente se cancela según lo acordado antes de la entrega.",
        "El depósito solo se considera confirmado cuando el equipo lo verifica. Ningún mensaje automatizado reemplaza esa verificación.",
      ],
    },
    {
      id: "pruebas-entrega",
      titulo: "6. Pruebas, entrega y devolución de la prenda",
      parrafos: [
        "Cuando aplique, se coordina una prueba de la pollera. La fecha y hora de prueba, entrega y devolución se acuerdan con el equipo.",
        "La clienta se compromete a devolver la prenda en la fecha acordada, en el mismo estado en que la recibió, salvo el desgaste normal por el uso previsto.",
      ],
    },
    {
      id: "cuidado",
      titulo: "7. Uso, cuidado y responsabilidad por daños",
      parrafos: [
        "La pollera y sus accesorios deben usarse para el fin previsto. No se permite su modificación, reventa ni subarriendo.",
        "La clienta responde por daños, pérdida o deterioro anormal de la prenda durante el período de alquiler. El equipo evaluará el daño y su valor de reparación o reposición, que se comunicará de forma clara.",
      ],
    },
    {
      id: "cancelaciones",
      titulo: "8. Cancelaciones",
      parrafos: [
        "Las cancelaciones y sus efectos económicos se rigen por la Política de Reembolso publicada en este sitio.",
      ],
    },
    {
      id: "propiedad",
      titulo: "9. Propiedad intelectual e imágenes",
      parrafos: [
        "Los textos, logotipos, diseños y fotografías del sitio son propiedad de Polleras de Mi Tierra o se usan con autorización de sus titulares. No pueden copiarse ni reutilizarse sin permiso.",
        "Las fotografías de personas se publican con autorización. Si apareces en una imagen y deseas que se retire, escríbenos por los canales de contacto y atenderemos la solicitud.",
      ],
    },
    {
      id: "datos",
      titulo: "10. Datos personales",
      parrafos: [
        "El tratamiento de tus datos personales se describe en nuestra Política de Privacidad, que forma parte de estos Términos.",
      ],
    },
    {
      id: "responsabilidad",
      titulo: "11. Limitación de responsabilidad",
      parrafos: [
        "Polleras de Mi Tierra no será responsable por retrasos o incumplimientos causados por fuerza mayor o por hechos ajenos a su control razonable.",
        "Nada en estos Términos limita los derechos que la ley panameña reconoce a las personas consumidoras.",
      ],
    },
    {
      id: "cambios",
      titulo: "12. Modificaciones",
      parrafos: [
        "Podemos actualizar estos Términos para reflejar cambios legales u operativos. Publicaremos la versión vigente con su fecha y número de versión en este sitio.",
      ],
    },
    {
      id: "ley",
      titulo: "13. Ley aplicable y resolución de conflictos",
      parrafos: [
        "Estos Términos se rigen por las leyes de la República de Panamá.",
        "Ante cualquier controversia, las partes procurarán resolverla de buena fe por los canales de contacto. De no lograrlo, se someterá a las autoridades competentes de Panamá, sin perjuicio de los derechos del consumidor.",
      ],
    },
    {
      id: "contacto",
      titulo: "14. Contacto",
      parrafos: [
        `Para consultas sobre estos Términos, escríbenos por ${DATOS_RESPONSABLE.canalContacto}.`,
      ],
    },
  ],
};

// Política de Privacidad (Ley 81 de 2019, ANTAI)
const privacidad: DocumentoLegal = {
  slug: "privacidad",
  titulo: "Política de Privacidad",
  version: VERSION_LEGAL,
  actualizado: FECHA_LEGAL,
  resumen:
    "Cómo recopilamos, usamos, conservamos y protegemos tus datos personales, conforme a la Ley 81 de 2019 de Panamá, y cómo ejercer tus derechos.",
  secciones: [
    {
      id: "responsable",
      titulo: "1. Responsable del tratamiento",
      parrafos: [
        `El responsable del tratamiento de tus datos es ${DATOS_RESPONSABLE.nombreComercial} (${DATOS_RESPONSABLE.pais}). Puedes contactarnos por ${DATOS_RESPONSABLE.canalContacto}.`,
      ],
    },
    {
      id: "datos",
      titulo: "2. Qué datos recopilamos",
      parrafos: [
        "Datos de identificación y contacto: nombre, teléfono y correo electrónico.",
        "Datos de la reserva: fecha del evento, modalidad (sola o con prendas), notas que decidas compartir y, cuando aplique, datos de la cita de prueba.",
        "Datos técnicos mínimos necesarios para la seguridad del servicio, como la fecha y hora de aceptación de los documentos legales y la dirección IP y el navegador desde el que envías el formulario, para poder demostrar tu consentimiento.",
        "No solicitamos datos sensibles ni información que no sea necesaria para gestionar la reserva o venta.",
      ],
    },
    {
      id: "finalidad",
      titulo: "3. Finalidad y base legal",
      parrafos: [
        "Usamos tus datos para: gestionar y confirmar tu reserva o compra, coordinar pruebas, entregas y devoluciones, enviarte comunicaciones relacionadas con tu solicitud y atender consultas.",
        "La base legal es tu consentimiento, que otorgas al aceptar esta Política, y la ejecución de la relación contractual de alquiler o venta.",
        "No usamos tus datos para publicidad de terceros sin tu consentimiento previo e informado.",
      ],
    },
    {
      id: "minimizacion",
      titulo: "4. Minimización de datos",
      parrafos: [
        "Solo pedimos los datos necesarios para prestarte el servicio. Evita incluir en las notas información que no sea relevante para tu reserva.",
      ],
    },
    {
      id: "conservacion",
      titulo: "5. Conservación",
      parrafos: [
        "Conservamos tus datos mientras dure la relación y el tiempo necesario para cumplir obligaciones legales, contables o de atención de reclamos. Después, los eliminamos o anonimizamos de forma segura.",
        "El registro de aceptación de los documentos legales se conserva como evidencia de consentimiento y para atender requerimientos de la autoridad competente.",
      ],
    },
    {
      id: "destinatarios",
      titulo: "6. Destinatarios y encargados",
      parrafos: [
        "Para enviarte correos de confirmación podemos usar proveedores de servicios de correo electrónico que actúan como encargados del tratamiento y solo procesan los datos necesarios.",
        "No vendemos ni cedemos tus datos a terceros con fines publicitarios.",
      ],
    },
    {
      id: "cookies",
      titulo: "7. Cookies y tecnologías similares",
      parrafos: [
        "El uso de cookies se detalla en nuestra Política de Cookies.",
      ],
    },
    {
      id: "derechos",
      titulo: "8. Tus derechos (acceso, rectificación, cancelación y oposición)",
      parrafos: [
        "Como titular de los datos, tienes derecho a acceder a tus datos, rectificarlos si son inexactos, solicitar su cancelación cuando proceda, oponerte a su tratamiento y retirar tu consentimiento.",
        `Puedes ejercer estos derechos escribiéndonos por ${DATOS_RESPONSABLE.canalContacto}. Atenderemos tu solicitud en los plazos que establece la Ley 81 de 2019.`,
        `Si consideras que no hemos atendido correctamente tu solicitud, puedes acudir a ${AUTORIDAD_DATOS}.`,
      ],
    },
    {
      id: "seguridad",
      titulo: "9. Seguridad",
      parrafos: [
        "Aplicamos medidas técnicas y organizativas razonables para proteger tus datos contra acceso no autorizado, pérdida o alteración. El acceso al panel interno está restringido al equipo autorizado.",
      ],
    },
    {
      id: "menores",
      titulo: "10. Menores de edad",
      parrafos: [
        "Si la reserva involucra a una persona menor de edad, sus datos deben ser proporcionados por su padre, madre o tutor legal, quien otorga el consentimiento correspondiente.",
      ],
    },
    {
      id: "cambios",
      titulo: "11. Cambios a esta política",
      parrafos: [
        "Podemos actualizar esta Política. Publicaremos la versión vigente con su fecha y número de versión en este sitio.",
      ],
    },
    {
      id: "contacto",
      titulo: "12. Contacto",
      parrafos: [
        `Para ejercer tus derechos o resolver dudas sobre privacidad, escríbenos por ${DATOS_RESPONSABLE.canalContacto}.`,
      ],
    },
  ],
};

// Política de Cookies
const cookies: DocumentoLegal = {
  slug: "cookies",
  titulo: "Política de Cookies",
  version: VERSION_LEGAL,
  actualizado: FECHA_LEGAL,
  resumen:
    "Qué cookies usa este sitio, para qué sirven y cómo puedes gestionarlas. Actualmente solo usamos una cookie técnica de sesión del equipo.",
  secciones: [
    {
      id: "que-son",
      titulo: "1. Qué son las cookies",
      parrafos: [
        "Las cookies son pequeños archivos que un sitio guarda en tu navegador para recordar información entre visitas o durante una sesión.",
      ],
    },
    {
      id: "que-usamos",
      titulo: "2. Cookies que usamos",
      parrafos: [
        "Cookie técnica de sesión del equipo (equipo_acceso): permite mantener la sesión iniciada del personal autorizado en el área interna. Es estrictamente necesaria para ese fin y no se usa para publicidad ni para perfilarte.",
        "Esta cookie es httpOnly, se limita al dominio del sitio y caduca al cabo de unas horas o al cerrar sesión.",
      ],
    },
    {
      id: "terceros",
      titulo: "3. Cookies de terceros y analítica",
      parrafos: [
        "Actualmente no usamos cookies de publicidad ni de analítica de terceros.",
        "Si en el futuro incorporamos herramientas de medición o publicidad, lo informaremos y, cuando la ley lo exija, solicitaremos tu consentimiento previo antes de activarlas.",
      ],
    },
    {
      id: "consentimiento",
      titulo: "4. Consentimiento",
      parrafos: [
        "Las cookies estrictamente necesarias, como la de sesión del equipo, no requieren consentimiento porque sin ellas el servicio no puede funcionar.",
        "Cualquier cookie no esencial se activará solo después de que otorgues tu consentimiento.",
      ],
    },
    {
      id: "gestion",
      titulo: "5. Cómo gestionar o eliminar cookies",
      parrafos: [
        "Puedes borrar o bloquear las cookies desde la configuración de tu navegador. Ten en cuenta que bloquear la cookie de sesión impedirá el acceso al área interna del equipo.",
      ],
    },
    {
      id: "cambios",
      titulo: "6. Cambios y contacto",
      parrafos: [
        "Si cambiamos el uso de cookies, actualizaremos esta Política con su fecha y versión.",
        `Para dudas, escríbenos por ${DATOS_RESPONSABLE.canalContacto}.`,
      ],
    },
  ],
};

// Política de Reembolso y Cancelación (depósito no reembolsable)
const reembolso: DocumentoLegal = {
  slug: "reembolso",
  titulo: "Política de Reembolso y Cancelación",
  version: VERSION_LEGAL,
  actualizado: FECHA_LEGAL,
  resumen:
    "El depósito de reserva no es reembolsable porque asegura la fecha y la preparación de la prenda. Aquí explicamos las excepciones y cómo solicitar una revisión.",
  secciones: [
    {
      id: "deposito",
      titulo: "1. Depósito de reserva no reembolsable",
      parrafos: [
        "El depósito que aparta la pollera y la fecha no es reembolsable. Este monto cubre la reserva del bien para tu fecha y los preparativos asociados.",
        "Al enviar tu solicitud y aceptar los Términos, reconoces y aceptas esta condición.",
      ],
    },
    {
      id: "cancelacion-clienta",
      titulo: "2. Cancelación por parte de la clienta",
      parrafos: [
        "Si la clienta cancela, el depósito no se devuelve, salvo que el equipo, por cortesía o por acuerdo expreso, decida otra cosa por escrito.",
        "Cuando sea posible, se podrá ofrecer reprogramar la fecha en lugar de perder el depósito, sujeto a disponibilidad, a criterio del negocio y siempre por escrito.",
      ],
    },
    {
      id: "cancelacion-negocio",
      titulo: "3. Cancelación por parte del negocio o fuerza mayor",
      parrafos: [
        "Si por causas atribuibles al negocio o por fuerza mayor no podemos entregar la pollera reservada, ofreceremos una solución: reprogramación, una prenda equivalente o, si no es posible, la devolución del depósito.",
        "Estas situaciones se atenderán de forma razonable y buscando el mejor acuerdo para la clienta.",
      ],
    },
    {
      id: "danos",
      titulo: "4. Daños, pérdida o deterioro",
      parrafos: [
        "Si la prenda se devuelve con daños, pérdida o deterioro anormal, el equipo evaluará el valor de reparación o reposición y lo comunicará de forma clara antes de cobrarlo.",
        "El desgaste normal por el uso previsto no genera cobro adicional.",
      ],
    },
    {
      id: "ventas",
      titulo: "5. Ventas de prendas",
      parrafos: [
        "Para la venta de prendas, se aplican los derechos que reconoce la Ley 45 de 2007 de protección al consumidor. Las devoluciones por retracto, cuando procedan, se tramitan conforme a esa ley y sus excepciones (por ejemplo, prendas confeccionadas a medida).",
      ],
    },
    {
      id: "como-solicitar",
      titulo: "6. Cómo solicitar una revisión",
      parrafos: [
        `Escríbenos por ${DATOS_RESPONSABLE.canalContacto} indicando tu nombre, la fecha de la reserva y el motivo. Responderemos por el mismo canal en un plazo razonable.`,
      ],
    },
  ],
};

export const DOCUMENTOS_LEGALES: Record<SlugLegal, DocumentoLegal> = {
  terminos,
  privacidad,
  cookies,
  reembolso,
};
