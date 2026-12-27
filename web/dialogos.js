/* Guion de la región alquímica: pueblo, micelio, rutas y los dos primeros gimnasios. Se carga encima de pueblo.js, story.js y rutas.js.
   Diálogos ficticios que parafrasean ideas; ninguna línea es una cita literal. Estudios en docs/01 y docs/04.
   Una línea es un texto (habla el dueño de la conversación) o [nombre, texto]; con nombre vacío, narra el juego.
   `ask` son preguntas opcionales; `night`, lo que dice de noche; `won`, tras el primer sello. */
(() => {
  'use strict';
  const P=Pueblo.people,put=(o,x)=>Object.assign(o,x);

  put(P.elvira,{first:[
    'Pasa, pasa. Bueno, espera, que tengo la mesa a medias.',
    'Siete platos. ¿Y cuántos somos en esta casa? Seis. Pues cada mañana saco siete.',
    ['','Retira uno. Lo mira. Lo vuelve a poner donde estaba.'],
    'Y me sobra siempre el mismo, el que da a la ventana de la torre.'],
    again:['Hoy he contado con los dedos. Siete. Se ve que también se equivocan los dedos.'],
    night:['Baja la voz. A estas horas la campana suena como si alguien respirara dentro.','He dejado una vela en la ventana, por si acaso. No me preguntes por si acaso qué.'],
    ask:[
      {q:'¿Quién se sentaba ahí?',a:['Nadie.',['','Lo ha dicho muy deprisa.'],'¿Tú oyes que arrastren una silla? Será el gato.',['','En esta casa no hay gato.']]},
      {q:'¿De quién es el pañuelo rojo?',a:['Apareció en la cesta de la ropa. Lo doblo cada noche y lo dejo en la silla.','Por la mañana está doblado de otra manera. Mejor que como lo hago yo.']},
      {q:'¿Has ido a la herbolaria?',a:['Me dio algo para dormir. Y duermo, duermo muchísimo.','Lo malo es que me levanto cansada y con harina en las manos.']}],
    won:[['Han soltado a Nuño y va diciendo «Inés» por la calle.','Cada vez que lo oigo se me cae algo. Llevo tres tazas.'],['Me han llamado de testigo. He dicho que no sabía nada y me he echado a llorar.','El juez ha mandado que lo apunten. Lo de llorar, digo.']]});

  put(P['nuño'],{first:[
    '¿Vienes al juicio? Pues mírame bien, que el condenado soy yo.',
    'Soy el sepulturero. Anoche aparté la nieve de una tumba. Esta mañana no había nieve. Tampoco había tumba.',
    ['','Te enseña la pala. El barro de la hoja todavía está húmedo.'],
    'Dije en voz alta que Inés está muerta y me mandaron con Tomás. Entra cuando quieras, está aquí detrás.',
    'Aunque yo preguntaría antes por el pueblo. A ti igual te contestan.'],
    again:['El Aula está justo detrás de mí. Tomás es un hombre justo. También es un hombre que quiere cenar en paz.'],
    night:['Cavar de noche no me asusta. Me asusta que el hoyo esté lleno por la mañana y no haberlo llenado yo.','Anda, vete a dormir. O entra en el Aula, que ahí dentro no se acuesta nadie.'],
    ask:[
      {q:'¿Quién era Inés?',a:['La hija de Elvira. Llevaba un pañuelo rojo que se veía desde la otra orilla.','Te lo digo a ti, que eres de fuera. Se lo digo a su madre y me pregunta si quiero un vaso de agua.']},
      {q:'¿No lo habrás soñado?',a:['Eso me preguntó el consejo. Les pedí que me explicaran el barro.','Contestaron que un sepulturero siempre tiene barro. Reconozco que ahí estuvieron finos.']},
      {q:'¿Por qué no te callas y ya está?',a:['Porque la enterré yo. Le puse la mano en la caja y le dije que alguien se acordaría.','Fue lo típico que se dice. Pero lo dije.']}],
    won:[['Libre. Y nadie me saluda. Cuando cavaba tumbas me hablaban más.'],['Me dejan salir a la puerta hasta el toque de queda. El tercer testigo se ha acordado de la nieve.','¡Ya somos dos!']]});

  put(P.ibn,{first:[
    'Espera. No me digas quién lo cuenta. Dime primero si pudo pasar.',
    'El bando habla de un invierno suave. Muy bien. Yo vengo de mirar las leñeras.',
    ['Nuño','Vacías.'],
    'Vacías. Aquí han quemado la leña de dos inviernos en uno. ¿Con qué frío se hace eso?',
    'Un cronista puede mentir por miedo, o por agradar al que le paga. A una leñera no le paga nadie.'],
    again:['He visto caer varias dinastías. Casi todas tenían unos archivos preciosos.'],
    night:['En el desierto se viaja de noche. En los pueblos, de noche, se corrigen papeles.','Mira la casa del escribano. Hay luz. Nadie copia con tantas ganas algo que ya es verdad.'],
    ask:[
      {q:'¿Qué es la asabiyya?',a:['Lo que hace que tu primo salga a pelear por ti sin preguntarte si tenías razón.','Con ese vínculo un grupo pequeño puede tomar una ciudad. Con el tiempo se acomoda, el vínculo se afloja y llega otro grupo.','También sirve para callarse todos a la vez. Este pueblo está unidísimo.']},
      {q:'¿Por qué desconfías de los libros?',a:['Los leo todos. Un historiador muy respetado habla de un ejército de seiscientos mil hombres en el desierto.','Yo pregunté cuánto pan era eso. No volví a ver a aquel ejército.']},
      {q:'¿Sirve la alquimia para hacer oro?',a:['He conocido a varios que lo prometían. Todos necesitaban primero un poco del mío.','El oro que mantiene una ciudad es el trabajo de su gente. Sale más despacio y no cabe en un frasco.']}],
    won:[['Una orden lo ha liberado. Fíjate ahora en si alguien se sienta a su lado en la taberna.','Ahí se ve si un pueblo ha cambiado de idea o solo ha obedecido.'],['Ya hay otro testigo, y no depende todo de un sepulturero.','Despacio. Las historias que aguantan se escriben así, con gente que se queja del frío mientras espera.']]});

  put(P.teresa,{first:[
    '¡Chist! Que me escapo. Mi hermano Rodrigo viene ahora con el pan.',
    'Nos vamos a tierra de moros a que nos corten la cabeza. Así ganas el cielo el mismo día.',
    ['Rodrigo','Teresa, que no queda pan. ¿Vale con queso?'],
    'Vale con queso. Oye: la noche de la nieve oí la campana. Tres toques bien dados y uno torcido.',
    'Se lo dije a mi tío y me contestó que lo había soñado. Yo sueño mucho, pero sé cuándo estoy despierta.'],
    again:['Hacemos ermitas con piedras. Se caen todas. Rodrigo dice que es culpa mía, y tiene razón, pero no se lo digas.'],
    night:['No me delates. De noche se camina mejor, porque no ves lo que te falta.','¿Tú también oyes algo debajo de la capilla? Como un pan gordo respirando.'],
    ask:[
      {q:'¿Y no te da miedo?',a:['Un poco. Entonces decimos «para siempre, siempre, siempre», muchas veces seguidas.','Al final da más miedo, pero gusta. ¿Lo has probado?']},
      {q:'¿Qué se veía en la torre?',a:['Un pañuelo rojo, arriba del todo. Se movía con la cuerda.','Luego la cuerda se siguió moviendo sola. Eso no se lo he contado a mi tío.']}],
    won:[['¿Has ganado? ¡Yo también quiero un cuervo! Aunque nos van a encontrar antes de llegar al puente.'],['Me dejan contar lo de la campana. A mí, delante de todos. Rodrigo no se lo cree.']]});

  put(P.herbalist,{first:[
    'Cuidado con esa mata, que es ruda y luego te pica la mano tres días.',
    ['','La planta está negra de arriba abajo.'],
    'Eso lo hace una helada. Y según el consejo, este año no ha helado. Pues que venga el consejo a decírselo a la ruda.',
    'Este mes me ha pedido remedio para dormir el pueblo entero. El escribano, dos veces.'],
    again:['Si tu equipo está cansado, llévalo al pozo de la plaza. El agua es buena, digan lo que digan del pozo.'],
    night:['Hay setas que solo se ven de noche. Esta tarde aquí no había ninguna.','Han salido en fila. De la capilla a la torre. No las pises, por favor.'],
    ask:[
      {q:'¿Remedio o veneno?',a:['Mira, esta hoja en infusión te calma. Tres hojas, y tu familia me pide explicaciones.','En el bosque hay un médico que se ha hecho famoso diciendo eso mismo, pero a gritos.']},
      {q:'¿Qué dicen del pozo?',a:['Que el agua devuelve otra cara. Yo me miro y salgo yo, un poco más cansada.','Elvira se asoma y saluda. Esa es la parte que no me gusta.']}],
    won:[['Anoche vendí la mitad de remedio. Los demás prefieren estar despiertos y enfadados.'],['El escribano ha venido a por hierbas para la mano. Dice que ahora le toca escribir despacio.']]});

  put(Pueblo.llull,{first:[
    'Acércate, que esto gira. Pones aquí una cosa, aquí otra, y la rueda te obliga a mirarlas juntas.',
    'La inventé para discutir con quien no comparte mis libros. Musulmanes, judíos, cristianos: las mismas letras para todos.',
    'Reconozco que esperaba ganar siempre.',
    'Trae lo que averigües por el pueblo. Si dos indicios encajan, hay una poción para ti.']});
  put(Pueblo.things.proclamation,{first:['«El invierno ha sido suave. No ha nevado. No falta nadie. Quien recuerde otra cosa, consúltelo con la almohada.»','La tinta está fresca. La fecha es la de mañana.','Debajo hay otro bando igual, y debajo otro. El papel tiene ya un dedo de grueso.']});
  put(Pueblo.things.judge,{first:['Se oye una pluma detrás de la puerta. Llamas y se para.',['Voz del escribano','Las copias se entregan por la mañana. Siempre por la mañana. Váyase, por favor.'],['','Cuando te das la vuelta, la pluma sigue. Va al mismo ritmo que tus pasos.']]});
  put(Pueblo.things.house,{first:['Por la ventana se ve la mesa puesta. En la séptima silla hay un pañuelo rojo doblado.','El fuego calienta sobre todo esa silla. Alguien la ha acercado.']});

  // Quinta conclusión de la rueda: se llega a ella desde el micelio.
  put(Pueblo.clues,{red:['Lo que guarda el micelio','Tres hilos repiten la noche de la nevada: un aviso, una campana y una madera que cede.'],clavo:['El peldaño enterrado','Simón, el carpintero, cambió un escalón de noche y enterró el viejo en Caput Fungi.']});
  Pueblo.crossings.push({id:'aviso',pairs:['clavo+red','campana+red','peldano+red','clavo+peldano','bando+clavo'],title:'El consejo lo sabía',lines:['Alguien avisó del escalón, alguien contestó que después de la fiesta, y una muchacha subió antes.','Hasta aquí llega la rueda. Lo que se hace con eso lo tiene que decidir una persona, y despacio.']});
  Pueblo.aula.ready.aviso='El consejo sabía lo del escalón. Entonces este juicio no trata solo de Nuño, y me temo que varios jueces deberían cambiar de silla.';

  /* ── Los dos primeros gimnasios ── */
  put(Story.gyms[0],{before:[
    ['Tomás de Aquino','Nuño dice que Inés murió. El consejo dice que miente. Empecemos por el consejo, y con su mejor argumento, no con el más tonto.'],
    ['Pregonero','Es fácil. Si murió, alguien tuvo la culpa. Y si alguien tuvo la culpa, a ver quién siembra mañana al lado de quién.'],
    ['Tomás de Aquino','Es una razón seria. La paz es un bien. Pero si para tenerla hace falta que una madre cuente mal los platos, algo le hemos hecho a la paz.'],
    ['Ibn Jaldún','Tomás preside y yo examino. Fui juez en El Cairo. Me quitaron el puesto varias veces.'],
    ['Ibn Jaldún','Tú pides y mis compañeros aprietan. Si lo que pides aguanta un combate, quizá aguante también una semana de cotilleos.']]});
  put(Story.gyms[1],{before:[
    ['Ramon Llull','Tres comunidades y un solo pozo. Les hice una rueda de letras para que discutan sin tener que rendirse antes de empezar.'],
    ['Vecina del pozo','Y funciona, no digo que no. «Bondad», «grandeza», todo eso me sale. Busco cómo decir lo que hacemos al lavar a nuestros muertos y no hay letra.'],
    ['Ramon Llull','Podríamos ponerla debajo de «bondad».'],
    ['Vecina del pozo','Podríais preguntármelo a mí, que soy la que los lava.'],
    ['Ramon Llull','Tiene razón. Quise un lenguaje de todos y el alfabeto lo elegí yo. Confieso que esperaba que la rueda acabara siempre en mi puerta.']]});

  /* ── Caput Fungi ── */
  const F=Pueblo.fungi;
  put(F,{enter:['Una escalera baja bajo la capilla. Huele a lluvia vieja y a pan.','Por el suelo corre un hilo blanco que se enciende y se apaga. La luz va siempre hacia el mismo sitio.','Y se oye algo. Lento, muy abajo. Cuentas los golpes sin querer, y tu corazón se pone a contar también.'],
    simon:{name:'Simón, carpintero',clue:'clavo',first:[
      '¿Lo oyes? Dime que lo oyes. Si dices que no, me da igual, porque estoy perfectamente.',
      'Mira qué manos. Quietas. Un hombre nervioso no tendría estas manos.',
      ['','Lleva un clavo entre los dedos. No para de darle vueltas.'],
      'Me encargaron un escalón. Uno solo, de noche y sin preguntas. Me quedó precioso, eso que conste.',
      'El viejo lo enterré aquí abajo, bien hondo. Y desde entonces, pum. Pum. Debajo de la tierra.'],
      again:['Ayer aguanté la respiración para que parase. Fue peor: así lo oigo mejor.'],
      ask:[
        {q:'¿Quién te hizo el encargo?',a:['Una nota con el sello del consejo. Letra muy derecha, de escribano. Al final le temblaba.','La quemé, claro. Me la sé de memoria, así que no sirvió de mucho.']},
        {q:'¿Y si es solo el hongo?',a:['Eso dice la abadesa, que es la red, que mueve agua.','Puede ser. Pero yo llevo treinta años dando golpes en madera, y sé cómo suena cuando hay algo al otro lado.']},
        {q:'¿Por qué no lo cuentas arriba?',a:['¿Contar qué? Yo cambié una tabla.',['','Pum.'],'...Si te preguntan, diles que era roble bueno. Que el nuevo aguanta. Eso díselo a la madre.']}]},
    hildegarda:{name:'Hildegarda de Bingen',first:[
      'No pises ese hilo. Es el invierno de hace tres años, y está blando todavía.',
      'Fui abadesa, y curaba. Yo llamaba «viriditas», verdor, a la fuerza que hace que las cosas broten. Aquí abajo también hay, aunque sea blanca.',
      'Arriba reescriben las actas cada noche. Al hongo nadie le ha dado la orden, así que él sigue guardándolo todo.',
      'Busca tres nudos que laten. Pon la mano encima. Y si llega un momento en que quieras quitarla, déjala un poco más.'],
      again:['Tres nudos. Uno guarda pasos, otro una campana y el último un silencio.'],
      done:['Ya los has oído. Tienes mala cara. Me alegro: a mí me preocupa la gente que sale de aquí con buen color.','Ramon Llull tiene que saberlo. Llévaselo a la rueda antes de que se te empiece a olvidar.'],
      ask:[
        {q:'¿Tú también defendiste una tumba?',a:['Enterramos a un hombre en nuestro cementerio. Los prelados de Maguncia dijeron que estaba excomulgado y mandaron sacarlo.','Yo tenía unos ochenta años y dije que no. Se cuenta que borré las señales de la tumba con el báculo.','Nos castigaron sin cantar. En un convento de música, imagínate. Al final levantaron el castigo.']},
        {q:'¿Qué es exactamente el micelio?',a:['El cuerpo del hongo. La seta es el fruto, lo que asoma unos días. El resto son hilos, metros y metros bajo un puñado de tierra.','Muchos se enredan con las raíces: el árbol pone azúcar y el hongo, agua y minerales. Si eso es amistad o negocio, lo discuten todavía.']},
        {q:'¿Tenías visiones?',a:['Desde niña. Las conté tarde y con mucho miedo, y luego ya no hubo quien me callara.','Algunos médicos modernos las explican por migrañas. Puede que las tuviera. Aun así, el libro hubo que escribirlo.']}]},
    nudos:{
      nudo1:{name:'Nudo de los pasos',a:['Pones la mano. El hilo está tibio y se te pega a los dedos.','Nieve pisada. Dos hombres que hablan bajo.',['Una voz','El escalón está podrido. Cede en cuanto lo pisas.'],['Otra voz','Después de la fiesta se arregla. ¿Quién va a subir con este tiempo?'],['','Los pasos se alejan. El hilo los repite otra vez, y otra, sin cansarse.']]},
      nudo2:{name:'Nudo de la campana',a:['Pones la mano. Está helado.','Viento. Mucha gente lejos, llamándose por el nombre. Caminan hacia el río y no lo saben.','Una campana. Todas las voces giran a la vez.',['Una voz','¡Por allí! ¡Es la torre! ¡Alguien está tocando!']]},
      nudo3:{name:'Nudo del silencio',a:['Pones la mano. Al principio no hay nada.','Una respiración corta, de quien ha subido corriendo. Tres toques limpios. Un cuarto que se tuerce.','Madera.','Después, el hilo guarda silencio. Lo guarda entero, con cuidado, como quien no ha sabido dónde ponerlo.']}},
    nudoAgain:'El nudo repite lo mismo. Retiras la mano y te quedan los dedos fríos un buen rato.',
    todos:['Los tres nudos laten ahora al mismo tiempo. Era la misma noche.','A lo lejos, los golpes del suelo se paran. Solo un momento. Luego vuelven.']});
  put(F.monja,{first:[
    'Me conociste de niña esta misma tarde. Aquí abajo tengo ya veinticuatro años. En la red el tiempo va por donde quiere.',
    'Estuve cuatro días como muerta. En mi convento abrieron la sepultura. Cuando volví tenía cera en los párpados.',
    ['','Se toca los ojos al decirlo, como si comprobara algo.'],
    'Todos quieren que cuente que vi algo hermoso. Yo os digo que tenía la lengua hecha pedazos de mordérmela.',
    'Y me llevaban en una sábana, uno de cada punta, porque no aguantaba que me tocaran.'],
    ask:[
      {q:'¿Qué enfermedad tenías?',a:['Los médicos de entonces no lo supieron y me purgaron hasta dejarme en los huesos. Los de ahora proponen varias cosas.','Una es la brucelosis, unas fiebres que pasan de las cabras a las personas y dan dolor de espalda. Es una hipótesis.']},
      {q:'¿Quién impidió que te enterraran?',a:['Mi padre. Decía que su hija no estaba para enterrar, y no hubo quien lo moviera.','Yo no podía contestar. Desde entonces, cuando alguien calla, pregunto dos veces.']},
      {q:'¿Sigues buscando a Dios?',a:['Con dolor de espalda, sí.','Pensaba que estaba al final de lo que yo sabía. Ahora miro donde se me acaba lo que sé, que me pilla más cerca.']}]});
  put(F.dionisio,{first:[
    ['','Una figura con capucha. En la estola tiene ojos bordados. Uno ha parpadeado.'],
    'No soy Dionisio de Atenas, el que escuchó a Pablo. Firmé con su nombre y me creyeron durante casi mil años.',
    'Tampoco soy santo por eso. Ni del todo un mentiroso. Prueba otra vez, vas bien.',
    'De lo más alto no sé decir qué es. Quito una palabra. Quito otra. Quito también «luz», que cuesta, y me quedo a oscuras con mucho cuidado.'],
    red:['Has puesto la mano en los tres nudos. Entonces sabes lo que es callar.','Yo callo para acercarme. Tu pueblo ha callado para alejarse. Desde fuera suena igual; por eso hay que preguntar.']});
  put(F.notes,{n1:['Inscripción','Lo que asoma son las setas. El hongo es esto: hilos bajo tierra, sin centro ni cabeza. A alguien le hizo gracia llamarlo «Caput».'],
    n2:['Inscripción','Los pulsos van hacia quien no quiere nombre. Quien se pierda, que siga la luz. Quien quiera salir, que le dé la espalda y no se vuelva a mirar.'],
    n3:['Página suelta','«Teología mística». El autor sube quitando, como el escultor que aparta la piedra que tapa la figura. Alguien ha escrito al margen: «¿Y si debajo no hay figura?»']});

  /* ── Rutas ── */
  const D=Regions.desierto.talk,B=Regions.bosque.talk,C=Regions.cielo.talk;
  put(D.caravanero,{first:['Si vas al este, dame tu carta. Si vas al oeste, también. Total, cobro lo mismo.','Aquí hay tres reinos: benimerines, ziyánidas y hafsíes. Cambian la frontera a menudo. La arena no se ha enterado de ninguna.',['','Uno de los camellos mira fijamente una duna. Lleva así un rato.'],'No le hagas caso. Mira ahí desde que la duna se movió contra el viento.'],
    night:['De noche contamos los camellos en voz alta. Salieron doce y llegan doce.','El problema es que oímos trece campanillas.'],
    ask:[{q:'¿Qué llevas en la caravana?',a:['Lana, sal y noticias. La sal es lo que mejor se conserva.','Las noticias cambian de peso por el camino. Salí con una escaramuza y aquí ya es una batalla con elefantes.']},{q:'¿Conoces a Ibn Jaldún?',a:['Sirvió a varios de estos reyes. Uno lo metió casi dos años en la cárcel, y al salir siguió trabajando en palacios.','Él dice que estudiaba el poder de cerca. Muy de cerca, desde luego.']}]});
  put(D.jaldun,{first:['Aquí es donde pienso mejor. Nadie me ofrece un cargo.','De joven, la peste se llevó a mis padres y a casi todos mis maestros. Los barrios quedaron en silencio.','Después de eso, la lista de reyes ya no me servía. Quería saber por qué una ciudad está viva y, al año siguiente, no.'],
    ask:[{q:'¿Dónde escribiste tu libro?',a:['En un castillo de lo que hoy es Argelia, lejos de todos los que querían contratarme. El primer borrador de la «Muqaddima» me llevó cinco meses.','Luego me pasé la vida corrigiéndolo. No lo cuentes, que lo de los cinco meses queda muy bien.']},{q:'¿Cuál es tu regla?',a:['Antes de mirar si el testigo es honrado, miro si lo que cuenta puede pasar.','Hay hombres honradísimos que han visto ciudades de cobre.']}]});
  put(D.copista,{first:['Cuidado con el papiro, que tiene mil años y muy mal carácter.','Son recetas. Cómo hacer que el cobre parezca oro, cómo imitar la púrpura cara. Ni un secreto del alma en todo el rollo.',['','En el margen, alguien repite la misma palabra cuarenta veces. La letra va empeorando.'],'Eso ya es de otro. Y la palabra no la conozco. Procuro no leerla en voz alta.'],
    ask:[{q:'¿De dónde viene «alquimia»?',a:['Nos llegó por el árabe, «al-kimiya». Antes hay una palabra griega.','Y antes, quizá, el nombre que los egipcios daban a su tierra negra. Eso último gusta mucho y no está claro.']},{q:'¿Quién es la mujer de dentro?',a:['María la Judía. Casi todo lo que sabemos de ella lo escribió otro después.','Mucha gente la tiene en la cocina y no lo sabe: el baño María lleva su nombre.']}]});
  put(D.duna,{first:['«Aquí hubo una ciudad.» La arena tapa lo demás.','Escarbas un poco. Hay un escalón, y otro. Bajan. Los han gastado pies muy estrechos.','Decides volver a taparlo.'],again:['La arena ha vuelto a destapar los escalones. Hay uno más.']});
  put(D.cuerda,{first:['En 1401, con Damasco sitiada por Tamerlán, bajaron a Ibn Jaldún de la muralla con cuerdas para que fuera a verlo.','Tenía casi setenta años. Pasó semanas en su campamento hablando de historia, y volvió vivo.','Por el camino a Egipto lo asaltaron unos ladrones corrientes.']});
  put(B.nina,{first:['¿Tú también te has escapado? Nosotros íbamos muy bien hasta que nos ha encontrado mi tío.',['Rodrigo','¡Ha sido idea suya!'],'Ha sido idea mía. Pero él llevaba el queso.','Me llamo Teresa. No te acerques mucho al castillo, que cuenta los pasos. Los tuyos los cuenta mal, te pone alguno de más.'],
    ask:[{q:'¿Qué has visto en el castillo?',a:['Muchas habitaciones, unas dentro de otras. No he entrado. Lo sé.','Un día haré un libro con eso. En el mío habrá luz en la habitación del medio.']},{q:'¿Te encuentras bien?',a:['Me duele un poco la espalda. Ya se me pasará.',['','No se le pasará.']]}]});
  put(B.boticaria,{first:['Si vienes por el maestro, está dentro, discutiendo. ¿Con quién? Con Galeno. Lleva muerto mil trescientos años y todavía le contesta.','Yo peso las dosis. Él las grita y yo las peso.',['Paracelso','¡LO HE OÍDO!'],'Y oye estupendamente, para lo que le conviene.'],
    ask:[{q:'¿Qué son azufre, mercurio y sal?',a:['Quema un tronco. Lo que arde es su azufre; lo que se va en humo, su mercurio; la ceniza, su sal.','No son los polvos de la tienda. Son tres maneras de portarse. A mi marido lo tengo clasificado como mercurio.']},{q:'¿Es bueno el láudano?',a:['Quita el dolor. Quita también las ganas de todo lo demás, y al cabo de un tiempo solo te deja las ganas de láudano.','Si te lo ofrece, dile que otro día. Y otro día le dices lo mismo.']}]});
  put(B.guarda,{first:['Un castillo sin dueño y con la chimenea templada. Yo ahí no entro.','Dentro hay una fiesta. La oigo cada noche. A medianoche suena un reloj, se callan todos, y luego siguen, pero más flojo.',['','Mira hacia la torre y baja la voz.'],'Van quedando menos. Anoche ya solo bailaba uno.'],
    night:['¿Lo oyes? Ahora. Ha parado la música.','...','Ya sigue. No mires a la ventana de arriba, que le gusta tener público.'],
    ask:[{q:'¿Quién es el que baila?',a:['Quien lo ha visto lo cuenta distinto cada vez. En lo único que coinciden es en que llegó sin invitación.','Y en que llevaba máscara. Uno le pidió que se la quitara. Dice que no llevaba.']}]});
  put(B.puertas,{first:['El portón está atrancado desde dentro. En la piedra hay siete puertas pequeñas, una dentro de otra.','Teresa escribirá un día que el alma se parece a un castillo de cristal, con muchas moradas, y que hay gente que vive toda la vida en la ronda sin entrar.','Este castillo no es de cristal. Pero algo, dentro, ha dado una vuelta completa a la llave.']});
  put(C.hipatia,{first:['Llegas a tiempo. Apunta la hora. ¿No llevas con qué? Entonces has venido a mirar, que también se puede.','Enseñé matemáticas y filosofía en Alejandría. Venían paganos y cristianos, y en clase se sentaban mezclados.','Ese punto de ahí lleva cuatro noches en el mismo sitio. No debería. He decidido no saludarlo.'],
    ask:[{q:'¿Cómo moriste?',a:['Me mató una turba en el año 415. Os gusta contarlo como ciencia contra fe.','Entre mis alumnos había un futuro obispo que me escribía con cariño. En medio había, sobre todo, una pelea por mandar en la ciudad.']},{q:'¿Qué queda de tus libros?',a:['Ninguno seguro. Queda lo que contaron mis alumnos y lo que contaron mis enemigos.','Es raro, que te conozcan por las cartas de los demás.']}]});
  put(C.boecio,{first:['Siéntate, si encuentras dónde. Antes tenía sillas. Tuve palacio, dos hijos cónsules y muchísimas sillas.','Luego me acusaron de traición y esperé en una celda a que me ejecutaran. Allí escribí mi libro más leído.','En el libro viene a verme la Filosofía, me encuentra llorando con las musas y las echa a la calle. Una escena bastante embarazosa.'],
    ask:[{q:'¿Y te consoló?',a:['Me recordó que yo mismo me había subido a la rueda de la Fortuna. La rueda gira. Es lo único que hace.','No me sacó de allí. Pero dejé de pensar que la suerte me debía algo, y aquella noche dormí.']}]});
  put(C.casa,{first:['Una casa blanca, sin muebles. La puerta está abierta y no hay nadie.','En el dintel pone un nombre: Teresa. La cama está hecha y no se ha usado nunca.','En la pared hay clavos sin cuadros. Pseudo-Dionisio diría que la decoración ya está terminada.','Todavía no es el momento. Cierras despacio, y alguien cierra contigo desde dentro.']});
  put(C.escalera,{first:['Nueve peldaños con nombres de ángeles. Pseudo-Dionisio los ordenó en tres grupos de tres, y Dante lo siguió.','La palabra «jerarquía» viene de sus libros: un orden por el que la luz pasa de unos a otros.','Fuiste contando al subir. Diez. Vuelves a mirar y hay nueve.']});

  /* ── Equipos rivales ── */
  Object.assign(Pueblo.discipulos[0],{foe:[[1027,6]]});
  Object.assign(Pueblo.discipulos[2],{foe:[[1551,7]]});
  // Pokémon de la saga que se suman al equipo de cada líder, elegidos por su idea.
  Pueblo.aliados={
    rueda:[1201,10],      // Unown: letras para la rueda de Llull
    sala0:[1708,14],      // Phantump: la niña que se escapó
    sala1:[1343,17],      // Baltoy
    desierto0:[1322,11],  // Numel: fuego lento
    bosque0:[1023,12],    // Ekans: veneno y dosis
    bronce0:[1599,15],    // Klink: el reloj de Kant
    bronce1:[1164,18],    // Noctowl: la lechuza de Minerva
    bronce2:[1081,20],    // Magnemite: el imán de Faraday
    bronce3:[1066,22],    // Machop: fuerza de trabajo
    prisma0:[1517,24],    // Munna
    prisma1:[1096,25],    // Drowzee: hipnosis
    prisma2:[1137,28],    // Porygon
    prisma3:[1479,30]     // Rotom
  };
})();
