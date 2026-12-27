/* Valdálamo: indicios, vecinos y taller. Diálogos ficticios; las fuentes están en docs/. */
window.Pueblo = {
  // Cada indicio se anota en el diario y se puede cruzar con otro en la rueda de Llull.
  clues: {
    platos: ["Siete platos", "Elvira pone siete platos cada mañana. En su casa son seis."],
    pala: ["Barro en la pala", "Nuño despejó una tumba. Hoy no hay tumba, pero la pala sigue manchada."],
    bando: ["El bando", "El consejo afirma que el invierno fue suave. La tinta lleva fecha de mañana."],
    peldano: ["Un peldaño nuevo", "La escalera de la torre es vieja. Un solo escalón huele a madera recién cortada."],
    campana: ["La última campanada", "Teresa oyó tres toques limpios y uno torcido. Después, nada."],
    lena: ["Leñeras vacías", "Ibn Jaldún ha contado la leña. El pueblo quemó la de dos inviernos."],
    ruda: ["Ruda helada", "Las hojas de la herbolaria están negras. Eso solo lo hace una helada."],
    firma: ["Una firma imposible", "Un tratado de alquimia lleva la firma de Llull y una fecha posterior a su muerte."]
  },

  // Conclusiones de la rueda. Cada pareja se puede cruzar en cualquier orden.
  crossings: [
    { id: "invierno", pairs: ["lena+pala", "lena+ruda", "pala+ruda", "bando+lena", "bando+ruda", "bando+pala"], title: "Sí hubo nevada",
      lines: ["Dos cosas que nadie pudo ponerse de acuerdo en fingir. Hubo una gran nevada, y el acta la niega.", "Ahora la pregunta es otra. ¿Qué pasó esa noche para que os molestara hasta la nieve?"] },
    { id: "ausente", pairs: ["campana+platos"], title: "Alguien subió a la torre",
      lines: ["Falta una persona en la mesa y el último toque salió torcido.", "Yo no diría más. Hay una madre a veinte pasos, y esto no es un juego de letras."] },
    { id: "escalon", pairs: ["bando+peldano", "campana+peldano"], title: "El escalón se cambió a propósito",
      lines: ["Se arregla un escalón cuando se sabe cuál ha fallado.", "Quien mandó cambiarlo conocía el sitio exacto. Pregúntate por qué no lo dijo en el bando."] },
    { id: "nombre", pairs: ["bando+firma", "firma+pala", "firma+peldano"], title: "Una firma no prueba nada",
      lines: ["¡Ese libro! Le ponen mi nombre porque el suyo no vendería.", "Pues aplica lo mismo al consejo. Un sello dice quién manda, no quién dice la verdad."] }
  ],

  people: {
    elvira: { name: "Elvira", clue: "platos", first: [
      "Pasa, pasa. Bueno, no pases, que tengo la mesa a medias.",
      "Pongo siete platos y somos seis. Todas las mañanas igual, y todas las mañanas quito uno.",
      "Lo raro es que nunca me equivoco de sitio. Siempre es el mismo, el que da a la ventana de la torre."
    ], again: ["Hoy he contado con los dedos. Siete. Se ve que también se equivocan los dedos."],
      won: [["Han soltado a Nuño y dice el nombre de Inés por la calle. ¿Tú sabes de quién habla?"], ["Me han llamado de testigo. Les he dicho que no sé nada, y me he puesto a llorar. Qué tontería."]] },
    "nuño": { name: "Nuño", clue: "pala", first: [
      "¿Vienes al juicio? Pues mírame bien, que el condenado soy yo.",
      "Anoche quité la nieve de una tumba. Esta mañana no había nieve ni tumba. Mi pala, en cambio, seguía llena de barro.",
      "Dije en voz alta que Inés había muerto y el consejo me mandó con Tomás. Está ahí dentro, en el Aula del Cuervo.",
      "Pregunta por el pueblo antes de entrar, si quieres. Yo de aquí no me muevo, que me vigilan."
    ], again: ["El Aula está justo detrás de mí. Tomás es un hombre justo, pero también es un hombre que quiere cenar en paz."],
      won: [["Libre. Y nadie me saluda. Cavaba tumbas y me hablaban más."], ["Me dejan salir a la puerta hasta el toque de queda. El tercer testigo se ha acordado de la nieve. ¡Ya somos dos!"]] },
    ibn: { name: "Ibn Jaldún", clue: "lena", first: [
      "No me cuentes todavía quién lo dijo. Primero dime si pudo ocurrir.",
      "El bando habla de un invierno suave. He pasado por las leñeras y están vacías. Han quemado la madera de dos años.",
      "Un cronista puede mentir por miedo o por halagar a quien le paga. Una leñera no tiene a quien halagar.",
      "Cuando un pueblo se une, puede levantar una ciudad. También puede callar a la vez, y entonces cuesta más oírlo."
    ], again: ["He visto caer varias dinastías. Casi todas tenían unos archivos preciosos."],
      won: [["Una orden lo ha liberado. Mira ahora si alguien se sienta a su lado. Ahí sabrás si el pueblo sigue unido o solo obedece."], ["Un testigo más, y ya no es la palabra de un sepulturero. Despacio, pero así se escribe una historia que aguante."]] },
    teresa: { name: "Teresa", clue: "campana", first: [
      "¡Chist! Que me escapo. Mi hermano Rodrigo viene ahora con el pan.",
      "Vamos a tierra de moros a que nos corten la cabeza y así ganamos el cielo enseguida. Nos falta saber por dónde se va.",
      "Mientras tanto hacemos ermitas con piedras. Se caen todas. Rodrigo dice que es culpa mía.",
      "La noche de la nieve oí la campana. Tres toques bien dados y uno torcido. Luego ya nadie tocó.",
      "Se lo conté a mi tío y me dijo que lo había soñado. Yo sueño mucho, pero eso no lo soñé."
    ], again: ["Para siempre, siempre, siempre. Lo decimos muchas veces porque da un poco de miedo y gusta."],
      won: [["¿Has ganado? ¡Yo también quiero un cuervo! Aunque me van a encontrar antes de llegar al puente."], ["Me van a dejar contar lo de la campana. A mí, delante de todos. Rodrigo no se lo cree."]] },
    herbalist: { name: "Herbolaria", clue: "ruda", first: [
      "Cuidado con esa mata, que es ruda y luego te pica la mano tres días.",
      "Mírala. Negra de arriba abajo. Eso es de helada, y según el consejo este año no ha helado.",
      "He preparado un remedio para los que duermen mal. Este mes me lo ha pedido el pueblo entero."
    ], again: ["Si tu equipo está cansado, llévalo al pozo de la plaza. El agua es buena, digan lo que digan del pozo."],
      won: [["Anoche vendí la mitad de remedio. Los demás prefieren estar despiertos y enfadados."], ["El escribano ha venido a por hierbas para la mano. Dice que ahora le toca escribir despacio."]] }
  },

  llull: { name: "Ramon Llull",
    first: [
      "Acércate, que esto gira. Pones aquí una cosa, aquí otra, y la rueda te obliga a mirarlas juntas.",
      "La hice para discutir con quien no comparte mis libros. Reconozco que esperaba ganar siempre.",
      "Trae lo que averigües por el pueblo. Si dos indicios encajan, te daré una poción. No es mía, conste, que de alquimia me cuelgan demasiado."
    ],
    need: "Necesito al menos dos indicios. Habla con los vecinos y examina lo que brille un poco.",
    miss: ["Las dos cosas son ciertas y no se tocan. Pasa mucho.", "Mmm, no. Puedo forzarlo, pero entonces hablaría la rueda y no el pueblo.", "Por ahí no. Prueba con cosas que pasaran la misma noche."],
    all: "Ya no me queda nada que girar. Lo demás tendrá que decirlo alguien en voz alta, ahí arriba, en el Aula."
  },

  things: {
    proclamation: { name: "Bando del consejo", clue: "bando", first: [
      "«El invierno ha sido suave. No ha nevado. No falta nadie. Quien recuerde otra cosa, consúltelo con la almohada.»",
      "La tinta está fresca y la fecha es la de mañana."
    ], again: ["«No falta nadie.» Alguien ha repasado esa frase con más tinta."] },
    tower: { name: "Torre de la campana", clue: "peldano", first: [
      "La puerta está cerrada, pero se ve la escalera por la rendija.",
      "Los escalones están gastados por siglos de pies. Todos menos uno, que huele a madera recién cortada.",
      "Arriba, la cuerda de la campana está atada tan alto que nadie puede alcanzarla."
    ], again: ["El viento mueve la campana sin llegar a tocarla."] },
    judge: { name: "Casa del escribano", first: [
      "Se oye una pluma detrás de la puerta. Llamas y se para.",
      "«Las copias se entregan por la mañana», dice una voz. «Siempre por la mañana. Váyase, por favor.»"
    ], again: ["La pluma se detiene cada vez que te acercas."] },
    house: { name: "Casa de Elvira", first: [
      "Por la ventana se ve la mesa puesta. En la séptima silla hay un pañuelo rojo doblado.",
      "El fuego está encendido solo para esa silla, o eso parece desde aquí."
    ], again: ["El pañuelo rojo sigue en la silla. Nadie lo ha movido."] }
  },

  // Objetos del taller, colocados en porcentaje sobre la ilustración.
  workshop: [
    { x: 9, y: 35, name: "Horno", text: ["Es un atanor. Se cargaba de carbón y mantenía un calor flojo durante días, sin vigilarlo a cada rato.", "La ceniza llega hasta la boca. Aquí también se quemó mucho más de lo normal."] },
    { x: 28.5, y: 17, name: "Estandarte", text: ["Un cuervo. «Caput corvi», cabeza de cuervo, era uno de los nombres de la fase negra de la obra.", "La materia se pudre, pierde la forma y todavía no se sabe qué va a salir. El pueblo eligió ese nombre, o se lo pusieron."] },
    { x: 86, y: 28, name: "Alambique", text: ["El vapor sube, se enfría en el pico y cae gota a gota al otro frasco. Con esto se separa lo que parecía una sola cosa.", "Alguien ha destilado agua del pozo una y otra vez. En el fondo queda un poco de ceniza."] },
    { x: 95.5, y: 31, name: "Tratado", clue: "firma", text: ["«Testamentum», de Ramon Llull. En la última página, una fecha: 1332.", "Llull murió hacia 1316 y en sus libros criticó a los alquimistas. Otros firmaron por él después, y la fama hizo el resto."] },
    { x: 74, y: 27, name: "Esfera armilar", text: ["Los aros representan el cielo con la Tierra en medio. Uno se ha soltado y gira por su cuenta.", "En el pie han grabado: «Caput Fungi, camino cortado»."] },
    { x: 50, y: 66, name: "Círculo del suelo", text: ["Una vasija entre el Sol y la Luna. En muchos dibujos alquímicos se casan dentro del frasco.", "Hay marcas de rodillas en el borde. Alguien se ha sentado aquí a esperar."] }
  ],

  chest: "Dentro hay dos pociones, cinco redomas y una nota: «Para quien vuelva tarde. I.»",
  aula: {
    ready: { invierno: "Traes la nevada probada por dos caminos. Con eso basta para dudar del acta.", escalon: "El escalón nuevo pesa más que cien sermones. Alguien del consejo tendrá que explicarlo.", ausente: "Has preguntado por la campana y no has ido corriendo a contárselo a la madre. Lo tendré en cuenta.", nombre: "Distingues un sello de una razón. No abunda." },
    lines: ["Tu equipo se movió como un solo cuerpo. A eso yo lo llamo asabiyya, y es lo que sostiene a un pueblo cuando aprieta.", "Me quedaré para ver si el consejo cumple. Suelen cumplir la primera semana."],
    tortuga: "Esa tortuga lleva encima una ciudad caída. Yo he escrito sobre cientos de ellas. Ninguna caminaba.",
    empty: "Llegas sin haber cruzado un solo indicio. Puedes hablar igualmente, pero yo no lo haría.",
    again: ["Has ganado el Sello del Cuervo. Guárdalo bien, y desconfía un poco de él, como de todos los sellos."],
    lost: "Ibn Jaldún baja la mano. «Descansa y vuelve. La causa sigue abierta.»"
  },
  seals: [
    { name: "Sello del Cuervo", mark: 0, text: ["El primero de los seis de Valdálamo.", "Ramon Llull ya te deja entrar en su sala, junto al agua. Y bajo la capilla del oeste hay una escalera que baja a Caput Fungi."] },
    { name: "Sello de la Rueda", mark: 1, text: ["Con dos sellos, tu inicial evolucionado puede megaevolucionar una vez por combate.", "Al fondo de Caput Fungi hay alguien que no quiere decir su nombre. Los gimnasios de Teresa y Spinoza llegarán en la siguiente entrega."] }
  ],
  rueda: { again: ["La rueda es tuya cuando quieras discutir. Yo la empujo, que ya no gira sola."], lost: "Llull para la rueda con la mano. «Otra vuelta. Yo naufragué y volví a embarcar.»" },

  fungi: {
    enter: ["Una escalera baja bajo la capilla. Huele a lluvia vieja y a pan.", "Por el suelo corre un hilo blanco que se enciende y se apaga. La luz siempre va en la misma dirección."],
    monja: { name: "Teresa", first: [
      "Me conociste esta tarde de niña. Aquí abajo ya he cumplido veinticuatro. El tiempo en la red no va en fila.",
      "Estuve cuatro días como muerta. Me pusieron cera en los ojos y en mi convento tenían abierta la sepultura.",
      "Cuando volví no podía ni mover la cabeza. Me llevaban en una sábana, uno de cada punta, porque no aguantaba que me tocaran.",
      "Todos quieren que os cuente que vi algo hermoso. Yo os digo que tenía la lengua hecha pedazos de mordérmela.",
      "Me duele la espalda y sigo buscando a Dios. No lo encuentro en lo que sé de Él. Lo encuentro donde se me acaba lo que sé."
    ], again: ["Si vas al fondo, no le preguntes quién es. Pregúntale quién no es y verás cómo habla."] },
    dionisio: { name: "Pseudo-Dionisio",
      first: ["No soy Dionisio de Atenas, el que escuchó a Pablo. Firmé con su nombre y me creyeron durante casi mil años.", "No soy santo por eso, ni tampoco un simple mentiroso. Prueba otra vez.", "De lo más alto no se puede decir qué es. Se quita una palabra, y otra, y otra. Se quita también «luz». Entonces empieza la tiniebla."],
      ask: "¿Aceptas un duelo en el que solo te dirá lo que no va a hacer?", options: ["Acepto y ataco pronto", "Acepto con cautela", "Ahora no"],
      won: ["No he ganado. Fíjate qué frase tan limpia.", "Tomás me citó más de mil veces y Teresa hizo de mi silencio un cuerpo. Tú has escuchado lo que no decía."],
      lost: ["No has aprendido nada. Es un buen principio."] },
    notes: {
      n1: ["Inscripción", "Lo que asoma son las setas. El hongo es esto: hilos y más hilos bajo tierra, sin centro y sin cabeza. A alguien le hizo gracia llamarlo «Caput»."],
      n2: ["Inscripción", "Los pulsos van hacia quien no quiere nombre. Quien se pierda, que siga la luz. Quien quiera salir, que le dé la espalda."],
      n3: ["Página suelta", "«Teología mística». El autor propone subir quitando, como el escultor que aparta la piedra que tapa la figura."]
    },
    seta: "La seta suelta un polvo tibio. Tu equipo se recupera del todo.",
    chest: "Tres pociones y cinco redomas envueltas en un trozo de hábito."
  }
};

