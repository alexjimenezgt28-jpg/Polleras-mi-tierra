export type EntradaResena = {
  nombre: string;
  estilo: string;
  talla: string;
  color: string;
  tecnica?: string;
  categoria?: string;
};

export type Resena = {
  titulo: string;
  entradilla: string;
  parrafos: string[];
  contexto: string;
  oficio: string;
  nota: string;
};

type EstiloResena = {
  familia: string;
  entradilla: string;
  parrafo: string;
  contexto: string;
  uso: string;
};

type TecnicaResena = {
  parrafo: string;
  oficio: string;
};

type CategoriaResena = {
  parrafo: string;
};

const estilos: Record<string, EstiloResena> = {
  Montuna: {
    familia: "La pollera montuna",
    entradilla:
      "Es el traje de uso diario que se volvió fiesta. Su historia se cuenta en el vuelo de la tela y en la libertad de quien la viste.",
    parrafo:
      "La montuna pertenece a la vida de campo y de pueblo. Se usaba para trabajar, caminar y asistir a fiestas patronales; con el tiempo se convirtió también en una forma de mostrar identidad regional. Su sencillez no es ausencia de historia: es memoria de uso.",
    contexto:
      "Se asocia al interior de Panamá, a la faena, a los desfiles y a las celebraciones comunitarias.",
    uso: "El corte cómodo y la tela fresca permiten que la prenda acompañe el movimiento sin perder elegancia.",
  },
  Guararé: {
    familia: "La pollera guarareña",
    entradilla:
      "Guararé, en Los Santos, es uno de los grandes nombres de la pollera panameña. Allí la labor se hereda, se enseña y se muestra con orgullo.",
    parrafo:
      "El Festival de la Mejorana y el museo local han ayudado a sostener la memoria textil de la comarca. En Guararé la pollera no es solo traje: es lenguaje, música y forma de pertenencia.",
    contexto:
      "Los Santos conserva una de las tradiciones de labor textil más reconocidas del país.",
    uso: "Las piezas de Guararé suelen combinar labor fina, colores alegres y una presencia escénica muy cuidada.",
  },
  "Chiriquí": {
    familia: "La basquiña chiricana",
    entradilla:
      "Las tierras altas tienen su propia voz. La basquiña chiricana reúne vuelo, alforzas y cintas en una silueta que se reconoce de lejos.",
    parrafo:
      "La tradición chiricana se celebra cada año en el Paseo de la Basquiña. Su historia habla de regiones, de músicas y de una manera muy particular de hacer fiesta con la ropa.",
    contexto:
      "Chiriquí aporta una variante regional con mucho color, vuelo y trabajo de tela.",
    uso: "Las alforzas y las cintas organizan el movimiento del vestido y dan relieve a la falda.",
  },
  Chorrerana: {
    familia: "La pollera chorrerana",
    entradilla:
      "La Chorrera tiene una pollera propia: reconocible por su vuelo, su labor y su papel dentro de la cumbia con velas.",
    parrafo:
      "La pollera chorrerana se asocia a la danza y a la identidad del distrito. Su pollerón amplio y su labor cuidada convierten cada aparición en un gesto de pertenencia colectiva.",
    contexto:
      "La tradición chorrerana es muy visible en las fiestas patronales y en las presentaciones de cumbia.",
    uso: "La luz de las velas y el movimiento de la danza hacen que el vuelo de la tela sea parte del espectáculo.",
  },
  Blanca: {
    familia: "La pollera blanca",
    entradilla:
      "El blanco sobre blanco es una forma de rigor y de belleza. En bautizos, bodas y primeras comuniones, la pollera blanca ocupa un lugar central.",
    parrafo:
      "La pollera blanca acompaña ritos y celebraciones familiares. Al trabajar en un solo color, la labor debe ser impecable: cualquier error se nota, por eso exige paciencia y precisión.",
    contexto:
      "Es la pollera de los grandes momentos familiares y de las presentaciones formales.",
    uso: "El blanco no es simple: es una manera de demostrar oficio con luz, textura y limpieza de ejecución.",
  },
  Organza: {
    familia: "La pollera de organza",
    entradilla:
      "La organza aportó ligereza y luminosidad al vestir festivo panameño, especialmente durante el siglo XX.",
    parrafo:
      "Esta tela permitió polleras de color suave, caída fresca y encajes delicados. Su aparición ensanchó el repertorio de la pollera sin romper con la costumbre de lucir labor y buen vuelo.",
    contexto:
      "La organza se volvió una opción frecuente para eventos de día y celebraciones calurosas.",
    uso: "Su transparencia y su peso ligero hacen que el movimiento sea más aéreo y visualmente delicado.",
  },
  Coquito: {
    familia: "La pollera de coquito",
    entradilla:
      "El coquito es una tela bordada a mano que entró con fuerza en el vestir festivo. Sus motivos florales tienen una alegría muy reconocible.",
    parrafo:
      "La pollera de coquito muestra cómo el bordado puede convertirse en toda la superficie del traje. Es una tradición de paciencia: cada flor y cada hoja se construyen con hilo, aguja y tiempo.",
    contexto:
      "El coquito es muy apreciado en conjuntos folclóricos y en piezas de colección.",
    uso: "El dibujo continuo de la tela dispensa de grandes labores adicionales y deja que el bordado sea el protagonista.",
  },
  "Lujo": {
    familia: "La pollera de gala",
    entradilla:
      "La pollera de lujo es la pieza de gran ocasión: labor fina, vuelo generoso y accesorios pensados para acompañar un momento especial.",
    parrafo:
      "En la gala santeña convergen bordado, calado, encaje, joyero y tembleques. Cada elemento tiene un lugar y una función; el conjunto se lee como una composición completa, no como prendas aisladas.",
    contexto:
      "Se reserva para bodas, presentaciones, desfiles y actos de gran formalidad.",
    uso: "La riqueza de la labor y el movimiento de la falda hacen que la pollera de gala sea una pieza escénica.",
  },
};

