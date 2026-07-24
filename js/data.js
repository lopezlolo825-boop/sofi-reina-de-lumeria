export const APP_DATE = "25 · JULIO · 2026";
export const GUARDIAN_PIN = "2407";

export const prologue = [
  "Mucho antes de que Vila-real tuviera calles, existía al otro lado del mundo visible un reino llamado Lumeria.",
  "Durante la noche en que nació su última heredera, Mórvath, Señor de la Niebla Eterna, atacó el Palacio de las Diez Torres. La reina dividió la corona y envió a su hija al mundo humano.",
  "Veintiún años después, la barrera ha caído. Lumeria ha recordado el verdadero nombre de su reina: Sofía."
];

export const chapters = [
  {
    id:"academy", fantasy:"La Academia del Bardo de Piedra", icon:"🏰",
    title:"El examen de la heredera", relic:"La Estrella de la Memoria", rune:"T", gifts:[1],
    clue:"Busca la fortaleza donde los jóvenes aprendices recorren aulas y pasillos bajo el nombre de un célebre compositor.",
    mapQuery:"IES Francesc Tàrrega, Carrer Ausiàs March 13, Vila-real",
    opening:[
      "Las estatuas de la Academia han perdido sus rostros. Mórvath ha borrado los nombres de quienes estudiaron aquí.",
      "Para abrir el aula real, Sofi deberá terminar el examen que quedó incompleto la noche de su desaparición."
    ],
    ending:"Una estatua recupera el rostro, inclina la cabeza y susurra: «No eres una visitante. Bienvenida de nuevo, majestad.»"
  },
  {
    id:"alchemy", fantasy:"La Casa de las Infusiones Encantadas", icon:"🫖",
    title:"El antídoto de Eira", relic:"La Estrella de la Alegría", rune:"E", gifts:[2],
    clue:"Busca la casa donde hojas, tazas y aromas convierten una pausa en un pequeño hechizo.",
    mapQuery:"Herboté, Avinguda França 37, Vila-real",
    opening:[
      "Eira, la última alquimista real, conserva una fórmula capaz de limpiar el río de Lumeria.",
      "Mórvath ha cambiado el orden de los ingredientes. Una sola combinación evitará que la tristeza envenene el reino."
    ],
    ending:"La poción brilla y proyecta un recuerdo absurdo e indestructible: «Losh dosh somosh guaposh.»"
  },
  {
    id:"forest", fantasy:"El Bosque del Maestro de las Luces", icon:"🌳",
    title:"La caza de los espíritus", relic:"La Estrella del Valor", rune:"Q", gifts:[3],
    clue:"Busca el pequeño bosque urbano que lleva el nombre de un maestro. Sus luces solo aparecen ante quien observa de verdad.",
    mapQuery:"Parque Mestre Joaquín Vidal, Vila-real",
    opening:[
      "Los caminos del bosque cambian de lugar y las luciérnagas están perdiendo su brillo.",
      "La reina deberá demostrar que sabe mirar el mundo real, cooperar con su Guardián y recordar un mapa de luz."
    ],
    ending:"Las luces forman un león alado, emblema de Lumeria. La criatura se arrodilla ante Sofi."
  },
  {
    id:"archive", fantasy:"El Archivo de los Mil Relatos", icon:"📚",
    title:"Las páginas devoradas", relic:"La Estrella de la Curiosidad", rune:"U", gifts:[4],
    clue:"Busca el lugar donde miles de historias duermen en silencio y las palabras esperan a ser despertadas.",
    mapQuery:"Biblioteca Central, Avinguda Pius XII 43, Vila-real",
    opening:[
      "Mórvath se alimenta de historias olvidadas. Cada página vacía vuelve más espesa la Niebla.",
      "El Archivo exige memoria, atención y la capacidad de encontrar un mensaje oculto entre verdades incompletas."
    ],
    ending:"El bibliotecario revela la profecía: «Uno recuperará el reino. El otro decidirá si existe un camino de vuelta.»"
  },
  {
    id:"mirrors", fantasy:"El Santuario de los Espejos Gemelos", icon:"🪞",
    title:"Las vidas que no ocurrieron", relic:"Las Estrellas de la Imaginación y la Identidad", rune:"I", gifts:[5,6],
    clue:"Busca el antiguo refugio convertido en galería, donde el arte y los reflejos custodian futuros que nunca llegaron a existir.",
    mapQuery:"El Convent espai d'art, Carrer Hospital 5, Vila-real",
    opening:[
      "Cada espejo muestra una vida distinta: una Sofi que nunca cruzó el portal, otra que jamás conoció al Guardián y otra convertida en una reina temida.",
      "Algunos reflejos son copias de la Niebla. Solo una mirada atenta distinguirá una posibilidad de una falsificación."
    ],
    ending:"Un reflejo que no imita sus movimientos le dice: «Yo soy la persona que todavía no has decidido ser.»"
  },
  {
    id:"temple", fantasy:"El Templo de la Llama Serena", icon:"🕯️",
    title:"El juramento de los dos guardianes", relic:"La Estrella de la Confianza", rune:"E", gifts:[7],
    clue:"Busca el templo de piedra y calma donde una llama antigua espera dos manos que no se suelten.",
    mapQuery:"Parroquia Sant Francesc, Raval del Carme 55, Vila-real",
    opening:[
      "La llama real solo permanece encendida cuando dos personas eligen confiar, incluso sin conocer las respuestas del otro.",
      "Sofi y su Guardián deberán sincronizarse, responder por separado y escribir una promesa para el futuro."
    ],
    ending:"El espíritu de la antigua reina aparece: «Te envié al mundo humano para que aprendieras aquello que ningún palacio podía enseñarte.»"
  },
  {
    id:"echoes", fantasy:"El Palacio de los Ecos Eternos", icon:"🎸",
    title:"La música sin silencios", relic:"La Estrella de la Esperanza", rune:"R", gifts:[8],
    clue:"Busca el palacio donde la ciudad escucha música y teatro. Allí los ecos aguardan una melodía que pertenezca a vuestra vida humana.",
    mapQuery:"Auditori Municipal Músic Rafael Beltrán Moner, Avinguda Murà 1, Vila-real",
    opening:[
      "Mórvath ha robado el silencio entre las notas. Las canciones se repiten sin emoción, convertidas en ruido.",
      "La reina deberá recordar secuencias, invertirlas y transformar su lenguaje para recuperar la música."
    ],
    ending:"Mórvath aparece por primera vez: «No quiero destruir Lumeria. Quiero liberarla de la obligación de continuar.»"
  },
  {
    id:"fortress", fantasy:"La Fortaleza de los Dulces Eternos", icon:"🍦",
    title:"La elección de la reina", relic:"Las Estrellas del Amor y el Futuro", rune:"O", gifts:[9,10],
    clue:"Busca la fortaleza dulce y fría junto a la antigua muralla. Allí el tiempo permanece detenido y nada llega a derretirse.",
    mapQuery:"Heladería La Murà, Avinguda Murà 22, Vila-real",
    opening:[
      "Dentro de la fortaleza, ningún helado se derrite, ninguna llama se consume y ninguna persona envejece.",
      "Mórvath ofrece a Sofi conservar este cumpleaños para siempre. Para rechazarlo deberá reconstruir todo lo aprendido y elegir una vida que todavía pueda cambiar."
    ],
    ending:"Sofi entrega al antiguo enemigo una página en blanco: «No necesitas decidir cómo terminan todas las historias. Solo debes permitir que continúen.»"
  }
];

export const relicCountByStage = [0,1,2,3,4,6,7,8,10];

export const finalLetter = ({promiseText="",songMeaning=""}={}) => [
  "Sofi:",
  "Puede que no exista realmente un reino escondido detrás de Vila-real. Pero sí existe una persona capaz de convertir lugares normales en recuerdos extraordinarios.",
  "No quiero conservar un día perfecto para siempre. Quiero vivir muchos días contigo: buenos, extraños, divertidos, difíciles, improvisados y nuestros.",
  promiseText ? `En el Templo escribimos esta promesa: «${promiseText}»` : "",
  songMeaning ? `Y nuestra canción significa para nosotros: «${songMeaning}»` : "",
  "Porque el oráculo nunca se equivoca: losh dosh somosh guaposh.",
  "Feliz cumpleaños, mi reina. Ahora y para la siguiente aventura: ÁMONO."
].filter(Boolean);
