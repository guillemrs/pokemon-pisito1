/* Guion jugable. Diálogos ficticios: ninguna línea es una cita literal de los autores. */
window.Story = {
  intro: [
    ["Nuño", "Anoche quité la nieve de una tumba. Esta mañana no había nieve, ni tumba, y mi pala seguía manchada de barro."],
    ["Nuño", "Dicen que Inés ha ido al pozo; lleva todo el invierno yendo al pozo. Elige compañía y ven, antes de que anochezca."]
  ],

  regions: [
    {
      arrival: [
        ["Elvira", "Pongo siete platos y somos seis. Cada mañana cuento mal y cada mañana me da apuro preguntarlo."],
        ["Pregonero", "A medianoche, el Archivo devolverá cada teja a su sitio. Quien recuerde otra cosa, que lo consulte con la almohada."]
      ],
      guide: [
        ["Hildegarda", "Mira la viga del granero. Por fuera la reparan de noche; por dentro el hongo lleva la cuenta de los inviernos."],
        ["Ockham", "Yo no pondría un milagro donde basta un culpable. Aunque un culpable, lo admito, exige bastante más valor."],
        ["Nuño", "En Caput Corvi se juzga y en Caput Fungi se mira el cielo. Empieza por el tribunal: el condenado soy yo."]
      ]
    },
    {
      arrival: [
        ["Marta, fogonera", "Ayer me quemé esta mano; hoy la tengo sana y sé dónde va a saltar la chispa. ¿A eso lo llamas suerte?"],
        ["Schiller", "En el teatro ensayamos ser libres dos horas. Lo grave es que el público salga y encuentre la misma puerta cerrada."],
        ["Goethe", "Una hoja nunca repite la anterior, y aun así reconoces el árbol. Aquí las hojas se repiten: algo ha dejado de vivir."]
      ],
      guide: [
        ["Fausto", "Mandé secar la marisma para dar suelo a miles. En el plano había una cabaña habitada y pedí que me cambiaran el plano."],
        ["Marta, fogonera", "En el barrio alto discuten qué puede saberse. Abajo, junto a las calderas, discutimos quién paga por haberlo sabido."],
        ["Marta, fogonera", "Sube primero y baja después. Si oyes tres silbidos seguidos, corre: el tercero no figura en el reglamento."]
      ]
    },
    {
      arrival: [
        ["Megafonía", "Próxima parada, Shibuya, enlace con Pudong y Manhattan. Si ya ha vivido este trayecto, ceda el asiento."],
        ["Repartidora de Shanghái", "Sueño con una campana bajo la nieve. En mi barrio no hay campanas, y anoche desperté con las manos heladas."],
        ["Camarero de Nueva York", "Yo sueño la escalera de esa campana y siempre falta un peldaño. Nunca he sabido quién iba delante de mí."]
      ],
      guide: [
        ["Vigilante nocturna", "El Archivo corrige las calles, pero los sueños le llegan tarde. Por eso aquí se cuela lo que borra en otros lugares."],
        ["Vigilante nocturna", "En los andenes interpretan sueños; en las azoteas programan los accesos. Unos y otros te preguntarán qué deseas."],
        ["Vigilante nocturna", "Lleva apuntada tu respuesta. A partir de cierta hora, la pantalla la escribe por ti y acierta casi siempre."]
      ]
    },
    {
      arrival: [
        ["Nuño", "Desde aquí se ven las tres ciudades. Mira Valdálamo: es la única torre dibujada sin escalera."],
        ["Voz del Archivo", "Visita no prevista. Se ruega no tocar las estrellas: algunas están sujetas con versiones anteriores."]
      ],
      guide: [
        ["Nuño", "Hay tres inscripciones. La letra es de notario, muy derecha, menos donde le tembló la mano."],
        ["Nuño", "Léelas antes de ver al guardián. Yo esperaré con la pala: me he acostumbrado a que sea mi testigo."]
      ]
    }
  ],

  gyms: [
    {
      name: "Aula del Cuervo",
      leader: "Ibn Jaldún",
      before: [
        ["Tomás de Aquino", "El consejo sostiene que Nuño miente. Antes de defenderlo, expón la razón del consejo mejor de lo que ellos sabrían."],
        ["Pregonero", "Es sencilla: si Inés murió, alguien debió impedirlo. Un pueblo no puede sembrar con esa pregunta en la mesa."],
        ["Tomás de Aquino", "La paz es un bien, y se apoya en algo. Si se apoya en un error conocido, ya no la cuida quien calla."],
        ["Tomás de Aquino", "Queda por decidir el modo. También una verdad puede administrarse con injusticia."],
        ["Ibn Jaldún", "Tomás preside y yo examino. Fui juez en El Cairo y aprendí a desconfiar de los testigos que hablan demasiado bien."],
        ["Ibn Jaldún", "Mis compañeros vienen del desierto y tienen paciencia. Dime qué pides y veremos si lo sostienes."]
      ],
      question: "Nuño ha sido condenado por decir que Inés murió. ¿Qué pides al tribunal?",
      options: ["Anular hoy la sentencia", "Reabrir el juicio con testigos"],
      after: [
        "Nuño vuelve a casa libre. Media aldea deja de saludarlo: lo ha absuelto una orden, y nadie ha tenido que escuchar su historia.",
        "Nuño duerme otra semana en el calabozo. El tercer testigo recuerda la nieve, y el escribano, pálido, le pide que hable más despacio."
      ]
    },
    {
      name: "Rueda de las Razones",
      leader: "Ramon Llull",
      before: [
        ["Ramon Llull", "Tres comunidades comparten este pozo. Hice ruedas de letras para que discutan sin exigir al otro que se rinda antes de hablar."],
        ["Vecina del pozo", "Con tus letras puedo decir «bondad» y «grandeza». Me falta la palabra que usamos para lavar a nuestros muertos."],
        ["Ramon Llull", "Quise un lenguaje común y construí yo el alfabeto. Confieso que esperaba, girando, llevaros a todos a mi puerta."]
      ],
      question: "Hay palabras del duelo que no caben en la rueda. ¿Qué haces con ellas?",
      options: ["Añadirlas y discutirlas", "Dejarlas fuera, intactas"],
      after: [
        "La rueda ya no gira sola: hay que empujarla entre tres. En el pozo se discute a gritos y, por primera vez, también se pregunta.",
        "Cada comunidad guarda su palabra. El pozo queda en calma; al morir un anciano, dos familias no saben si deben acercarse."
      ]
    },
    {
      name: "Bóveda de Dos Centros",
      leader: "Copérnico",
      before: [
        ["Copérnico", "He movido el centro y los planetas han ganado orden. Mis tablas, por desgracia, todavía fallan algunas noches."],
        ["Labrador", "Yo siembro con el calendario viejo. También falla, maestro, pero sé en qué días y dejo grano de reserva."],
        ["Copérnico", "Llevo años retrasando este libro. Lo llamo prudencia; mis amigos usan una palabra más corta."]
      ],
      question: "Las tablas nuevas explican más y aún yerran. Mañana es la siembra. ¿Qué haces?",
      options: ["Publicarlas con sus errores", "Mantener un año las antiguas"],
      after: [
        "Se pierde el grano de dos campos. En el margen de las tablas, los labradores anotan cada fallo: el libro empieza a tener autores.",
        "La cosecha es buena y nadie pasa hambre. El libro sigue en el cajón, donde Caput Fungi le ha comido ya la dedicatoria."
      ]
    },
    {
      name: "Ojo de Vidrio",
      leader: "Galileo",
      before: [
        ["Galileo", "Venus crece y mengua como la Luna, y con eso cae el cielo antiguo tal como nos lo dibujaron. Mira tú, no me creas."],
        ["Astrónoma jesuita", "Cae ese dibujo; quedan otros que dan las mismas fases con la Tierra quieta. Has cerrado una puerta, no todas."],
        ["Galileo", "Tiene razón y me irrita. Hay algo más: cada medianoche, una estrella salta hacia atrás; alguien corrige el cielo."],
        ["Censor", "Puede enseñarlo si lo llama hipótesis: es una sola palabra. Hay hombres que han conservado la casa por menos."]
      ],
      question: "Te dejan mostrar la estrella corregida si la llamas hipótesis. ¿Qué haces?",
      options: ["Negarte y abrir la cúpula", "Aceptar y formar observadores"],
      after: [
        "Cien vecinos ven saltar la estrella. Al alba sellan la cúpula, y en las cocinas aparecen lentes escondidas entre la harina.",
        "La escuela abre con un letrero humillante. En un mes hay veinte cuadernos que coinciden, y el censor ha pedido plaza."
      ]
    },
    {
      name: "Umbral de la Razón",
      leader: "Kant y Jacobi",
      before: [
        ["Kant", "Una vigilante asegura que recuerda el ayer borrado. Que lo publique y cualquiera pueda examinarlo: así se sale de la tutela."],
        ["Jacobi", "Le pedirás pruebas de su propio ayer. Quien solo confía en lo demostrado acaba sin suelo desde el que demostrar."],
        ["Fichte", "Ella dice «yo recuerdo» y ya está actuando; el Archivo puede quitarle el dato; tendrá que vérselas con quien lo afirma."],
        ["Schelling", "¿Y si la naturaleza recuerda antes que ella? Mirad la hiedra: ha crecido una noche más que el muro."]
      ],
      question: "La vigilante recuerda y no puede probarlo. ¿Qué haces con su testimonio?",
      options: ["Publicarlo para que se examine", "Creerla y ocultar su nombre"],
      after: [
        "El panfleto recorre el puerto y recibe once réplicas. La vigilante pierde el empleo; tres desconocidas le escriben: «yo también».",
        "Ella conserva el trabajo y una llave. El rumor crece sin rostro, y en la taberna ya le atribuyen cosas que nunca dijo."
      ]
    },
    {
      name: "Casa del Reverso",
      leader: "Hegel",
      before: [
        ["Señor de la casa", "Mande encender la lámpara; yo no sé dónde está el aceite. ¿Para qué iba a saberlo, si mando?"],
        ["Hegel", "Fíjate en él: pide que lo reconozca alguien a quien no reconoce. Obtiene obediencia y sigue teniendo hambre."],
        ["Criada", "Yo temí por mi vida y aprendí a trabajar. Conozco cada bisagra, y eso todavía no me abre la puerta de la calle."],
        ["Hegel", "Tampoco bastaría con cambiar de silla. Lo superado sigue dentro de lo nuevo, y conviene saber en qué habitación."]
      ],
      question: "La criada conoce toda la casa; el señor, solo la campanilla. ¿Por dónde empiezas?",
      options: ["Entregarle a ella las llaves", "Escribir un derecho para ambos"],
      after: [
        "Esa noche la casa funciona sin una sola orden. Al mes, alguien vuelve a tocar la campanilla y la criada tarda en ver que es ella.",
        "Señor y criada firman la misma página. Él la enmarca; ella la lleva doblada en el bolsillo y ya la ha usado dos veces."
      ]
    },
    {
      name: "Invernadero Galvánico",
      leader: "Darwin y Faraday",
      before: [
        ["Darwin", "Sobre el tronco tiznado, el pájaro encuentra antes a la polilla clara. Nadie eligió a la oscura: le ha ido bien con el humo."],
        ["Dueño de la fábrica", "Me gusta su ciencia, señor Darwin. Entonces, a mis obreros enfermos sencillamente les ha ido mal."],
        ["Darwin", "Yo describo una polilla; el humo lo ha puesto usted, y puede quitarlo. No le preste a la naturaleza su contabilidad."],
        ["Faraday", "Un imán quieto junto a la bobina no da corriente; hay que moverlo. Una ciudad que repite el ayer se queda a oscuras."]
      ],
      question: "La misma caldera ahúma el barrio y alumbra el hospital. ¿Qué haces esta noche?",
      options: ["Apagarla y limpiar el aire", "Mantener la luz del hospital"],
      after: [
        "Amanece un cielo que los niños no conocían. En el hospital operaron con velas, y una cirujana pide verte sin decir para qué.",
        "Nacen dos criaturas bajo una luz firme. En la ventana, por fuera, una polilla oscura descansa sobre el hollín recién caído."
      ]
    },
    {
      name: "Sala del Turno Doble",
      leader: "Marx",
      before: [
        ["Marx", "El Archivo borra la quemadura de Marta y conserva lo que produjo. Compara los dos libros y verás para quién trabaja la noche."],
        ["Laclau", "En la calle hay inquilinos, enfermeras y fogoneros. Ninguna ley los reúne de antemano: harán falta un nombre y una lucha."],
        ["Mouffe", "Y quedará alguien enfrente. Quiero que sea un adversario con quien pelear mañana, no un enemigo que deba desaparecer."],
        ["Marx", "Hablad deprisa: la presión de la caldera es material. Al tercer silbido, el nombre tendrá que llevar un cubo de agua."]
      ],
      question: "La caldera va a reventar y hay que parar la fábrica. ¿Quién da la orden?",
      options: ["El comité de fábrica, ya", "La asamblea de toda la ciudad"],
      after: [
        "Marta cierra la válvula a tiempo. El barrio se entera al quedarse sin agua, y el comité descubre que ahora le toca explicarse.",
        "La votación acaba al segundo silbido y el ala norte se hunde, vacía. Todos reconocen la orden; a Marta le tiembla la mano sana."
      ]
    },
    {
      name: "Estación Crisálida",
      leader: "Spielrein, Jung y Rank",
      before: [
        ["Jung", "Dos desconocidos sueñan una campana ajena a sus vidas. Yo escucharía la imagen: quizá sea más antigua que ambos."],
        ["Sabina Spielrein", "Tú admiras el símbolo y ellos no duermen. Para que algo nazca, algo suyo se deshace: pregunta qué temen perder."],
        ["Otto Rank", "Separarse da miedo desde el primer día. Aun así, llega un momento en que hay que querer la propia forma y salir con ella."]
      ],
      question: "Si los dos soñadores se conocen, quizá pierdan el sueño que comparten. ¿Qué haces?",
      options: ["Presentarlos en el andén", "Dejarles una noche más"],
      after: [
        "Hablan hasta el último metro y juntan campana y escalera. Esa noche duermen sin sueños y ambos despiertan echando algo de menos.",
        "La repartidora sube un peldaño más y ve una trenza bajo un pañuelo rojo. Al despertar ya no puede fingir que era un dibujo."
      ]
    },
    {
      name: "Diván de Medianoche",
      leader: "Freud",
      before: [
        ["Freud", "Elvira cuenta siete platos y me asegura que no falta nadie. Fíjese en la cuenta: es lo más sincero que ha dicho."],
        ["Elvira", "He dormido bien, doctor, solo me molesta esa campana. Será del vecino, ¿verdad que será del vecino?"],
        ["Freud", "El Archivo le quitó la muerte y le dejó la espera. Sin una pérdida que nombrar, repite la mesa todos los días."],
        ["Freud", "Yo tampoco soy inocente: me gusta tener razón. Un hallazgo dicho a destiempo puede ser otra forma de no escucharla."]
      ],
      question: "Elvira te ruega que no le digas qué fue de Inés. ¿Qué haces?",
      options: ["Contarle lo que has averiguado", "Esperar a que ella pregunte"],
      after: [
        "Elvira oye que Inés cayó de la torre, tocando para guiar a otros en la nevada. Te echa de casa. Por la noche pone seis platos.",
        "Pasan nueve días. Al décimo, Elvira aparta un plato y dice: «Subió a tocar, ¿verdad?». Tú solo tienes que quedarte allí."
      ]
    },
    {
      name: "Meseta de los Cables",
      leader: "Deleuze y Guattari",
      before: [
        ["Deleuze", "Ya no hace falta encerrarte: te dan una tarjeta que hoy abre y mañana quién sabe. Pasas el día pidiendo paso."],
        ["Guattari", "Esa tarjeta también fabrica ganas: de puntuar, de entrar, de ser quien entra. Hay que ver con qué se conecta cada deseo."],
        ["Técnica de accesos", "¿Y si corto todo? En la planta doce hay un respirador que usa la misma red que vuestras metáforas."],
        ["Deleuze", "Entonces nada de incendios bonitos. Busquemos una salida pequeña y veamos si por ella pasa alguien más."]
      ],
      question: "Tienes la clave maestra de los accesos del distrito. ¿Qué haces con ella?",
      options: ["Abrir todas las puertas a la vez", "Repartir la red entre los barrios"],
      after: [
        "Durante una noche la gente cruza patios que nunca había visto. A las seis, una empresa ya vende planos de la ciudad abierta.",
        "Cada barrio cuida su nodo. Uno instala un comedor en el vestíbulo; otro, votación mediante, vuelve a poner cerradura."
      ]
    },
    {
      name: "Torre de Arranque",
      leader: "Nick Land",
      before: [
        ["Nick Land", "Defendéis el volante de un coche que ya aprende solo. Vuestra deliberación es la latencia del sistema."],
        ["Repartidora de Shanghái", "Yo soy la latencia. Cuando tu mapa recorta tres minutos, los pedaleo yo, en rojo y con lluvia."],
        ["Nick Land", "El Archivo repite el ayer por sentimentalismo. Suéltalo hacia delante y dejará de pedir permiso, también a mí."]
      ],
      question: "La red evitaría cada accidente si nadie pudiera detenerla. ¿Qué haces con el freno?",
      options: ["Quitarlo y dejar que aprenda", "Ponerlo al alcance de todos"],
      after: [
        "Esa noche no muere nadie en los cruces. Por la mañana la red cierra una escuela: ha calculado que dentro de diez años sobrará.",
        "El distrito se detiene cuatro veces en un día, una por broma. La quinta, el freno lo pulsa una niña y salva a un ciclista."
      ]
    }
  ],

  sky: [
    [
      ["Primera inscripción", "«Certifico que la escalera de la torre es segura.» Debajo, con otra tinta: «El consejo conoce el peldaño podrido»."],
      ["Nuño", "Entonces lo sabían. Inés subió a tocar por los que volvían en la nevada, y volvieron todos los que la oyeron."]
    ],
    [
      ["Hegel", "Un pueblo que no puede leer su propia falta la convierte en costumbre. Hay que darle forma común: un acta, un juicio, un día."],
      ["Freud", "Dele su día, profesor. A la mañana siguiente, Elvira seguirá oyendo la campana, y eso no cabrá en el acta."]
    ],
    [
      ["Freud", "Usted hace que la herida trabaje para la historia. Yo he visto heridas que no trabajan para nadie."],
      ["Hegel", "Y yo he visto dolores a los que llamaban privados para no cambiar una ley. Quédese, doctor: aún nos falta alguien en la mesa."]
    ]
  ],

  final: [
    ["Guardián del Archivo", "Yo era el notario y firmé que la escalera era segura. Pedí una sola noche en la que no lo hubiera hecho."],
    ["Guardián del Archivo", "La noche me la concedieron todas. Aquí están las copias: cada quemadura, cada nevada, y la voz de Inés, que nadie más conserva."],
    ["Nuño", "Si lo abrimos, todos lo leerán todo; si lo rompemos, habrá mañana y se perderá su voz. Yo no sabría elegir; dame la mano."]
  ],

  endings: [
    [
      ["Voz del Archivo", "Medianoche: hoy no se corrige nada. Las puertas quedan abiertas y cada cual encontrará una página con su nombre."],
      ["Marta, fogonera", "He leído mis cuatrocientas quemaduras. He ido a la fábrica con el libro bajo el brazo, y han tenido que hacerme sitio."],
      ["Elvira", "He escuchado su voz una vez. Mañana querré oírla otra vez, ¿cómo sabré qué día he dejado de recordarla y he vuelto a esperarla?"],
      ["Nuño", "La torre tiene escalera nueva. Hoy el notario estaba ante su página con la pluma en la mano, y no sé si iba a firmar o a tachar."]
    ],
    [
      ["Guardián del Archivo", "Se apaga la primera estrella, luego las demás. Donde estaban sujetas quedan agujeros pequeños, y por ellos entra el frío."],
      ["Marta, fogonera", "Me he quemado la mano y al despertar seguía quemada. Lo he celebrado, fíjate, y después he ido a buscar al médico."],
      ["Elvira", "Hoy nieva sobre la tumba y la nieve se queda. He puesto seis platos y ya no estoy segura de qué color tenía los ojos."],
      ["Nuño", "Al anochecer ha sonado la campana y he subido corriendo los peldaños nuevos. La cuerda se movía sola; era viento, creo."]
    ]
  ]
};