const tecnicas: Record<string, TecnicaResena> = {
  "Bordado a mano": {
    parrafo:
      "El bordado a mano dibuja flores, aves y follaje con hilo y aguja. Es una labor de paciencia: la línea se corrige sobre la marcha y no se puede apurar.",
    oficio: "Aguja, hilo y una mano que decide cada matiz del dibujo.",
  },
  "Marcado (punto de cruz)": {
    parrafo:
      "El marcado, o punto de cruz, construye el motivo cuadro por cuadro. De ahí su ritmo geométrico y su aire de reliquia bordada.",
    oficio: "Punto por punto, sobre un conteo exacto del tejido.",
  },
  "Zurcido y calado": {
    parrafo:
      "El zurcido rellena y da cuerpo al motivo; el calado abre pequeñas ventanas en la tela. Juntos crean ese juego de llenos y vacíos que caracteriza la labor.",
    oficio: "Rellenar, vaciar y volver a dibujar con hilo.",
  },
  "Talco al sol": {
    parrafo:
      "El talco al sol coloca una tela sobre otra y recorta el dibujo para que el color aparezca desde arriba. Es una labor de contraste y precisión.",
    oficio: "Superponer, recortar y revelar el color desde la superficie.",
  },
  "Talco en sombra": {
    parrafo:
      "El talco en sombra trabaja blanco sobre blanco: la figura se insinúa desde abajo y se revela con la luz. Es una de las labores más delicadas.",
    oficio: "Esconder el dibujo bajo la tela para que la luz lo encuentre.",
  },
  "Encaje de mundillo": {
    parrafo:
      "El encaje de mundillo se teje con decenas de bolillos sobre un patrón de alfileres. Una trencilla fina puede llevar semanas y guarda el pulso de quien la hizo.",
    oficio: "Bolillos, alfileres y una trama que avanza muy despacio.",
  },
  "Sin labor (tela estampada)": {
    parrafo:
      "La tela estampada acerca la pollera a la vida cotidiana y a la fiesta popular. Su fuerza está en el color, el corte y el movimiento.",
    oficio: "Elegir el estampado, respetar el corte y dejar que la tela hable.",
  },
};

const categorias: Record<string, CategoriaResena> = {
  Camisa: {
    parrafo:
      "La camisa es la parte superior del conjunto: mangas amplias, arandelas y labor en el pecho. Su caída acompaña el movimiento de los brazos.",
  },
  Falda: {
    parrafo:
      "La falda, o pollerón, es la pieza que da vuelo. En la pollera de gala se arma por secciones y su movimiento pasa a ser parte de la danza.",
  },
  Enagua: {
    parrafo:
      "La enagua es la capa interior que protege y da cuerpo. Aunque casi no se ve, sostiene la silueta y el sonido del conjunto.",
  },
  Rebozo: {
    parrafo:
      "El rebozo cubre los hombros y acompaña actos religiosos y de gala. Sus flecos y su labor repiten el lenguaje del resto del traje.",
  },
  Vestido: {
    parrafo:
      "El vestido reúne la silueta en una sola pieza. En la tradición chiricana, la basquiña y la chambra muestran variantes regionales muy particulares.",
  },
  Pollera: {
    parrafo:
      "La pollera es un conjunto, no una sola prenda: camisa, pollerón, enagua, rebozo y accesorios dialogan entre sí.",
  },
};

const estiloRespaldo: EstiloResena = {
  familia: "La pollera panameña",
  entradilla:
    "Cada pollera guarda una parte de la historia del vestir panameño: oficio textil, fiesta y memoria familiar.",
  parrafo:
    "La pollera panameña se construye con tiempo y con oficio. Cada región le ha dado un acento propio, pero todas comparten la misma idea: vestir el cuerpo para celebrar y para pertenecer.",
  contexto: "La pollera es una de las expresiones textiles más reconocibles de Panamá.",
  uso: "Sus materiales y su caída están pensados para acompañar el movimiento y la fiesta.",
};

const tecnicaRespaldo: TecnicaResena = {
  parrafo:
    "La labor textil es el corazón de la pollera. Hilo, aguja y tiempo convierten una tela sencilla en una pieza con historia.",
  oficio: "Cada puntada suma paciencia y carácter a la prenda.",
};

function buscar<T>(mapa: Record<string, T>, clave: string | undefined, respaldo: T): T {
  if (clave === undefined) {
    return respaldo;
  }

  return mapa[clave] ?? respaldo;
}

export function resenaDe(articulo: EntradaResena): Resena {
  const estilo = buscar(estilos, articulo.estilo, estiloRespaldo);
  const tecnica = buscar(tecnicas, articulo.tecnica, tecnicaRespaldo);
  const categoria = articulo.categoria === undefined ? null : categorias[articulo.categoria] ?? null;
  const parrafos = [
    estilo.parrafo,
    tecnica.parrafo,
    categoria?.parrafo ?? estilo.uso,
  ];

  return {
    titulo: `${estilo.familia}: memoria en movimiento`,
    entradilla: `${estilo.entradilla} «${articulo.nombre}» se presenta en ${articulo.color.toLowerCase()} y talla ${articulo.talla}.`,
    parrafos,
    contexto: estilo.contexto,
    oficio: tecnica.oficio,
    nota:
      "Reseña elaborada con base en fuentes públicas sobre la pollera panameña, su historia y sus técnicas. No sustituye una certificación de origen ni una tasación; cada pieza puede tener variantes de confección.",
  };
}
