/* Guion ampliado de Puerto Bronce (vapor) y Distrito Prisma (psicoanálisis y posmodernidad).
   Se carga encima de region-bronce.js, region-prisma.js y story.js.
   Diálogos ficticios que parafrasean ideas y disputas documentadas en docs/02-vapor.md y docs/03-psicoanalisis-y-posmodernidad.md;
   ninguna línea es una cita literal. */
(() => {
  'use strict';
  const put=(o,x)=>o&&Object.assign(o,x);

  /* ── Puerto Bronce (vapor) ── */
  const B=window.Regions&&Regions.bronce&&Regions.bronce.talk;
  if(B){
    put(B.vigilante,{
      first:[
        'Buenas. Hago la ronda, firmo el parte y después lo olvido, que es lo que manda el reglamento. Esta semana no me ha salido.',
        ['','Saca del abrigo una libreta manchada de carbonilla. La cierra en cuanto la miras.'],
        'Recuerdo una nevada que el Archivo niega. Como vigilante me toca firmar que no cayó ni un copo.',
        'Kant, el de ahí dentro, me partió el problema en dos: en el puesto, obedece; fuera, escribe a los lectores contra la orden que acabas de cumplir.',
        'Suena limpio en un libro. Lo malo es que, cuando sale mi artículo el jueves, la puerta ya se quedó cerrada el lunes.'
      ],
      night:[
        'De noche el farol solo alumbra dos pasos. Lo justo para ver el parte que acabo de firmar, no a quien lo mandó escribir.',
        'A medianoche pasa el carro del Archivo por el muelle. Si te pregunta si hace frío, di que templado.'
      ],
      ask:[
        {q:'¿Qué distingue el uso público del privado?',a:[
          'Kant los llama al revés de como los usamos todos. Uso privado es el del cargo: obedeces para que el puerto no se pare.',
          'Uso público es hablar como ciudadano ante cualquier lector. Ahí no vale la tutela de nadie.',
          'Mi duda es sencilla: ¿qué pasa si la orden que ejecutas en tu cargo borra precisamente a quien iba a leerte?'
        ]},
        {q:'¿Por qué te metiste con la gaceta?',a:[
          'Porque Kant llamó Ilustración a atreverse a pensar sin que otro lleve las riendas.',
          'Lo intenté. El impresor me dijo que pensase lo que quisiera, pero que el papel lo paga el armador.'
        ]},
        {q:'¿Conoces a los del barrio bajo?',a:[
          'A Marta, la fogonera. Dice que en la plaza discutimos si podemos conocer la verdad mientras abajo deciden quién paga el carbón.',
          'No le falta razón. Pero sin un tribunal que admita preguntas, tampoco hay quién defienda a los de abajo.'
        ]}
      ]
    });

    put(B.jacobi,{
      first:[
        '¿Usted sabe que esta plaza existe? No me lo demuestre, que se nos hace de noche. Lo sabe y ya está.',
        ['','Golpea el adoquín con el bastón. El golpe suena hueco, como sobre una bodega.'],
        'Toda prueba se apoya en otra, y esa en una anterior. Si no admites un suelo sin demostrar, te quedas colgando en el aire.',
        'Llevado hasta el final, el afán de explicarlo todo por causas acaba en Spinoza: una maquinaria entera donde no cabe nadie libre.',
        'Kant responde que, si das un salto de fe, cualquier iluminado se da la razón. Eso, por desgracia, también es verdad.'
      ],
      night:[
        '¿Oyes el reloj del muelle? Kant dice que el tiempo es una forma nuestra de ordenar lo que nos afecta.',
        'Yo le pregunto qué es eso que nos afecta si no podemos decir ni una palabra de ello. Ahí siempre cambia de tema.'
      ],
      ask:[
        {q:'¿Qué es ese «salto» tuyo?',a:[
          'Aceptar que hay certezas inmediatas —que existe este muelle, que tú estás delante, que eres libre— de las que vive toda demostración.',
          'No es cerrar los ojos. Es reconocer que el razonamiento necesita un suelo que él solo no puede fabricar.'
        ]},
        {q:'¿Por qué temes tanto a Spinoza?',a:[
          'No lo temo, lo admiro, y por eso aviso. Es el único sistema racional consecuente de arriba abajo.',
          'Si nada queda fuera de la cadena de causas, la libertad es un malentendido. Y entonces, ¿a quién le pides cuentas por lo que pasó en la nieve?'
        ]},
        {q:'¿Qué le reprochas a Fichte?',a:[
          'Que quitó la cosa en sí y dejó al yo construyéndolo todo desde sí mismo. A eso lo llamé nihilismo.',
          'Un yo que solo se encuentra a sí mismo en el espejo acaba muy solo. Aunque reconozco que Fichte hablaba también de chocar con algo que resiste.'
        ]}
      ]
    });

    put(B.criada,{
      first:[
        'Salgo a por aceite. El señor ha tocado la campanilla porque se le apaga la lámpara. Dónde está la garrafa, ni idea tiene.',
        ['','Deja un momento el cubo de latón en el suelo. Tiene los nudillos ásperos de fregar.'],
        'Quiere que lo admire. Pero como para él yo no cuento, mi admiración le sabe a poco y vuelve a tocar la campanilla.',
        'Yo, de tanto arreglar esta casa, la conozco tabla por tabla. Hay un cajón que cierra bien gracias a mí, y a veces lo abro solo por verlo.',
        'Hegel cuenta esta escena de maravilla. Luego la gente entiende que al final mando yo. Mire el cubo y dígame quién carga con él.'
      ],
      night:[
        'A esta hora el señor duerme y la casa parece mía. Luego dan las seis y vuelve a ser suya.',
        'Probé a sentirme libre por dentro, como dicen los estoicos. Muy elegante. El cubo pesaba exactamente lo mismo.'
      ],
      ask:[
        {q:'¿El trabajo libera, como dicen?',a:[
          'Te enseña qué resiste y te saca de la cabeza del señor. Eso es verdad.',
          'Pero nadie sale libre de una cocina solo por haber aprendido a fregar mejor. Hegel no escribió una revolución; después de la servidumbre puso a un esclavo que se consuela pensando.'
        ]},
        {q:'¿Qué quiere decir Hegel con «reconocimiento»?',a:[
          'Que nadie es alguien a solas: necesitas que te mire alguien a quien tú también reconozcas como igual.',
          'El señor quiere respeto de alguien a quien trata como mueble. Es un trato roto desde la primera línea.'
        ]},
        {q:'¿Qué opinas de lo que pasa en el muelle?',a:[
          'Hegel escribió que el mercado crea riqueza y a la vez una multitud sobrante, sin sitio ni orgullo.',
          'Y mira cómo acaba su capítulo: mandando barcos al comercio exterior. Por eso este puerto no deja de ensanchar los muelles.'
        ]}
      ]
    });

    put(B.goethe,{
      first:[
        'Escribí de un hombre que ganaba tierra al mar. En su plano estorbaba la casita de dos ancianos, Filemón y Baucis, justo donde quería mirar su obra.',
        'Fausto ordenó que los trasladaran. Sus hombres prendieron fuego a la casa y los mataron. Él se quejó de que eso no era lo que había pedido.',
        ['','Mira las chimeneas del puerto, donde una grúa tapa el cielo rojizo.'],
        'Al final, ya ciego, oye palas y cree que están levantando una tierra libre para millones. En realidad le están cavando la tumba.',
        'Y aun así lo salvé en la última escena. Muchos me lo reprochan. Tuve la prudencia de que esa parte saliera después de mi muerte.'
      ],
      night:[
        'De noche las calderas suenan como aquellas palas. Uno nunca sabe si están abriendo un canal o enterrando una casa.',
        'La pregunta sigue sin cerrarse: si quien transforma el mundo es salvado, ¿qué consuelo le queda a quien vivía en la cabaña?'
      ],
      ask:[
        {q:'¿En qué consistía el pacto de Fausto?',a:[
          'No vendió el alma por dinero ni por saber, sino en una apuesta: perdería el día en que le dijera a un instante «detente, eres tan hermoso».',
          'Es la fiebre de no conformarse nunca. Crea puertos enteros y no soporta una sola casita que se quede quieta.'
        ]},
        {q:'¿Y qué decía Schiller de todo esto?',a:[
          'Mi amigo temía que la división del trabajo nos partiera en pedazos: unos puro cálculo, otros puro cansancio.',
          'Propuso educar por el juego y la belleza antes de cambiar las leyes. En el muelle algunos le responden que mientras se abre el teatro, la cantina sigue vacía.'
        ]}
      ]
    });

    put(B.marta,{
      first:[
        'Cuidado con la manga, que mancho. Ayer me quemé esta mano con la compuerta y hoy ha amanecido lisa. El Archivo me borró la herida y se quedó con el carbón que paleé.',
        ['','Se mira la palma limpia con fastidio, como si le hubieran quitado una prueba.'],
        'La jornada me la pagan tal como se firmó. En la nómina no hay trampa, que la repaso yo con lápiz.',
        'El truco es otro: a media tarde ya he producido lo que cuesta mantenerme en pie, y todavía me quedan horas de pala.',
        'Luego trajeron una caldera «ahorradora». Me pusieron a vigilar dos. Trabajo se habrá ahorrado, pero a mi espalda no ha llegado.'
      ],
      night:[
        'Cuando suena el segundo silbido nos relevamos. Al tercero no figura nada en el reglamento, y por eso todo el mundo mira las válvulas.',
        'He visto a un viajero con abrigo tomando notas junto a la correa parada. Un obrero seguía moviendo los brazos sin carga, y el hombre le preguntó por qué no paraba el cuerpo.'
      ],
      ask:[
        {q:'¿Qué es eso de que no te roban en la nómina?',a:[
          'Marx lo explica sin necesidad de llamar ladrón al contable. El patrón compra tu capacidad de trabajar durante diez horas.',
          'Pero esa capacidad produce más valor del que cuesta pagarte la cena y la cama. La diferencia se queda en la fábrica, todo muy legal.'
        ]},
        {q:'¿Entonces la culpa es de la máquina?',a:[
          'La máquina no ha puesto el horario ni ha cerrado las ventanas. Podría acortar el turno de todos.',
          'Si en vez de eso nos marca el paso como un capataz de hierro, la pregunta es quién manda sobre la máquina.'
        ]},
        {q:'¿Quién era ese viajero del abrigo?',a:[
          'No dio su nombre. Hegel le estaba explicando cómo el puerto vive de nuestro turno, y el otro se fijó en el gesto repetido de un compañero.',
          'Dijo que se iba en el barco nocturno hacia Distrito Prisma. Me dejó la impresión de que lo que se borra aquí no desaparece: se muda de barrio.'
        ]}
      ]
    });

    put(B.cocinera,{
      first:[
        'Coge un cuenco. La sopa es de ayer, como casi todo en este puerto.',
        ['','Remueve el cucharón. El vapor huele a puerro, hierro y hollín.'],
        'Los de la caldera entran a las seis cenados, descansados y con la camisa limpia. En los libros de la fábrica parece que nacen ya listos a la puerta.',
        'Unas compañeras piden salario por el trabajo de casa: no porque nos encante fregar, sino para que se vea que es trabajo y poder negarnos.',
        'Otras temen que, si nos ponen jornal en la cocina, no nos dejen salir jamás de ella. Lo discutimos cada noche; luego hay que fregar, y ahí se acaba la teoría.'
      ],
      night:[
        'A esta hora vienen los del turno partido. Hablan en voz baja de huelga, y yo miro cuántas patatas quedan en el saco.',
        'Sin olla no hay huelga que aguante una semana. Eso en los manifiestos suele ir en letra pequeña.'
      ],
      ask:[
        {q:'¿Qué tiene que ver la cocina con la fábrica?',a:[
          'Alguien tiene que cuidar, alimentar y remendar a quien entra en la caldera. Sin ese trabajo invisible, la fábrica no dura dos días.',
          'Llamarlo «cariño» sale baratísimo a quien cobra por el vapor.'
        ]},
        {q:'¿Apoyas la huelga de Marta?',a:[
          'Claro que sí. Y por eso pregunto desde hoy quién hace la cena de los piquetes y quién cuida a los críos mientras discuten en la asamblea.'
        ]}
      ]
    });

    put(B.delegada,{
      first:[
        'Firma aquí. Bueno, léelo antes, que luego me dicen que firman a ciegas.',
        ['','Sujeta un fajo de hojas sujetas con una pinza de cobre; cada una tiene una letra distinta.'],
        'Tengo a los inquilinos del muelle, a las enfermeras del hospital y a los fogoneros. Cada grupo trae su agravio y nadie pensaba sentarse con el de al lado.',
        'Laclau y Mouffe sostienen que un pueblo no nace hecho del oficio: hay que tejerlo con un nombre común y una frontera clara.',
        'El nombre nos llevó tres tardes. Un fogonero viejo me soltó que, si no paramos la caldera, el nombre no va a parar nada. Lo apunté para la cuarta tarde.'
      ],
      night:[
        'De noche los carteles duran menos que el pan. El Archivo no los arranca: les cambia una palabra para que parezcan anuncios del puerto.',
        'Gramsci decía que no basta con tomar una puerta; hay que disputar el sentido común calle por calle.'
      ],
      ask:[
        {q:'¿Adversario o enemigo?',a:[
          'Mouffe marca la raya: a un enemigo quieres borrarlo del mapa; a un adversario quieres vencerlo en una disputa que siga abierta mañana.',
          'Suena civilizado, y cuesta horrores cuando el de enfrente es quien decide si tu calle tiene aire limpio.'
        ]},
        {q:'¿Qué le diría Rosa Luxemburg a vuestras firmas?',a:[
          'Que las reformas sirven, pero si olvidas para qué las pides, acabas administrando la misma caldera con mejores guantes.',
          'Ella no anunció una victoria segura: puso delante una bifurcación, o salida común o barbarie.'
        ]}
      ]
    });

    put(B.farera,{
      first:[
        'Esta luz sale de un imán, una bobina de cobre y mi brazo. Lo del brazo rara vez sale en el folleto.',
        ['','Mueve un imán cerca de la espiral; una aguja diminuta da un latigazo y vuelve a quedarse muerta.'],
        'Faraday me pidió que mirara la aguja con el imán quieto dentro de la bobina. Miré un buen rato: nada.',
        'Al sacarlo, saltó de golpe y creí que había roto el aparato. La corriente solo nace mientras cambia el flujo. Quieto, no hay luz.',
        'De joven encuadernaba libros y apenas sabía álgebra. Dibujó líneas de fuerza llenando el vacío, y luego Maxwell las volvió ecuaciones.'
      ],
      night:[
        'Cuando el faro gira sobre el humo, se ven capas de hollín como páginas de un libro sucio.',
        'Faraday creía que lo que ocurre entre dos cuerpos ocupa el espacio de verdad. A veces siento este puerto exactamente así: lleno de tensiones que nadie toca.'
      ],
      ask:[
        {q:'¿Qué enseñan esas líneas de fuerza?',a:[
          'Que el espacio entre el imán y el hierro no está vacío: hay un campo real actuando ahí.',
          'Y otra lección más humilde: una buena imagen sirve para pensar lo que las fórmulas aún no ven, pero tiene que aceptar el golpe si el experimento dice que no.'
        ]},
        {q:'¿Quién diseñó los telares de cálculo del muelle?',a:[
          'Ada Lovelace escribió notas sobre una máquina de Babbage que ni siquiera llegó a construirse.',
          'Vio que los engranajes podían tratar símbolos, hasta música, pero avisó de que la máquina no origina nada por sí sola: hace lo que sepamos ordenarle. Cuando una máquina «decide» un despido, busca quién escribió la regla.'
        ]}
      ]
    });

    put(B.deshollinadora,{
      first:[
        'No me des la mano, que este tizne no sale en una semana.',
        ['','Señala un abedul ennegrecido junto a la muralla. Dos polillas descansan en la corteza; una casi no se distingue.'],
        'Llevo años contando polillas. Con el hollín, los pájaros cazan antes a las claras, y cada verano veo más oscuras.',
        'Ninguna polilla hizo fuerza por volverse negra. Unas nacen de un tono, otras de otro; el humo decide cuál llega a poner huevos.',
        'El dueño de la fábrica leyó a Darwin y dijo que así quedan «los mejores». ¿Mejores para qué? Que limpie el aire y verá quién se queda.'
      ],
      night:[
        'De noche todas las polillas parecen iguales hasta que se acercan al farol.',
        'En el callejón han puesto un reloj de fichar nuevo. Antes medíamos el día por la tarea; ahora el reloj nos corta las horas en lonchas.'
      ],
      ask:[
        {q:'¿Entonces Darwin no hablaba de progreso?',a:[
          'No. La selección natural no tiene meta ni promete mejoras eternas: solo conserva lo que encaja en el entorno de hoy.',
          'Si mañana cambia el entorno, la ventaja de ayer se vuelve una trampa. Llamar «justo» a lo que sobrevive es trampa de fábrica, no biología.'
        ]},
        {q:'¿Sabía Darwin cómo se heredaban los rasgos?',a:[
          'Ese era su punto flojo. Explicó muy bien el filtro del ambiente, pero no conocía todavía cómo pasaban las diferencias de padres a hijos.',
          'Y tampoco conviene hacerle un altar: en sus libros sobre el ser humano coló prejuicios muy de su época junto a páginas brillantes sobre cooperación.'
        ]}
      ]
    });
  }

  /* ── Distrito Prisma (psicoanálisis y posmodernidad) ── */
  const P=window.Regions&&Regions.prisma&&Regions.prisma.talk;
  if(P){
    put(P.vigilante,{
      first:[
        'Billete, por favor. Es broma: hace años que nadie enseña uno. El torniquete te abre según el perfil que tengas hoy.',
        ['','Un letrero sobre el andén parpadea: «SHIBUYA · PUDONG · MANHATTAN — RETRASO: AYER».'],
        'El Archivo corrige las calles cada madrugada, pero los sueños le llegan con retraso. Por eso aquí la gente recuerda pueblos que no ha pisado.',
        'La torre de esta plaza es la Estación Crisálida; al norte pasa consulta Freud. Al otro lado del canal están Deleuze y la Torre de Arranque.',
        'Si tu equipo llega molido, la máquina de té caliente junto al puente oeste es lo único del distrito que no pide perfil.'
      ],
      ask:[
        {q:'¿Qué sueña la gente en estos andenes?',a:[
          'Una campana bajo la nieve, una escalera sin un peldaño, una mesa con siete platos.',
          'Nadie aquí ha visto una nevada así. Freud dice que lo reprimido vuelve torcido; Deleuze, que el Archivo no borra, solo cambia los permisos.'
        ]},
        {q:'¿Por qué se mezclan tres ciudades?',a:[
          'En Tokio pensaron la culpa desde el perdón materno; en Shanghái la lluvia entró en los cuentos freudianos de los años treinta; en Nueva York se rompieron las escuelas.',
          'El metro las cose como un sueño mal cosido. Fíjate en quién paga el billete en cada una.'
        ]}
      ]
    });

    put(P.jung,{
      first:[
        'Freud preguntaría qué deseo oculto disfraza tu sueño. Yo pregunto además hacia dónde te empuja. Por diferencias así rompimos.',
        ['','Sostiene un cuaderno lleno de círculos y serpientes dibujadas con tinta azul.'],
        'Para él la libido tenía raíz sexual. Yo la pensé como energía general, capaz de volcarse en un templo, un cuadro o una crisis.',
        'Un arquetipo no es una estampa heredada de tu abuela: es una tendencia a dar cierta forma a lo que vives, y cada siglo la viste distinto.',
        'Si dos pueblos sueñan la misma serpiente, conviene comprobar primero si un barco se la contó al otro. A veces mi escuela se salta ese paso.'
      ],
      ask:[
        {q:'¿Qué pasó entre 1933 y 1934?',a:[
          'No voy a esquivarlo. Con los nazis en el poder y desde un cargo en psicoterapia, escribí contraponiendo una psicología «judía» a otra «germánica».',
          'Eso no fue un arquetipo ni un sueño: lo firmé yo. Cualquiera que lea mis libros tiene derecho a recordar quién define el «alma» de un pueblo.'
        ]},
        {q:'¿Y Sabina Spielrein?',a:[
          'Fue paciente mía en Zúrich y luego médica y colega. Lo que hubo entre nosotros nunca fue entre iguales, por mucho que entonces yo quisiera creerlo.',
          'Sus ideas sobre destrucción y devenir dejaron huella en Freud y en mí, aunque tardáramos demasiado en reconocer el tamaño de esa deuda.'
        ]}
      ]
    });

    put(P.rank,{
      first:[
        'Pasé casi veinte años al lado de Freud. Luego escribí que la primera angustia es nacer, y el tono de las cenas cambió de golpe.',
        ['','Mira el agua oscura del canal bajo el puente, sin decidirse a cruzarlo.'],
        'Antes que la ley del padre está la separación del cuerpo materno. Separarse duele y, a la vez, es la única manera de llegar a tener voluntad propia.',
        'Freud me respondió que el nacimiento no basta para explicar cada miedo. Algo de razón tenía: nadie recuerda la escena que yo pongo de cimiento.',
        'Después me importó más el presente de la consulta y la voluntad de crear. Por eso llevo una hora ensayando cómo despedirme de este puente.'
      ],
      ask:[
        {q:'¿Qué cambió en tu terapia más tarde?',a:[
          'Dejé de excavar solo el pasado como si el paciente fuera un yacimiento. Miré la relación presente y el miedo a elegir una forma propia.',
          'Separarte de quien te sostiene da vértigo; quedarte fundido te borra. En esa cuerda floja trabaja casi todo arte.'
        ]},
        {q:'¿Conociste a Ferenczi?',a:[
          'Sándor se atrevió a decirle a Freud algo todavía más incómodo: que muchas heridas no eran fantasía infantil, sino abusos reales que luego un adulto desmentía.',
          'Cuando quien te escucha niega lo que viviste, la herida se duplica. El Archivo de esta ciudad hace eso a escala industrial.'
        ]}
      ]
    });

    put(P.compositora,{
      first:[
        'Tengo una sola grabación de mi hermana cantando. Quiero montar una canción nueva con ella y llevo un mes sin atreverme a cortar la pista.',
        ['','Se quita un auricular; de dentro se escapa un murmullo leve, casi como lluvia sobre tejas.'],
        'La doctora Spielrein escribió que crear deshace algo de lo que había, también algo de ti. Por eso da pánico justo lo que más deseas hacer.',
        'Eso sí: estoy harta de que me feliciten por sufrir, como si cualquier desgracia fuera abono artístico. Un golpe no es una musa.',
        'O la guardo intacta o la corto. El Archivo me ofrece una tercera opción: borrar la pista y devolverme el sueño.'
      ],
      ask:[
        {q:'¿En qué se diferencian Spielrein y Freud?',a:[
          'Muchos repiten que ella inventó la pulsión de muerte antes que Freud. Es más fino que eso.',
          'Para Spielrein la fuerza destructiva trabaja dentro de la creación, para que surja algo nuevo. Freud, en 1920, la pensó como una tendencia separada que tira hacia lo inerte.'
        ]},
        {q:'¿Quién fue Sándor Ferenczi aquí?',a:[
          'Alguien que hablaba de la «confusión de lenguas»: el daño real y la segunda violencia de que no te crean.',
          'Freud recuerda con razón que la memoria no es una cámara perfecta. Pero entre no creer a ciegas y desmentir a quien sangra hay un abismo.'
        ]}
      ]
    });

    put(P.paraguas,{
      first:[
        'Todas las tardes un hombre me ofrece sitio bajo su paraguas y me llama por el nombre de una novia suya. Me sigue desde el puente.',
        ['','Sacude la lluvia de su propio paraguas rojo con un gesto seco.'],
        'En los relatos de Shanghái de los años treinta ya aparecían paseantes así, proyectando su pasado sobre una desconocida bajo la lluvia.',
        'Freud llama a eso transferencia: tratar a quien tienes delante como a alguien de antes. Bien visto. Pero cuando le dije que no, me preguntó si mi «no» era resistencia.',
        'Era un no. Me compré este paraguas y vuelvo seca y sola, que era exactamente lo que quería.'
      ],
      ask:[
        {q:'¿Qué problema ves en la idea de resistencia?',a:[
          'Que si una teoría convierte cada «no» en prueba de que tenía razón, ya no hay manera de contradecirla.',
          'Los críticos de Freud señalaron justo eso: una hipótesis que encaja con cualquier conducta se vuelve una trampa para quien escucha.'
        ]},
        {q:'¿Entonces Freud no sirve de nada?',a:[
          'Al contrario: sigue siendo valiosísimo para recordar que no somos transparentes para nosotros mismos y que a menudo actuamos lo que no recordamos.',
          'Lo que no le compro es que el médico tenga siempre la última palabra sobre lo que significa mi rechazo.'
        ]}
      ]
    });

    put(P.camarero,{
      first:[
        'Mi nieto tira la cuchara al suelo, yo la recojo y él la vuelve a tirar con una sonrisa seria. Llevamos así desde las seis.',
        ['','Limpia un vaso que ya estaba limpio. Mira hacia la escalera del metro con recelo.'],
        'El doctor Freud se sentó en la barra y me contó lo del niño con un carrete atado a un hilo: lo lanzaba lejos y tiraba para hacerlo volver.',
        'Pensó que así el niño pasaba de padecer la ausencia de su madre a dirigirla él. Pero le quedó otra espina: ¿por qué repetimos también lo que nos hace daño?',
        'De esa duda sacó un libro entero. Yo solo sé que sueño con una escalera sin peldaño y la subo igual cada noche.'
      ],
      ask:[
        {q:'¿Qué es «elaborar» para Freud?',a:[
          'Que encontrar el dato escondido no cura a nadie por arte de magia. Si te enseñan la grabación de lo que olvidaste, sigues repitiendo el gesto.',
          'Elaborar es el trabajo lento, pesado y acompañado de atravesar lo que vuelve sin taparlo otra vez.'
        ]},
        {q:'¿Qué te contó sobre «lo siniestro»?',a:[
          'Que en alemán la palabra de lo familiar, «heimlich», acaba tocando lo oculto y se da la vuelta en «unheimlich».',
          'Un monstruo asusta. Tu propia cocina con una silla corrida un palmo te hiela la sangre.'
        ]}
      ]
    });

    put(P.guattari,{
      first:[
        'A Gilles y a mí nos hartaba que todo deseo acabara encerrado en el teatrito de papá y mamá. ¡El deseo produce! Conecta, corta flujos, arma mundos.',
        ['','Saca un manojo de cables de colores del bolsillo y enlaza dos sin mirar el manual.'],
        'Te dirán que deseas porque te falta algo. Nosotros decimos que la falta se fabrica y se administra. Pregunta siempre quién organiza la escasez.',
        'Una línea de fuga abre grieta en un encierro y lo transforma. Salir corriendo sin suelo es solo estrellarse.',
        'En «Mil mesetas» avisamos de que hay que guardar organismo suficiente para amanecer mañana. Esa página suele ser la que menos subrayan.'
      ],
      ask:[
        {q:'¿El rizoma es siempre bueno?',a:[
          'Ni hablar. En un rizoma crecen nudos rígidos y en un árbol brotan ramas nuevas.',
          'Una plataforma con millones de conexiones y un solo propietario tiene de rizoma lo que yo de notario.'
        ]},
        {q:'¿Qué opinas del entusiasmo por acelerar la red?',a:[
          'Romperlo todo a lo bruto no libera a nadie: puede convertirse en una línea de abolición.',
          'Por eso me llevo fatal con la torre del norte. Que una corriente vaya deprisa no dice nada sobre a quién aplasta por el camino.'
        ]}
      ]
    });

    put(P.conserje,{
      first:[
        'El señor Guattari enchufa cables nuevos. Yo soy quien los desenchufa a las tres de la mañana cuando empieza a oler a plástico quemado.',
        ['','Enseña una tarjeta magnética raspada por los bordes. El lector del poste cambia de verde a ámbar y otra vez a verde.'],
        'Antes había puerta y llave: estabas dentro o fuera. Ahora hay tarjeta. El martes entras, el miércoles te bajan el nivel y el jueves te ofrecen un curso para recuperarlo.',
        'Deleuze vio venir esa sociedad de control en 1990. No hace falta encerrarte cuando pueden modularte el permiso minuto a minuto.',
        'A veces echo de menos la cerradura de hierro. Al menos no me ponía nota ni me mandaba correos.'
      ],
      ask:[
        {q:'¿Qué significa volverse «dividual»?',a:[
          'Que ya no te miran como una persona entera, sino como un montón de muestras, estadísticas y perfiles que se recombinan.',
          'El torniquete no sabe cómo te llamas: solo sabe tu porcentaje de riesgo de hoy.'
        ]},
        {q:'¿Y el cansancio que se respira aquí?',a:[
          'Mark Fisher decía que el sistema te convence de que no hay alternativa y luego te vende pastillas para tu «malestar personal».',
          'Cuando todo un edificio está agotado a la vez, quizá el fallo no esté solo en el diván.'
        ]}
      ]
    });

    put(P.repartidora,{
      first:[
        'No me entretengas, que la aplicación descuenta segundos. Si hoy llego dos minutos antes, mañana ese es el nuevo mínimo.',
        ['','Sostiene el manillar bajo la lluvia; la pantalla del móvil brilla azul contra su impermeable.'],
        'Nick Land llama a eso retroalimentación positiva: capital y máquinas amplificándose solos hasta dejar atrás cualquier freno humano.',
        'Según su torre, las personas somos latencia que estorba. Yo estorbo con doce sopas calientes a la espalda.',
        'Ayer se cayó el servidor media hora y todo el turno cenó sentado. Eso nunca aparece en sus gráficos de velocidad.'
      ],
      ask:[
        {q:'¿Entonces solo queda frenar o acelerar?',a:[
          'Es una trampa plantearlo así. Sadie Plant recordó que detrás de cada red hay manos, telares y trabajos invisibles, no un espíritu autónomo.',
          'Otros, como Yuk Hui, hablan de cosmotécnica: no existe una única autopista técnica obligatoria para todo el planeta.'
        ]},
        {q:'¿Qué se le responde a Nick Land?',a:[
          'Que correr más dentro del mismo carril no cambia de dirección, y que un circuito que se acelera también puede averiarse, regularse o desconectarse.',
          'Y que años después pasó a atacar la democracia. Cuando alguien dice que los fines humanos sobran, pregunta qué humanos le sobran primero.'
        ]}
      ]
    });
  }

  /* ── Escenas de gimnasio ampliadas (Bronce y Prisma) ── */
  const G=window.Story&&Story.gyms;
  if(G&&G.length>=12){
    put(G[5],{before:[
      ['Señor de la casa','Mande encender la lámpara; yo no sé dónde está el aceite. ¿Para qué iba a saberlo, si mando?'],
      ['Hegel','Fíjate en su contradicción: exige reconocimiento de alguien a quien no reconoce como igual. Obtiene obediencia y sigue vacío.'],
      ['Criada','Yo temí por mi vida y aprendí el oficio. Conozco cada bisagra y cada viga, pero eso solo todavía no me abre la calle.'],
      ['Hegel','Por eso no basta con cambiar de silla ni con refugiarse en una libertad interior. Lo que se supera se conserva dentro de lo nuevo; hay que construir el derecho donde ambos puedan verse.'],
      ['Hegel','Y cuidado con mi lechuza: entiende el día cuando cae la tarde. Aquí todavía estás a tiempo de decidir qué casa levantamos mañana.']
    ]});
    put(G[9],{before:[
      ['Freud','Elvira cuenta siete platos cada mañana y jura que no falta nadie. Fíjese en el error de la cuenta: ahí dice la verdad sin saberlo.'],
      ['Elvira','He dormido bien, doctor, solo me molesta esa campana. Será del vecino, ¿verdad que será del vecino?'],
      ['Freud','El Archivo le quitó la muerte y la dejó encerrada en la repetición. Lo que no se recuerda y se elabora, se actúa una y otra vez.'],
      ['Sabina Spielrein','Y tampoco basta con ponerle la verdad delante de golpe, Sigmund. Si no hay alguien que sostenga la caída, el hallazgo solo hiere.'],
      ['Freud','Admito el riesgo: a mí también me gusta tener razón. Decide tú cómo hablarle hoy.']
    ]});
  }
})();