/* Gimnasio de Ibn Jaldún: tres discípulos defienden una crónica cada uno. Los tres casos salen de la introducción de
   la «Muqaddima», donde Ibn Jaldún los discute (véase docs/04-ibn-jaldun.md, sección 5). */
Pueblo.intro=[
  ['','Caput Corvi, región de Valdálamo. Has llegado con una carta sin remite y un bicho que se ha empeñado en seguirte.'],
  ['','La carta dice: «Aquí han condenado a un hombre por recordar una muerte. Ve al Aula del Cuervo y averigua si se puede creer a alguien».'],
  ['','En la plaza hay gente con una marca dorada. Conviene hablar con ellos antes de entrar en el Aula.']];
Pueblo.discipulos=[
  {id:'d1',name:'Discípulo Yahya',x:9,y:9,dye:[72,96,200],foe:[[7,6]],
   first:['Alto. Antes de ver al maestro pasas por nosotros. Él lo llama examen; yo, martes.','Mi crónica dice que un ejército antiguo salió al desierto con más de seiscientos mil hombres en edad de luchar.'],
   ask:'¿Qué le preguntas a esa crónica?',options:['¿Quién la firma?','¿Cómo comían y cómo recibían órdenes?','¿Está bien escrita?'],good:1,
   right:['Eso. Una columna así es tan larga que una punta no sabe qué hace la otra. Los números grandes gustan, y nadie los cuenta.'],
   wrong:['Un autor respetado también copia cifras. El maestro pregunta por la comida, el terreno y las órdenes. Ahí se cae la cuenta.'],
   again:['Desde que me lo explicaron, no puedo leer una batalla sin pensar en el pan.']},
  {id:'d2',name:'Discípula Zaynab',x:13,y:7,base:'herbalist',dye:[200,80,120],foe:[[3,6]],
   first:['Yo traigo una mejor. Alejandro bajó al fondo del mar en una caja de cristal para dibujar a los monstruos que estorbaban su ciudad.','Luego hizo estatuas de los monstruos, los de verdad las vieron y huyeron.'],
   ask:'¿Por dónde se rompe la historia?',options:['Un rey no haría eso, y dentro faltaría el aire','Los monstruos no se asustan','No se rompe, es muy bonita'],good:0,
   right:['Las dos cosas. El maestro señala que un rey no se juega así el reino. Y que el aire encerrado se calienta y no deja respirar.'],
   wrong:['Prueba con lo que sabes seguro: el aire de una caja cerrada se gasta. Con eso basta, y no hace falta saber nada de monstruos.'],
   again:['Es falsa y me sigue gustando. El maestro dice que no hay contradicción, mientras no la meta en un libro de historia.']},
  {id:'d3',name:'Discípulo Idris',x:9,y:6,dye:[216,136,48],foe:[[14,7]],
   first:['Última. En el desierto hay una ciudad construida entera de cobre. Quien trepa la muralla, da una palmada, salta dentro y no vuelve.','La cuentan los narradores de plaza. A mí me la contó mi abuelo, que no mentía.'],
   ask:'¿Qué haces con el testimonio del abuelo?',options:['Creerlo, porque era honrado','Llamarlo mentiroso','Separar su honradez de si la ciudad es posible'],good:2,
   right:['Gracias. Mi abuelo repetía lo que oyó. Tanto metal no sale de ninguna parte, y las caravanas cruzan ese desierto cada año.'],
   wrong:['Cuidado. Una persona honrada puede transmitir algo imposible. Primero se mira si pudo pasar; después, si el testigo es de fiar.'],
   again:['Con Nuño es al revés: lo que cuenta sí pudo pasar. Entonces ya toca mirar a los testigos.']}];
Pueblo.aula.wait='Primero, mis tres discípulos. Cada uno guarda una crónica con un agujero. Si no lo encuentras ahí, tampoco lo encontrarás en el juicio de Nuño.';
Pueblo.aula.cycle=['Una cosa sobre cómo lucho. Mis compañeros pasan por tres generaciones: la que conquista, la que construye y la que olvida.','Si golpeas fuerte a la primera, te cansas. Fíjate en la tercera. A los reinos también les pasa.'];
