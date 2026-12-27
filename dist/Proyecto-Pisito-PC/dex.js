/* Pokédex de la partida: especies reales de la 1.ª a la 7.ª generación repartidas por zonas según su tema.
   Tipos, características, habilidades y movimientos siguen los de la saga. Los dibujos no vienen incluidos:
   `npm run sprites` convierte los PNG de referencias/pokemon (607.png, 607-back.png…) en web/sprites.js. */
(() => {
  'use strict';
  const T={fue:0,agu:1,pla:2,ele:3,psi:4,sin:5,vol:6,tie:7,fan:8,bic:9,roc:10,nor:11,hie:12,luc:13,ven:14,dra:15,ace:16,had:17};
  // número|nombre|tipos|PS atk def spa spd vel|evoluciona a@nivel|habilidad|movimientos nivel:id|nota
  const ZONES={
    town:{name:'Caput Corvi',theme:'Alquimia, noche y copistas',lv:[4,7],night:[198,163,622],list:`
198|Murkrow|sin vol|60 85 42 85 42 91|430@24|afortunado|1:picotazo 5:impresionar 11:tinieblas 15:ataqueala 21:finta 28:tajoumbrio|«Caput corvi», cabeza de cuervo, es un nombre alquímico de la nigredo, la fase negra en la que la materia se pudre antes de cambiar.
430|Honchkrow|sin vol|100 125 52 105 52 71||afortunado|1:picotazo 1:impresionar 11:tinieblas 15:ataqueala 21:finta 25:tajoumbrio|En la Edda, Odín envía dos cuervos cada día a recorrer el mundo. Se llaman Hugin y Munin: pensamiento y memoria.
163|Hoothoot|nor vol|60 30 30 36 56 50|164@20||1:placaje 1:grunido 4:picotazo 10:confusion 16:ataqueala 22:paranormal|Hegel escribió en 1820 que la lechuza de Minerva echa a volar al anochecer: la filosofía entiende una época cuando ya termina.
164|Noctowl|nor vol|100 50 50 86 96 70|||1:placaje 1:grunido 4:picotazo 10:confusion 16:ataqueala 23:paranormal|El mochuelo de Atenea aparecía en las monedas de Atenas. «Llevar lechuzas a Atenas» era llevar algo donde ya sobra.
23|Ekans|ven|35 60 44 40 54 55|24@22|intimidacion|1:constriccion 1:malicioso 4:picotazoven 9:mordisco 17:acido 25:bombalodo|El uróboros, la serpiente que se muerde la cola, aparece en la «Crisopeya de Cleopatra» con la frase «uno es el todo».
24|Arbok|ven|60 95 69 65 79 80||intimidacion|1:constriccion 1:malicioso 4:picotazoven 9:mordisco 17:acido 22:triturar 27:bombalodo|Paracelso decía que todo es veneno y que solo la dosis hace que algo no lo sea.
235|Smeargle|nor|55 20 35 20 45 75|||1:placaje 5:ataquerapido 11:confusion 21:rayo|Antes de la imprenta, cada libro era una copia a mano. Muchos copistas anotaban quejas en los márgenes: frío, mala tinta, cansancio.
577|Solosis|psi|45 30 40 105 50 20|578@32||1:psicoonda 7:recuperacion 14:psicorrayo 25:psiquico|El «De natura rerum» atribuido a Paracelso da una receta para criar un homúnculo, un hombrecillo, dentro de un recipiente cerrado.
578|Duosion|psi|65 40 50 125 60 30|||1:psicoonda 7:recuperacion 14:psicorrayo 25:psiquico|«Solve et coagula», disuelve y cuaja: separar algo en partes y volver a unirlo es el ritmo básico de la obra alquímica.
132|Ditto|nor|48 48 48 48 48 48|||1:transformacion|La materia prima de los alquimistas viene de Aristóteles: un fondo sin forma propia que puede recibir cualquiera.
83|Farfetch'd|nor vol|52 90 55 58 62 60|||1:picotazo 1:ataquearena 7:golpeaereo 13:cuchillada 19:danzaespada 25:tajoumbrio|Nace de un dicho japonés: un pato que llega con el puerro a cuestas, o sea, una suerte tan redonda que da que pensar.
622|Golett|tie fan|59 74 50 35 50 35|623@43||1:destructor 1:rizodefensa 5:impresionar 9:bofetonlodo 17:punosombra 25:terremoto|La leyenda del gólem de Praga se atribuye al rabino Loew, del siglo XVI, pero se puso por escrito mucho después de su muerte.
623|Golurk|tie fan|89 124 80 55 80 55|||1:destructor 1:rizodefensa 5:impresionar 9:bofetonlodo 17:punosombra 25:terremoto|En algunas versiones el gólem lleva escrito «emet», verdad. Si se borra la primera letra queda «met», muerto, y se detiene.`},
    desierto:{name:'Ruta de los Tres Reinos',theme:'Ibn Jaldún, Egipto y caravanas',lv:[8,12],list:`
27|Sandshrew|tie|50 75 85 20 30 40|28@22||1:aranazo 1:rizodefensa 3:ataquearena 7:bofetonlodo 13:excavar 20:cuchillada 28:terremoto|Se enrosca para defenderse solo. Ibn Jaldún pensaba que en el desierto nadie dura solo: la asabiyya, el vínculo del grupo, es la defensa.
28|Sandslash|tie|75 100 110 45 55 65|||1:aranazo 1:rizodefensa 7:bofetonlodo 13:excavar 20:cuchillada 28:terremoto|Según Ibn Jaldún, el grupo que resiste en la frontera acaba tomando la ciudad, y la comodidad de la ciudad acaba con el grupo.
328|Trapinch|tie|45 100 45 45 45 10|329@35||1:mordisco 1:ataquearena 5:bofetonlodo 15:excavar 22:triturar 29:terremoto|El «Fisiólogo» creía que la hormiga león era hija de un león y una hormiga, y que moría de hambre sin saber qué comer.
329|Vibrava|tie dra|50 70 50 50 50 70||levitacion|1:mordisco 5:bofetonlodo 15:excavar 22:dragoaliento 29:terremoto 35:garradragon|De una larva enterrada sale algo con alas. Es la clase de cambio que los alquimistas buscaban en los metales.
551|Sandile|tie sin|50 72 35 35 35 65|552@29|intimidacion|1:malicioso 1:impresionar 4:mordisco 10:bofetonlodo 16:excavar 22:triturar|En Egipto el dios Sobek tenía cabeza de cocodrilo. En su ciudad se criaban cocodrilos con joyas y se los momificaba al morir.
552|Krokorok|tie sin|60 82 45 45 45 74||intimidacion|1:malicioso 4:mordisco 10:bofetonlodo 16:excavar 22:triturar 32:terremoto|Ibn Jaldún trabajó de juez en El Cairo. Contó que allí lo criticaban por no aceptar recomendaciones.
449|Hippopotas|tie|68 72 78 38 42 32|450@34||1:placaje 1:ataquearena 7:mordisco 13:bofetonlodo 19:derribo 25:excavar 31:terremoto|Tueris, diosa egipcia con cuerpo de hipopótama, protegía los partos. Lo que daba miedo en el río se ponía de guardia en casa.
450|Hippowdon|tie|108 112 118 68 72 47|||1:placaje 7:mordisco 13:bofetonlodo 19:derribo 25:excavar 31:terremoto|Los sedimentos del Nilo hacían fértil la orilla. Sin ese barro, todo lo que ves aquí sería el color de esta arena.
322|Numel|fue tie|60 60 40 65 45 35|323@33||1:grunido 1:placaje 5:ascuas 12:bofetonlodo 19:derribo 26:terremoto 29:lanzallamas|En 1324 Mansa Musa cruzó El Cairo camino de La Meca y repartió tanto oro que, según al-Umari, su valor tardó años en recuperarse.
323|Camerupt|fue tie|70 100 70 105 75 40|||1:grunido 5:ascuas 12:bofetonlodo 19:derribo 26:terremoto 29:lanzallamas 33:avalancha|Ibn Jaldún avisó de que, al final de una dinastía, los impuestos suben y se recauda menos.
331|Cacnea|pla|50 85 40 85 40 35|332@32||1:picotazoven 1:malicioso 5:absorber 13:brazopincho 21:finta 29:gigadrenado|Casi todos los cactus son americanos. Ibn Jaldún, que murió en 1406, nunca pudo ver uno.
332|Cacturne|pla sin|70 115 60 115 60 55|||1:picotazoven 5:absorber 13:brazopincho 21:finta 29:gigadrenado 32:tajoumbrio|Un espantapájaros funciona mientras nadie comprueba. Ibn Jaldún pedía lo contrario: antes de creer un relato, mirar si era posible.
343|Baltoy|tie psi|40 40 55 40 70 55|344@36|levitacion|1:fortaleza 1:confusion 7:bofetonlodo 13:psicorrayo 19:lanzarrocas 28:terremoto|Recuerda a las dogu, figurillas japonesas de barro del periodo Jomon. No sabemos con certeza para qué servían.
344|Claydol|tie psi|60 70 105 70 120 75||levitacion|1:fortaleza 1:confusion 7:bofetonlodo 13:psicorrayo 28:terremoto 36:psiquico|Muchas dogu han aparecido rotas. Se discute si las rompían a propósito.
562|Yamask|fan|38 30 85 55 65 30|563@34||1:impresionar 1:proteccion 9:tinieblas 17:infortunio 29:bolasombra|En el Libro de los Muertos se pesa el corazón contra la pluma de Maat. Pesar es ya una manera de juzgar.
563|Cofagrigus|fan|58 50 145 95 105 30|||1:impresionar 1:proteccion 9:tinieblas 17:infortunio 29:bolasombra|En griego, «sarcófago» quiere decir comedor de carne. Así llamaban a una piedra que, según creían, consumía el cuerpo.
636|Larvesta|bic fue|55 85 55 50 55 60|||1:ascuas 1:disparodemora 10:derribo 20:nitrocarga 30:chupavidas|Procopio cuenta que unos monjes llevaron huevos de gusano de seda a Justiniano y acabaron con un secreto de siglos.
769|Sandygast|fan tie|55 55 80 70 45 15|770@42||1:absorber 1:fortaleza 5:impresionar 9:ataquearena 18:bofetonlodo 27:bolasombra|Ibn Jaldún calculó que una dinastía suele durar unas tres generaciones: una la levanta, otra la imita y otra la pierde.
770|Palossand|fan tie|85 75 110 100 75 35|||1:absorber 1:fortaleza 5:impresionar 18:bofetonlodo 27:bolasombra 36:tierraviva|Un castillo hecho de lo mismo que lo va a enterrar.`},
    bosque:{name:'Bosque del Castillo',theme:'Infancia de Teresa, bestiarios y ruinas',lv:[7,11],night:[708,607,679,261],list:`
708|Phantump|fan pla|43 70 48 50 60 38|709@30||1:placaje 1:impresionar 5:absorber 14:infortunio 19:finta 28:mazazo|De niña, Teresa se escapó de casa con su hermano Rodrigo para que los hicieran mártires. Un tío los encontró y los devolvió.
709|Trevenant|fan pla|85 110 76 65 82 56|||1:impresionar 5:absorber 14:infortunio 19:finta 28:mazazo 35:garraumbria|En la «Eneida», Eneas arranca una rama y el árbol sangra y habla: dentro está Polidoro, asesinado.
261|Poochyena|sin|35 55 35 30 30 35|262@18||1:placaje 4:aullido 7:ataquearena 10:mordisco 22:derribo 30:triturar|«El hombre es un lobo para el hombre» se atribuye a Hobbes. La idea ya estaba en una comedia de Plauto.
262|Mightyena|sin|70 90 70 60 60 70||intimidacion|1:placaje 4:aullido 10:mordisco 18:finta 24:derribo 30:triturar|Spinoza prefería la frase contraria: para el hombre no hay nada más útil que otro hombre.
216|Teddiursa|nor|60 80 50 50 50 40|217@30||1:aranazo 1:malicioso 8:finta 15:cuchillada 25:golpecuerpo|Los bestiarios decían que el osezno nace sin forma y que su madre se la da a lametones.
217|Ursaring|nor|90 130 75 75 75 55|||1:aranazo 1:malicioso 8:finta 15:cuchillada 25:golpecuerpo 32:machada|En algunos textos alquímicos los animales salvajes son la materia antes del trabajo: fuerza sin medida.
234|Stantler|nor|73 95 62 85 65 85||intimidacion|1:placaje 3:malicioso 7:impresionar 13:pisoton 21:confusion 27:derribo|El «ciervo fugitivo» era un nombre del mercurio, que se escapa entre los dedos. San Eustaquio vio una cruz entre las astas de otro ciervo.
280|Ralts|psi had|28 25 25 45 35 40|281@20||1:grunido 1:confusion 9:vozcautiv 14:hojamagica 24:psiquico|Percibe lo que sientes. Spinoza lo llamó imitación de los afectos: ver alegría en un semejante ya nos alegra.
281|Kirlia|psi had|38 35 35 65 55 50|||1:grunido 1:confusion 9:vozcautiv 14:hojamagica 26:psiquico 32:brillomagico|Para Spinoza la alegría es pasar a una potencia mayor de obrar, y la tristeza, a una menor.
546|Cottonee|pla had|40 27 60 37 50 66|||1:absorber 1:grunido 8:hojamagica 17:vozcautiv 26:gigadrenado|En la Edad Media corrió la leyenda del cordero vegetal de Tartaria, una planta que daba ovejas. Alguien intentaba explicar el algodón.
585|Deerling|nor pla|60 60 50 40 50 75|||1:placaje 1:grunido 4:ataquearena 7:patadabaja 13:absorber 20:derribo 28:energibola|Cambia con las estaciones. Heráclito decía que en los mismos ríos entran aguas siempre distintas.
290|Nincada|bic tie|31 45 90 30 30 40|||1:aranazo 1:fortaleza 5:absorber 13:bofetonlodo 19:cortefuria 29:excavar|En el «Fedro», Sócrates cuenta que las cigarras fueron personas que, por cantar, se olvidaron de comer.
607|Litwick|fan fue|50 30 55 65 55 20|608@41||1:ascuas 1:impresionar 10:giratuego 20:infortunio 28:lanzallamas 38:bolasombra|Faraday dio en Londres unas lecciones de Navidad sobre una simple vela. Con ella explicaba media química.
608|Lampent|fan fue|60 40 60 95 60 55|||1:ascuas 1:impresionar 10:giratuego 20:infortunio 28:lanzallamas 38:bolasombra|Los alquimistas llamaban atanor al horno que mantenía el mismo calor durante semanas. Lo difícil era no apagarlo.
679|Honedge|ace fan|45 80 100 35 37 28|680@35||1:placaje 1:danzaespada 5:cortefuria 8:garrametal 18:sombravil 26:cuchillada 32:cabezahierro|Las espadas de las epopeyas tienen nombre propio: Tizona, Durandarte, Excálibur. Un objeto con nombre ya pide una historia.
680|Doublade|ace fan|59 110 150 45 49 35|||1:placaje 1:danzaespada 8:garrametal 18:sombravil 26:cuchillada 32:cabezahierro|Tomás de Aquino explicó el «doble efecto»: una misma acción puede tener un resultado buscado y otro que solo se acepta.
778|Mimikyu*|fan had|55 90 80 50 105 96|||1:impresionar 1:copion 10:sombravil 19:finta 23:garraumbria 32:carantona|«Persona» viene de la máscara del teatro latino. Jung llamó así a la cara que preparamos para los demás.
442|Spiritomb*|fan sin|50 92 108 92 108 35|||1:sombravil 7:finta 13:infortunio 25:pulsoumbrio 34:bolasombra|Son 108 espíritus en una piedra. En el budismo japonés las pasiones son 108, y en Año Nuevo la campana suena 108 veces.`},
    fungi:{name:'Caput Fungi',theme:'Micelio, tiniebla y nombres divinos',lv:[10,14],list:`
46|Paras|bic pla|35 70 55 45 55 25|47@24||1:aranazo 6:picotazoven 11:absorber 17:cortefuria 27:cuchillada 33:gigadrenado|Existe de verdad: el hongo Ophiocordyceps crece dentro de una hormiga y altera su conducta antes de matarla.
47|Parasect|bic pla|60 95 80 60 80 30|||1:aranazo 6:picotazoven 11:absorber 17:cortefuria 29:tijerax 37:gigadrenado|Aquí manda la seta. ¿Dónde está el yo cuando otro mueve las patas? Spinoza dudaría de que mandásemos tanto como creemos.
285|Shroomish|pla|60 40 60 40 60 35|286@23||1:absorber 1:placaje 8:paralizador 15:megaagotar 26:gigadrenado|La seta es solo el fruto. El cuerpo del hongo es el micelio, una red de hilos bajo tierra.
286|Breloom|pla luc|60 130 80 60 60 70|||1:absorber 1:placaje 8:paralizador 15:megaagotar 23:ultrapuno 28:bombagermen|El mayor hongo que se conoce, en Oregón, ocupa varios kilómetros cuadrados y casi nadie lo ve.
590|Foongus|pla ven|69 55 45 55 55 15|591@39||1:absorber 1:fortaleza 8:impresionar 15:megaagotar 20:finta 28:gigadrenado|Se disfraza de premio. Dionisio desconfiaría también de lo que más nos atrae cuando buscamos a Dios.
591|Amoonguss|pla ven|114 85 70 85 80 30|||1:absorber 8:impresionar 15:megaagotar 20:finta 28:gigadrenado 35:bombalodo|Muchos árboles y hongos intercambian azúcares y minerales por las raíces. No siempre está claro quién sale ganando.
755|Morelull|pla had|40 35 55 65 75 15|756@24||1:absorber 6:impresionar 11:megaagotar 18:vozcautiv 29:brillomagico|Hay hongos que brillan de verdad. Aristóteles ya mencionó una luz fría en la madera podrida.
756|Shiinotic|pla had|60 45 80 90 100 30|||1:absorber 6:impresionar 11:megaagotar 18:vozcautiv 26:gigadrenado 32:brillomagico|Pseudo-Dionisio escribió que Dios habita una luz tan intensa que para nosotros es oscuridad.
92|Gastly|fan ven|30 35 30 100 35 80|93@25|levitacion|1:lenguetazo 8:acido 15:tinieblas 22:finta 29:bolasombra|La palabra «gas» la inventó Van Helmont, médico y alquimista, a partir del griego «caos».
93|Haunter|fan ven|45 50 45 115 55 95|94@36|levitacion|1:lenguetazo 8:acido 15:tinieblas 25:punosombra 33:bolasombra|Van Helmont decía que un espíritu así no cabe en un recipiente ni se deja ver. Hablaba del gas del carbón quemado.
94|Gengar|fan ven|60 65 60 130 75 110|||1:lenguetazo 8:acido 15:tinieblas 25:punosombra 33:bolasombra 38:bombalodo|La sombra, para Jung, es lo que uno es y prefiere no saber.
41|Zubat|ven vol|40 45 35 30 40 55|42@22||1:absorber 5:impresionar 11:mordisco 17:ataqueala 25:chupavidas|En el siglo XVIII Spallanzani vio que un murciélago ciego vuela bien y que con los oídos tapados choca. Tardaron más de un siglo en explicarlo.
42|Golbat|ven vol|75 80 70 65 75 90|||1:absorber 5:impresionar 11:mordisco 17:ataqueala 27:chupavidas 33:tajoaereo|Dionisio propone conocer quitando: ni esto ni aquello. El murciélago conoce la cueva por lo que rebota.
43|Oddish|pla ven|45 50 55 75 65 30|44@21||1:absorber 7:acido 13:paralizador 19:megaagotar 27:energibola|La raíz de mandrágora parece una persona. Se decía que gritaba al arrancarla y que el grito mataba.
44|Gloom|pla ven|60 65 70 85 75 40|||1:absorber 7:acido 13:paralizador 19:megaagotar 29:energibola 34:bombalodo|La putrefacción no era un fallo para los alquimistas. Sin pudrirse, el grano no brota.
201|Unown|psi|48 72 48 72 48 48||levitacion|1:poderoculto|«Los nombres divinos» es un libro de Pseudo-Dionisio. Dice que a Dios le van todos los nombres y no le basta ninguno.
302|Sableye|sin fan|50 75 75 65 65 50|||1:malicioso 1:aranazo 4:impresionar 11:tinieblas 16:finta 24:garraumbria 31:bolasombra|«Rayo de tiniebla» es una expresión de la «Teología mística», que ocupa apenas unas páginas.`},
    cielo:{name:'Templos Celestes',theme:'Sol, Luna y esferas',lv:[17,22],list:`
333|Swablu|nor vol|45 40 60 40 75 50|334@35||1:picotazo 1:grunido 5:impresionar 11:ataqueala 21:vozcautiv 29:golpeaereo|En «Las nubes», Aristófanes saca a Sócrates colgado en un cesto. Platón creía que esa burla pesó en su condena.
334|Altaria|dra vol|75 70 90 70 105 80|||1:picotazo 11:ataqueala 21:vozcautiv 29:dragoaliento 35:pulsodragon|El «ascenso» místico habla de subir. Dionisio avisa de que arriba las palabras se acortan hasta callar.
175|Togepi|had|35 20 65 40 65 20|176@24||1:grunido 5:destructor 13:vozcautiv 21:poderpasado|«Huevo filosófico» llamaban los alquimistas al vaso sellado donde debía nacer la piedra.
176|Togetic|had vol|55 40 85 80 105 40|||1:grunido 5:destructor 13:vozcautiv 21:poderpasado 27:tajoaereo 33:brillomagico|«Hermético» viene de Hermes Trismegisto. Cerrar bien un vaso era parte de su arte.
561|Sigilyph|psi vol|72 58 80 103 80 97|||1:tornado 1:psicoonda 11:psicorrayo 18:tajoaereo 28:psiquico|Recuerda a las líneas de Nazca, en Perú: dibujos tan grandes que se entienden mejor desde muy lejos.
337|Lunatone|roc psi|90 55 65 95 85 70||levitacion|1:confusion 1:fortaleza 5:lanzarrocas 17:poderpasado 25:psiquico 33:avalancha|La Reina Luna: plata y mercurio. En las láminas alquímicas se casa con el Sol, y de la boda sale algo nuevo.
338|Solrock|roc psi|90 95 85 55 65 70||levitacion|1:confusion 1:fortaleza 5:lanzarrocas 17:giratuego 25:avalancha 33:psiquico|El Rey Sol: oro y azufre. En las láminas se baña con la Reina, muere con ella y vuelve.
436|Bronzor|ace psi|57 24 86 24 86 23|437@33|levitacion|1:placaje 1:confusion 9:fortaleza 17:finta 25:focoresplandor 31:psiquico|Los espejos antiguos eran de bronce pulido y daban una imagen borrosa. Por eso san Pablo dice que ahora vemos «por espejo».
437|Bronzong|ace psi|67 89 116 79 116 33||levitacion|1:placaje 1:confusion 9:fortaleza 25:focoresplandor 31:psiquico 36:cabezahierro|Los pitagóricos creían que los astros, al moverse, suenan. No lo notamos porque lo oímos desde que nacemos.
358|Chimecho|psi|75 50 80 95 90 65||levitacion|1:confusion 1:grunido 7:impresionar 16:derribo 19:vozcautiv 27:psiquico|Sin aire no suena. Boyle metió una campana en una bomba de vacío y el sonido se apagaba.
147|Dratini|dra|41 64 45 50 50 50|148@30||1:constriccion 1:malicioso 5:ondatrueno 11:ciclon 21:atizar 28:pulsodragon|El dragón de los alquimistas guarda el tesoro y también es la materia que hay que matar para conseguirlo.
148|Dragonair|dra|61 84 65 70 70 70|||1:constriccion 5:ondatrueno 11:ciclon 21:atizar 30:pulsodragon|Un dragón con alas y otro sin ellas, mordiéndose, eran lo volátil y lo fijo.
227|Skarmory|ace vol|65 80 140 40 70 70|||1:malicioso 1:picotazo 6:ataquearena 12:garrametal 17:golpeaereo 23:cuchillada 34:alaacero|Heracles tuvo que ahuyentar a las aves del Estínfalo, que en algunas versiones disparaban plumas de bronce.
488|Cresselia*|psi|120 70 120 75 130 85||levitacion|1:confusion 1:proteccion 11:recuperacion 20:rayoaurora 29:psicocorte 38:psiquico|En el «Paraíso», Dante sube primero a la Luna. Allí están quienes no pudieron cumplir un voto.`},
    bronce:{name:'Puerto Bronce',theme:'Vapor, imanes y humo',lv:[14,19],night:[109,88,81],list:`
81|Magnemite|ele ace|25 35 70 95 55 45|82@30||1:placaje 5:impactrueno 11:ondatrueno 17:chispa 23:focoresplandor 29:rayo|En 1600 William Gilbert publicó que la Tierra entera se comporta como un imán.
82|Magneton|ele ace|50 60 95 120 70 70|||1:placaje 5:impactrueno 11:ondatrueno 17:chispa 23:focoresplandor 33:rayo|Faraday dibujó líneas de fuerza alrededor del imán. Maxwell las convirtió en ecuaciones.
109|Koffing|ven|40 65 95 60 45 35|110@35|levitacion|1:placaje 4:acido 12:residuos 18:derribo 29:bombalodo|En diciembre de 1952 la niebla de carbón cubrió Londres cinco días. Murieron miles de personas.
110|Weezing|ven|65 90 120 85 70 60||levitacion|1:placaje 4:acido 12:residuos 18:derribo 29:bombalodo|«Smog» junta las palabras inglesas de humo y niebla. Se inventó a principios del siglo XX.
88|Grimer|ven|80 80 50 40 50 25|89@38||1:destructor 1:fortaleza 7:bofetonlodo 12:residuos 18:sombravil 26:bombalodo|En 1858 el Támesis olía tan mal que el Parlamento aprobó deprisa la red de alcantarillas. Lo llamaron el Gran Hedor.
89|Muk|ven|105 105 75 65 100 50|||1:destructor 1:fortaleza 7:bofetonlodo 12:residuos 18:sombravil 26:bombalodo|John Snow relacionó en 1854 el cólera con una fuente de agua. Tardaron en creerlo.
599|Klink|ace|40 55 70 45 60 30|600@38||1:constriccion 6:impactrueno 16:garrametal 21:focoresplandor 31:rayo|La Mettrie publicó en 1747 «El hombre máquina»: también el pensamiento sería cosa de engranajes.
600|Klang|ace|60 80 95 70 85 50|||1:constriccion 6:impactrueno 16:garrametal 21:focoresplandor 31:rayo|Kant distinguía: en un reloj, una pieza mueve a otra; en un ser vivo, las partes se producen entre sí.
74|Geodude|roc tie|40 80 100 30 30 20|75@25||1:placaje 1:rizodefensa 6:lanzarrocas 12:bofetonlodo 18:derribo 26:avalancha 30:terremoto|Hutton miró las rocas de Escocia y no encontró «ni rastro de un principio ni perspectiva de un final».
75|Graveler|roc tie|55 95 115 45 45 35|||1:placaje 1:rizodefensa 6:lanzarrocas 12:bofetonlodo 18:derribo 28:avalancha 34:terremoto|Darwin viajó con un libro de geología de Lyell. Sin tanto tiempo, su teoría no cabía.
66|Machop|luc|70 80 50 35 35 35|67@28|agallas|1:patadabaja 1:malicioso 7:golpekarate 13:palmeo 19:finta 27:sumision|Marx distinguía el trabajo de la fuerza de trabajo. Lo que se vende es la capacidad de trabajar durante unas horas.
67|Machoke|luc|80 100 70 50 60 45||agallas|1:patadabaja 7:golpekarate 13:palmeo 19:finta 27:sumision 33:tajocruzado|El cinturón contiene su fuerza. En la fábrica ese papel lo hacía el reloj.
324|Torkoal|fue|70 85 140 85 70 20|||1:ascuas 4:residuos 10:refugio 15:golpecuerpo 25:lanzallamas|Mucho carbón viene de bosques de hace unos 300 millones de años. Se quema en un rato.
568|Trubbish|ven|50 50 62 40 62 65|569@36||1:destructor 1:picotazoven 7:acido 14:residuos 23:derribo 29:bombalodo|En 1924 varios fabricantes pactaron que las bombillas duraran unas mil horas. Podían durar más.
569|Garbodor|ven|80 95 82 60 82 75|||1:destructor 7:acido 14:residuos 23:golpecuerpo 29:bombalodo|Tirar algo es moverlo a donde no lo veamos.
532|Timburr|luc|75 80 55 25 35 35|533@25|agallas|1:destructor 1:malicioso 8:patadabaja 16:lanzarrocas 20:palmeo 28:tajocruzado|En Hegel, el siervo se reconoce en lo que fabrica. El señor solo lo consume.
533|Gurdurr|luc|85 105 85 40 50 40||agallas|1:destructor 8:patadabaja 16:lanzarrocas 20:palmeo 29:tajocruzado 33:avalancha|En 1889 la Torre Eiffel iba a durar veinte años. La salvó servir de antena.
239|Elekid|ele|45 63 37 65 55 95|||1:ataquerapido 1:malicioso 5:impactrueno 12:patadabaja 19:chispa 26:punotrueno 33:rayo|Galvani hizo moverse ancas de rana con electricidad. Mary Shelley conocía esas ideas cuando imaginó a Frankenstein.
801|Magearna*|ace had|80 95 115 130 115 65|||1:rizodefensa 9:psicorrayo 17:rayoaurora 25:focoresplandor 33:brillomagico|En 1739 Vaucanson enseñó un pato mecánico que comía y parecía digerir. Lo segundo era un truco.`},
    prisma:{name:'Distrito Prisma',theme:'Sueños, copias y máquinas',lv:[22,28],list:`
137|Porygon|nor|65 60 70 85 75 40|233@35||1:placaje 7:psicorrayo 12:recuperacion 23:chispa 30:triataque|En 1997 un episodio con destellos mandó a cientos de niños japoneses al hospital. Los destellos venían de un ataque de Pikachu. El vetado fue Porygon.
233|Porygon2|nor|85 80 90 105 95 60|||1:placaje 7:psicorrayo 12:recuperacion 23:chispa 30:triataque|Turing cambió la pregunta «¿piensan las máquinas?» por un juego: ¿sabrías distinguirla en una conversación?
100|Voltorb|ele|40 30 50 55 55 100|101@30||1:placaje 4:impactrueno 9:chispa 16:meteoros 29:rayo|Parece el objeto que esperabas. Baudrillard llamó simulacro a la copia que ya no remite a ningún original.
101|Electrode|ele|60 50 70 80 80 150|||1:placaje 4:impactrueno 9:chispa 16:meteoros 29:rayo|Un aviso que salta siempre deja de avisar.
479|Rotom|ele fan|50 50 77 95 77 91||levitacion|1:impresionar 1:ondatrueno 8:impactrueno 15:infortunio 22:ondavoltio 32:bolasombra|«El fantasma en la máquina» fue la burla de Gilbert Ryle, en 1949, contra la idea de un alma que conduce el cuerpo.
96|Drowzee|psi|60 48 45 43 90 42|97@26||1:destructor 5:confusion 13:psicorrayo 21:golpecuerpo 28:psiquico|Freud empezó con la hipnosis y la dejó. Prefirió que el paciente hablara sin escoger lo que decía.
97|Hypno|psi|85 73 70 73 115 67|||1:destructor 5:confusion 13:psicorrayo 21:golpecuerpo 28:psiquico|En japonés, el baku es un animal que se come las pesadillas. Freud habría preguntado antes qué soñabas.
517|Munna|psi|76 25 45 67 55 24||levitacion|1:rizodefensa 1:psicoonda 13:psicorrayo 23:zenheadbutt 31:psiquico|«La interpretación de los sueños» salió a finales de 1899 con fecha de 1900. Se vendió muy despacio.
574|Gothita|psi|45 30 50 55 65 45|575@32||1:destructor 3:confusion 10:finta 14:psicorrayo 25:psiquico|Lacan pensó en el niño que se reconoce en el espejo: se alegra ante una imagen más entera de lo que él se siente.
575|Gothorita|psi|60 45 70 75 85 55|||1:destructor 3:confusion 10:finta 14:psicorrayo 25:psiquico|Melanie Klein analizaba a los niños mirando cómo jugaban.
570|Zorua|sin|40 65 40 80 40 65|571@30||1:aranazo 1:malicioso 9:finta 17:ataquerapido 25:tajoumbrio|Nietzsche escribió que las verdades son ilusiones que hemos olvidado que lo son.
571|Zoroark|sin|60 105 60 120 60 105|||1:aranazo 1:malicioso 9:finta 17:ataquerapido 24:tajoumbrio 30:pulsoumbrio|Si el engaño es perfecto, ¿qué falta? Quizá solo alguien que lo eche de menos.
52|Meowth|nor|40 45 35 40 40 90|53@28|experto|1:aranazo 1:grunido 6:mordisco 17:finta 25:cuchillada 30:tajoumbrio|Mark Fisher tituló un libro con una idea incómoda: es más fácil imaginar el fin del mundo que el fin del capitalismo.
53|Persian|nor|65 70 60 65 65 115||experto|1:aranazo 6:mordisco 17:finta 25:cuchillada 28:joyaluz|Para Marx, la mercancía parece tener valor por sí misma, como un fetiche. Las relaciones entre personas quedan tapadas.
605|Elgyem|psi|55 55 55 85 55 30|||1:confusion 1:grunido 18:psicorrayo 27:zenheadbutt 32:psiquico|«¿Dónde está todo el mundo?», preguntó Fermi en una comida. Hablaba de los extraterrestres.
202|Wobbuffet|psi|190 33 58 33 58 33|||1:contraataque 1:mantoespejo|Solo responde. Lacan decía que el deseo es deseo del Otro: también en lo que más queremos hay una respuesta.
179|Mareep|ele|55 40 40 65 45 35|180@15||1:placaje 1:grunido 4:ondatrueno 8:impactrueno 16:derribo 26:chispazo|Philip K. Dick preguntó en 1968 si los androides sueñan con ovejas eléctricas. En la novela, tener un animal vivo era un lujo.
180|Flaaffy|ele|70 55 55 80 60 45|||1:placaje 1:grunido 4:ondatrueno 8:impactrueno 16:derribo 26:chispazo|«Eléctrico» viene del griego «elektron», ámbar. Frotado, atrae cosas pequeñas.
772|Código Cero*|nor|95 95 95 95 95 59|||1:placaje 5:aranazo 15:golpeaereo 25:triturar 30:cabezahierro 35:triataque|La quimera griega juntaba león, cabra y serpiente. Aquí la hizo un laboratorio y luego le puso un casco.
150|Mewtwo*|psi|106 110 90 154 90 130|||1:confusion 8:meteoros 15:psicocorte 22:poderpasado 29:recuperacion 36:psiquico|La oveja Dolly nació en 1996, clonada de una célula adulta. En la saga, Mewtwo pregunta para qué lo hicieron.`}
  };
  const NOTES={},ZONE={},rare={},evolved=new Map();
  function parseEvo(evo){
    if(!evo)return null;
    const [raw,lv]=evo.split('@'),targets=raw.split('/').map(x=>1000+ +x),at=+lv;
    for(const t of targets)evolved.set(t,Math.min(evolved.get(t)||99,at));
    return targets.length>1?{evolve:[targets[0],at],branch:targets}:{evolve:[targets[0],at]};
  }
  function ingest(zone,raw){
    const Z=ZONES[zone],out=[];
    for(const line of (raw||'').trim().split('\n')){
      if(!line)continue;
      let [n,name,types,b,evo,ab,moves,note]=line.split('|');n=+n;b=b.split(' ').map(Number);
      const sp=1000+n,sum=b.reduce((x,y)=>x+y),m={};rare[sp]=name.endsWith('*');
      // Varias entradas del mismo nivel van seguidas: 1, 1.01, 1.02…
      for(const x of moves.split(' ')){let [l,id]=x.split(':');l=+l;while(m[l])l=+(l+.01).toFixed(2);m[l]=id;if(!Battle.MOVES[id])console.error('Movimiento desconocido: '+id)}
      const ev=parseEvo(evo);
      Battle.SPECIES[sp]={n:name.replace('*',''),t:types.split(' ').map(x=>T[x]),b,m,ab,rate:rare[sp]?25:sum<330?190:sum<430?120:75,exp:Math.round(sum/4.6),dex:n,...(ev||{})};
      NOTES[sp]=note;ZONE[sp]=zone;out.push(sp);
    }
    return out;
  }
  for(const zone in ZONES){
    const Z=ZONES[zone];
    Z.list=ingest(zone,Z.list);
    if(window.DEXDATA&&DEXDATA[zone])Z.list.push(...ingest(zone,DEXDATA[zone]));
  }
  if(window.DEXDATA&&DEXDATA.evo){
    for(const item of DEXDATA.evo.trim().split(/\s+/)){
      if(!item)continue;
      const [id,evo]=item.split(':'),sp=1000+ +id,S=Battle.SPECIES[sp];
      if(S&&!S.evolve)Object.assign(S,parseEvo(evo)||{});
    }
  }
  // Encuentro según zona y hora: los raros salen una vez de cada treinta; de noche mandan las especies nocturnas.
  function roll(zone,night){
    const Z=ZONES[zone];if(!Z)return null;
    const pick=l=>l[Math.floor(Math.random()*l.length)],lv=Z.lv[0]+Math.floor(Math.random()*(Z.lv[1]-Z.lv[0]+1)),odd=Z.list.filter(s=>rare[s]);
    if(odd.length&&Math.random()<1/30)return [pick(odd),lv+4];
    const list=Z.list.filter(s=>!rare[s]&&(!evolved.has(s)||evolved.get(s)<=lv+3)),dark=(Z.night||[]).map(n=>1000+n);
    if(dark.length&&night&&Math.random()<.6)return [pick(dark),lv];
    const day=night||!dark.length?list:list.filter(s=>!dark.includes(s)||Math.random()<.25);
    return [pick(day),lv];
  }

  /* Dibujo: imagen del equipo si existe; si no, una ficha con el tipo y el número. */
  const images={},cards={},own=Creatures.draw;
  function card(sp){
    if(cards[sp])return cards[sp];
    const S=Battle.SPECIES[sp],k=document.createElement('canvas');k.width=k.height=64;const g=k.getContext('2d'),[a,b]=[S.t[0],S.t[S.t.length-1]].map(t=>Battle.TYPES[t][1]);
    for(let y=0;y<64;y++)for(let x=0;x<64;x++){
      const d=Math.hypot(x-31.5,y-31.5);if(d>30)continue;
      g.fillStyle=d>28?'#101018':d>25.5?'#f8f8f0':d>24?'#101018':x+y<64?a:b;g.fillRect(x,y,1,1);
      if(d<=24&&(x-24)**2/300+(y-16)**2/70<1){g.fillStyle='#ffffff38';g.fillRect(x,y,1,1)}
    }
    g.textAlign='center';const put=(text,x,y,font)=>{g.font=font+'px Jersey, monospace';g.fillStyle='#101018';for(const [i,j] of [[-1,0],[1,0],[0,-1],[0,1],[1,1]])g.fillText(text,x+i,y+j);g.fillStyle='#fff';g.fillText(text,x,y)};
    put(S.n.slice(0,3),32,36,24);put('#'+S.dex,32,49,13);
    return cards[sp]=k;
  }
  const drawn=n=>!!(window.SPRITES&&SPRITES[n]);
  const feet={};let probe;
  function foot(key,img){
    if(feet[key]!=null)return feet[key];
    const w=img.naturalWidth||img.width,h=img.naturalHeight||img.height;
    if(!w||!h)return .86;
    try{
      if(!probe)probe=document.createElement('canvas');
      probe.width=w;probe.height=h;const g=probe.getContext('2d',{willReadFrequently:true});
      g.clearRect(0,0,w,h);g.drawImage(img,0,0);const d=g.getImageData(0,0,w,h).data;
      for(let y=h-1;y>=0;y--)for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]>127)return feet[key]=(y+1)/h;
    }catch(e){}
    return feet[key]=.86;
  }
  function photo(key,onReady){
    let img=images[key];
    if(!img){img=images[key]=new Image();img.src=SPRITES[key]}
    if(img.complete&&img.naturalWidth)return img;
    if(onReady)img.addEventListener('load',onReady,{once:true});
    return null;
  }
  Creatures.draw=(c,sp,x,y,size,t=0,flip=false,back=false)=>{
    if(sp<1000)return own(c,sp,x,y,size,t,flip,back);
    const n=sp-1000,rear=back&&drawn(n+'-back'),key=rear?n+'-back':n;
    const img=drawn(n)?photo(key,()=>{if(c.canvas&&c.canvas.width<=200){c.clearRect(0,0,c.canvas.width,c.canvas.height);Creatures.draw(c,sp,x,y,size,t,flip,back)}}):null;
    const pic=img||card(sp),w=pic.naturalWidth||pic.width,h=pic.naturalHeight||pic.height,k=size/Math.max(w,h)*(img?1:.62);
    const lift=img&&size>=160?Math.round((.88-foot(key,img))*h*k):0;
    c.save();c.imageSmoothingEnabled=false;c.translate(Math.round(x),Math.round(y+lift+Math.sin(t*2.4)*size/90+(img?0:size*.1)));if((flip&&!back)||(back&&img&&!rear))c.scale(-1,1);
    c.drawImage(pic,-Math.round(w*k/2),-Math.round(h*k/2),Math.round(w*k),Math.round(h*k));c.restore();
  };

  /* Hierba alta. Cada zona lista rectángulos [x,y,ancho,alto]; el juego descarta lo que no se puede pisar. */
  const GRASS={town:[[5,20,6,3],[11,21,3,3],[2,8,4,5],[11,1,9,3],[29,16,5,3],[26,21,5,2]],fungi:[[1,1,34,23]],bronce:[[3,8,5,5],[13,19,6,3],[9,2,7,4],[19,3,4,4],[27,3,4,3]],prisma:[[2,2,8,6],[12,19,8,4],[26,4,8,5],[2,17,7,5]]};
  const BLADES={town:['#286828','#48a038','#a0d858'],bosque:['#184838','#287850','#60b068'],desierto:['#885020','#c88838','#f0d070'],fungi:['#183858','#207888','#60e0c8'],cielo:['#6878b8','#a8b8e8','#f8f8f8'],bronce:['#385028','#688838','#b8c058'],prisma:['#301868','#8030a8','#40e0f0']};
  function cells(place,ok){
    const out=new Set();
    for(const [x,y,w,h] of GRASS[place]||[])for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++){
      if(place==='fungi'&&(Math.floor(i/4)*7+Math.floor(j/4)*13)%5!==1)continue;
      if(ok(i,j))out.add(i+','+j);
    }
    return out;
  }
  function blade(c,place,x,y,t,front){
    const [d,m,l]=BLADES[place]||BLADES.town;
    // Dos matas por casilla, cada una con cinco hojas curvas; la de delante tapa los pies.
    for(const [ox,oy] of front?[[12,22]]:[[5,12],[18,14],[11,23]]){
      const s=Math.round(Math.sin(t*1.8+x*.13+y*.07+ox));
      for(const [a,h,b] of [[-5,6,-2],[5,6,2],[-3,9,-1],[3,9,1],[0,11,0]])for(let j=0;j<h;j++){
        const u=x+ox+a+Math.round(b*j/h*1.6)+(j>h*.6?s:0),v=y+oy-j;
        c.fillStyle=j<2?d:j>h-3?l:m;c.fillRect(u,v,j>h-3?1:2,1);c.fillStyle=d;c.fillRect(u-1,v,1,1);
      }
      c.fillStyle=d;c.fillRect(x+ox-6,y+oy,13,1);
    }
  }
  window.Dex={ZONES,NOTES,ZONE,rare,roll,drawn,GRASS,cells,blade,total:Object.keys(NOTES).length};
})();
