import type { Answer } from './questions.ts'

export const QUESTIONS_ES: Record<string, Answer> = {
  'how-long-does-it-take-to-get-to-mars': {
    q: '¿Cuánto se tarda en llegar a Marte?',
    short: 'Unos siete meses con los cohetes de hoy. Las misiones recientes tardaron entre seis meses y medio y diez meses.',
    body: [
      'Las naves no vuelan a Marte en línea recta. Avanzan por una trayectoria curva alrededor del Sol que se encuentra con Marte donde estará meses después. Perseverance, lanzada en julio de 2020, tardó poco menos de siete meses.',
      'Los dos planetas se alinean bien para el viaje solo una vez cada 26 meses, más o menos. Eso también fija la duración de una misión tripulada: los astronautas tendrían que esperar en Marte el siguiente buen momento para volver a casa, así que un viaje de ida y vuelta duraría de dos a tres años.',
      'Ir más rápido es posible, pero cuesta mucho más combustible, tanto para acelerar como para frenar al llegar.',
    ],
  },
  'how-far-is-the-moon': {
    q: '¿A qué distancia está la Luna?',
    short: 'De media, 384,400 km, unas 30 Tierras una al lado de otra. Su órbita es un óvalo, así que la distancia cambia cada día.',
    body: [
      'En su punto más cercano, la Luna puede acercarse hasta unos 356,500 km, y en el más lejano alcanza unos 406,700 km. Una Luna llena cerca del punto más cercano se llama a menudo superluna.',
      'La luz recorre esa distancia en unos 1.3 segundos. Los astronautas de Apollo tardaron unos tres días.',
      'La Luna también se aleja de nosotros poco a poco. Los rayos láser reflejados en espejos dejados en su superficie muestran que se aleja unos 3.8 cm al año.',
    ],
  },
  'how-long-does-sunlight-take-to-reach-earth': {
    q: '¿Cuánto tarda la luz del Sol en llegar a la Tierra?',
    short: 'Unos 8 minutos y 20 segundos. Siempre ves el Sol como era entonces, no como es ahora.',
    body: [
      'El Sol está a unos 150 millones de km, y la luz recorre 299,792 km cada segundo. Divide una cifra entre la otra y obtienes unos 499 segundos.',
      'El tiempo exacto cambia un poco a lo largo del año, porque la órbita de la Tierra es ligeramente ovalada. A principios de enero, cuando estamos más cerca, son unos 8 minutos 11 segundos. A principios de julio son unos 8 minutos 27 segundos.',
      'La energía en sí es mucho más antigua. Se produce en el núcleo del Sol y tarda muchos miles de años en abrirse camino hasta la superficie antes de partir hacia la Tierra.',
    ],
  },
  'why-is-space-dark': {
    q: '¿Por qué el espacio es oscuro si está lleno de estrellas?',
    short: 'Porque el universo tiene un comienzo. La luz de la mayor parte del universo no ha tenido tiempo de llegar hasta nosotros, y la luz más antigua se ha estirado hasta que nuestros ojos no pueden verla.',
    body: [
      'Si el universo fuera infinito, inmutable e infinitamente antiguo, cada línea de visión terminaría en una estrella y todo el cielo resplandecería. Ese enigma se conoce como la paradoja de Olbers.',
      'El universo tiene unos 13.8 mil millones de años, así que solo podemos ver la luz que partió desde entonces. Sencillamente no hay suficientes estrellas a nuestro alcance para llenar el cielo.',
      'Hay un resplandor en todas direcciones, eso sí: la luz que quedó del universo primitivo. La expansión la ha estirado hasta convertirla en microondas, así que es invisible para nosotros pero clara para el telescopio adecuado.',
      'Cerca de casa hay una razón más sencilla. El cielo de la Tierra es azul porque el aire dispersa la luz solar. Sin aire que la disperse, el cielo en la Luna es negro incluso de día.',
    ],
  },
  'is-there-gravity-in-space': {
    q: '¿Hay gravedad en el espacio?',
    short: 'Sí, en todas partes. Los astronautas flotan porque están cayendo alrededor de la Tierra, no porque falte la gravedad.',
    body: [
      'A la altura de la Estación Espacial Internacional, unos 400 km de altitud, la gravedad sigue siendo casi un 90% de lo intensa que es en el suelo.',
      'La estación y todos los que van en ella están cayendo todo el tiempo. También se mueven de lado a unos 7.7 km por segundo, así que, mientras caen, la superficie de la Tierra se curva debajo de ellos y nunca aterrizan. Al caer juntos, todo lo que hay dentro parece flotar.',
      'La gravedad se debilita con la distancia, pero nunca llega a cero. Mantiene a la Luna en órbita alrededor de la Tierra, a los planetas alrededor del Sol y al Sol en la Vía Láctea.',
    ],
  },
  'what-is-inside-a-black-hole': {
    q: '¿Qué hay dentro de un agujero negro?',
    short: 'Nadie lo sabe. Nada de lo que cruza el borde puede enviar una señal de vuelta, y nuestras teorías dejan de funcionar en el centro.',
    body: [
      'El borde de un agujero negro se llama horizonte de sucesos. No es una superficie sólida. Es la distancia a partir de la cual ni siquiera la luz puede escapar.',
      'La teoría de la gravedad de Einstein dice que todo lo que hay dentro debe acabar en un único punto de densidad infinita, la singularidad. La mayoría de los físicos lo toman como una señal de que la teoría está incompleta, no como la descripción de algo real. Una teoría que combine la gravedad con la física cuántica quizá dé algún día una respuesta mejor.',
      'Lo que sí podemos estudiar es el exterior: el gas caliente que brilla mientras cae en espiral, las estrellas que giran alrededor de algo invisible y las ondas en el espacio cuando se fusionan dos agujeros negros.',
    ],
  },
  'what-happens-if-you-fall-into-a-black-hole': {
    q: '¿Qué pasaría si cayeras en un agujero negro?',
    short: 'Depende de su tamaño. Uno pequeño te desgarraría antes de que llegaras al borde. Con uno gigante podrías cruzar el borde sin darte cuenta, pero nunca podrías volver.',
    body: [
      'El peligro es la diferencia de gravedad entre tus pies y tu cabeza. Cerca de un agujero negro unas cuantas veces más pesado que el Sol, esa diferencia te estiraría hasta convertirte en un hilo fino mucho antes del horizonte de sucesos. Los físicos realmente llaman a esto espaguetización.',
      'En el borde de un agujero negro supermasivo, como el del centro de la Vía Láctea, el estiramiento es suave. Atravesarías el borde a la deriva y no sentirías nada especial, y solo te estirarías más tarde, más adentro.',
      'Alguien que mirara desde lejos vería algo distinto: tu reloj ralentizándose, tu imagen cada vez más roja y más tenue, hasta que te desvanecieras de la vista justo fuera del horizonte.',
    ],
  },
  'how-old-is-the-universe': {
    q: '¿Qué edad tiene el universo?',
    short: 'Unos 13.8 mil millones de años. La mejor medición, del telescopio espacial Planck, es precisa con un margen de alrededor del 1%.',
    body: [
      'Planck cartografió la luz más antigua del universo, liberada unos 380,000 años después del Big Bang. El patrón de manchas más cálidas y más frías depende de qué está hecho el universo y de lo rápido que crece, y a partir de eso se puede calcular su edad.',
      'Otras pruebas coinciden. Las estrellas más antiguas que conocemos son un poco más jóvenes que esa edad, como deberían ser.',
      'Una pregunta sigue abierta. Las mediciones de galaxias cercanas sugieren que el universo se expande un poco más rápido de lo que implica el mapa de Planck. Los astrónomos intentan averiguar si eso apunta a un error o a una física nueva.',
    ],
  },
  'what-is-the-universe-expanding-into': {
    q: '¿Hacia dónde se expande el universo?',
    short: 'Por lo que sabemos, hacia nada. El propio espacio crece entre las galaxias; no necesita un lugar hacia el que crecer.',
    body: [
      'Sirve pensar en pasas en una masa que sube. Mientras la masa se hincha, cada pasa ve alejarse a todas las demás, y ninguna está en el centro. La comparación tiene un fallo: un pan tiene un borde y una cocina a su alrededor. Por lo que se puede saber, el universo no tiene ni lo uno ni lo otro.',
      'La expansión solo se impone a distancias muy grandes. Las galaxias, el Sistema Solar y tu cuerpo se mantienen unidos por fuerzas más fuertes y no crecen.',
      'Solo podemos ver una parte del universo, unos 46 mil millones de años luz en cada dirección. Lo que hay más allá probablemente sea más de lo mismo, pero no podemos comprobarlo.',
    ],
  },
  'is-there-life-on-other-planets': {
    q: '¿Hay vida en otros planetas?',
    short: 'Todavía no hemos encontrado vida. Pero apenas hemos empezado a buscar, y hay varios lugares prometedores.',
    body: [
      'En nuestro propio Sistema Solar, Marte tuvo ríos y lagos hace miles de millones de años, y los vehículos exploradores recogen rocas que podrían guardar rastros de microbios antiguos. La luna de Júpiter, Europa, y la luna de Saturno, Encélado, ocultan océanos salados bajo su hielo.',
      'Alrededor de otras estrellas se han confirmado más de 6,000 planetas. Unos pocos tienen más o menos el tamaño de la Tierra y están a una distancia de su estrella en la que el agua podría ser líquida. Telescopios como James Webb pueden buscar en el aire de algunos de ellos gases que la vida podría producir.',
      'Un gas por sí solo no demostraría nada, porque muchos tienen fuentes naturales. Las afirmaciones de vida necesitan varios tipos de pruebas, y hasta ahora ninguna ha pasado esa prueba.',
    ],
  },
  'why-is-pluto-not-a-planet': {
    q: '¿Por qué Plutón ya no es un planeta?',
    short: 'Porque comparte su región del espacio con muchos objetos parecidos. En 2006 los astrónomos acordaron que un planeta debe haber despejado su órbita, y Plutón no lo ha hecho.',
    body: [
      'La Unión Astronómica Internacional fijó tres condiciones. Un planeta debe orbitar el Sol, ser lo bastante pesado para haberse redondeado y haber despejado la zona alrededor de su órbita. Plutón cumple las dos primeras, así que se le llama planeta enano.',
      'La decisión llegó después de que se encontraran otros mundos más allá de Neptuno. Uno de ellos, Eris, tiene más masa que Plutón. O la lista de planetas tenía que crecer, quizá por docenas, o había que aclarar la definición.',
      'No todo el mundo está de acuerdo, y algunos científicos planetarios prefieren una definición basada solo en el propio objeto. Plutón no ha cambiado en ningún caso: New Horizons encontró allí montañas de hielo y un glaciar en forma de corazón en 2015.',
    ],
  },
  'why-do-we-see-only-one-side-of-the-moon': {
    q: '¿Por qué solo vemos una cara de la Luna?',
    short: 'Porque la Luna gira una vez en exactamente el mismo tiempo que tarda en dar la vuelta a la Tierra, así que la misma cara siempre apunta hacia nosotros.',
    body: [
      'Esto no es casualidad. La gravedad de la Tierra tira un poco más fuerte del lado cercano de la Luna que del lado lejano. Con el tiempo, ese tirón frenó el giro de la Luna hasta que el giro y la órbita coincidieron. La mayoría de las lunas grandes del Sistema Solar están acopladas a sus planetas de la misma manera.',
      'El lado lejano no es el lado oscuro. Recibe la misma cantidad de luz solar: en Luna nueva, cuando no vemos nada, el lado lejano está completamente iluminado.',
      'La Luna también parece balancearse un poco mientras da la vuelta, así que con el tiempo llegamos a ver alrededor del 59% de su superficie. El resto se vio por primera vez en 1959, en imágenes de la sonda soviética Luna 3.',
    ],
  },
  'what-is-the-closest-star-to-earth': {
    q: '¿Cuál es la estrella más cercana a la Tierra?',
    short: 'El Sol. Después viene Próxima Centauri, a unos 4.24 años luz, demasiado débil para verla sin telescopio.',
    body: [
      'Próxima Centauri es una estrella roja, pequeña y fría. Pertenece a un grupo de tres: las otras dos, Alfa Centauri A y B, están a unos 4.4 años luz y a simple vista parecen una sola estrella brillante en el cielo austral.',
      'Al menos un planeta orbita Próxima. Tiene una masa parecida a la de la Tierra y recibe una cantidad similar de calor, pero su estrella suele producir fulguraciones, lo que puede hacer difícil la vida allí.',
      'Lo de cerca es relativo. Voyager 1, uno de los objetos más rápidos jamás enviados, necesitaría más de 70,000 años para cubrir esa distancia.',
    ],
  },
  'how-many-planets-are-there': {
    q: '¿Cuántos planetas hay?',
    short: 'Ocho en nuestro Sistema Solar, y más de 6,000 confirmados alrededor de otras estrellas. Solo en nuestra galaxia probablemente hay más planetas que estrellas.',
    body: [
      'Los ocho, en orden desde el Sol, son Mercurio, Venus, la Tierra, Marte, Júpiter, Saturno, Urano y Neptuno. Otros cinco mundos están reconocidos oficialmente como planetas enanos: Ceres, Plutón, Haumea, Makemake y Eris.',
      'La mayoría de los planetas alrededor de otras estrellas se encontraron observando cómo una estrella se oscurece un poco cuando un planeta pasa por delante. El método solo funciona cuando la órbita queda de canto respecto a nosotros, así que por cada planeta encontrado hay muchos más que se nos escapan.',
      'Teniendo eso en cuenta, los astrónomos estiman que la Vía Láctea alberga al menos 100 mil millones de planetas. Es una estimación a partir de muestras, no un recuento.',
    ],
  },
  'why-is-mars-red': {
    q: '¿Por qué Marte es rojo?',
    short: 'Su polvo está lleno de óxido. El hierro de las rocas se ha combinado con oxígeno, y el viento esparce el fino polvo rojo por todo el planeta.',
    body: [
      'La capa roja es fina en muchos lugares. Donde los vehículos exploradores han perforado unos pocos centímetros, la roca suele ser gris o azulada.',
      'Cómo se oxidó el hierro todavía se está estudiando. Probablemente intervino el agua, ya que Marte tuvo ríos y lagos en su juventud, pero las reacciones lentas con el aire tenue también pueden haber tenido un papel.',
      'El polvo en el aire también colorea el cielo, que de día tiene un tono caramelo. Alrededor de la puesta de sol, la zona cercana al Sol se vuelve azul, lo contrario de lo que ocurre en la Tierra.',
    ],
  },
  'what-is-a-light-year': {
    q: '¿Qué es un año luz y cuánto mide?',
    short: 'Es una distancia, no un tiempo: la distancia que recorre la luz en un año, unos 9.46 billones de km.',
    body: [
      'La luz se mueve exactamente a 299,792.458 km por segundo. Multiplica eso por el número de segundos de un año y obtienes 9.46 millones de millones de kilómetros.',
      'La unidad mantiene las cifras manejables. La estrella más cercana después del Sol está a 4.24 años luz, la Vía Láctea mide unos 100,000 años luz de diámetro y la galaxia de Andrómeda está a unos 2.5 millones de años luz.',
      'También te dice qué edad tiene lo que ves. Vemos Andrómeda como era hace 2.5 millones de años, antes de que hubiera personas como nosotros.',
    ],
  },
  'when-will-the-sun-die': {
    q: '¿Cuándo morirá el Sol?',
    short: 'Dentro de unos 5 mil millones de años se le acabará el hidrógeno del núcleo. La Tierra se volverá demasiado caliente para la vida mucho antes.',
    body: [
      'El Sol tiene unos 4.6 mil millones de años y está más o menos a mitad de su vida estable. Cuando se agote el hidrógeno de su núcleo, se hinchará hasta convertirse en una gigante roja, y probablemente se tragará Mercurio y Venus y quizá la Tierra.',
      'No explotará, porque es demasiado ligero para eso. Se desprenderá de sus capas externas como una nube brillante y dejará una enana blanca, más o menos del tamaño de la Tierra, que se enfriará durante miles de millones de años.',
      'El Sol se va volviendo más brillante poco a poco todo el tiempo. Dentro de algo así como mil millones de años se espera que esté lo bastante caliente como para secar nuestros océanos.',
    ],
  },
  'is-there-sound-in-space': {
    q: '¿Se puede oír el sonido en el espacio?',
    short: 'No. El sonido necesita algo a través de lo cual viajar, y el espacio está casi vacío. Las explosiones en el espacio serían silenciosas.',
    body: [
      'El sonido es una onda que pasa de una partícula a la siguiente. Entre los planetas solo hay unas pocas partículas en cada centímetro cúbico, demasiado pocas para transportar nada que un oído pudiera captar.',
      'Los astronautas fuera de la estación hablan por radio, porque las ondas de radio, como la luz, no necesitan aire. Si dos astronautas juntaran los cascos, podrían oírse directamente a través del material.',
      'Los «sonidos del espacio» que se encuentran en internet suelen ser otras señales convertidas en sonido, como ondas de radio o cambios de brillo. NASA también ha elevado el tono de ondas de presión reales en el gas caliente del cúmulo de galaxias de Perseo, que son demasiado graves para que las oigamos.',
    ],
  },
  'where-does-space-begin': {
    q: '¿Dónde empieza el espacio?',
    short: 'No hay un borde nítido. La línea más usada está a 100 km sobre el nivel del mar y se llama línea de Kármán. Estados Unidos suele usar 80 km.',
    body: [
      'El aire se vuelve más tenue con la altura, pero nunca llega a desaparecer del todo. La cifra de 100 km es un número redondo para la región donde el aire se vuelve demasiado tenue para que las alas sostengan un avión.',
      'Como comparación, los aviones de pasajeros vuelan a unos 11 km, y la Estación Espacial Internacional da vueltas a unos 400 km. Allí arriba todavía encuentra bastante aire para frenarla, así que hay que empujarla de nuevo hacia arriba de vez en cuando.',
      'Si pudieras conducir hacia arriba en línea recta a velocidad de autopista, estarías en el espacio en aproximadamente una hora.',
    ],
  },
  'why-is-venus-hotter-than-mercury': {
    q: '¿Por qué Venus es más caliente que Mercurio?',
    short: 'Su aire espeso atrapa el calor. Venus está a unos 465 °C de día y de noche, más caliente que Mercurio aunque está casi el doble de lejos del Sol.',
    body: [
      'La atmósfera de Venus es más de un 90% dióxido de carbono y ejerce una presión unas 92 veces mayor que la nuestra. La luz solar que llega al suelo se convierte en calor, y el gas impide que la mayor parte de ese calor escape. Es el efecto invernadero en su forma más extrema.',
      'Mercurio casi no tiene aire, así que nada retiene el calor. Su superficie alcanza unos 430 °C de día y baja a unos −180 °C de noche.',
      'Venus pudo haber sido más templada en otro tiempo. Los científicos la estudian en parte para entender cómo un planeta tan parecido a la Tierra en tamaño acabó siendo tan distinto.',
    ],
  },
  'what-causes-the-northern-lights': {
    q: '¿Qué causa las auroras boreales?',
    short: 'Partículas guiadas por el campo magnético de la Tierra chocan con gases en lo alto del aire y los hacen brillar. La energía viene del Sol.',
    body: [
      'El Sol envía un flujo constante de partículas cargadas, el viento solar. El campo magnético de la Tierra desvía la mayor parte, pero almacena parte de su energía y envía electrones a toda velocidad hacia las zonas alrededor de los polos.',
      'El color depende del gas y de la altura. El oxígeno da verde a unos 100 a 150 km y rojo más arriba. El nitrógeno da azul y púrpura.',
      'Lo mismo ocurre en el sur. Las luces se ven con más frecuencia entre unos 65 y 70 grados de latitud magnética, por ejemplo en el norte de Noruega, Islandia y Alaska. Tras una tormenta solar fuerte pueden verse mucho más cerca del ecuador.',
    ],
  },
  'how-many-stars-are-there': {
    q: '¿Cuántas estrellas hay en el cielo?',
    short: 'Puedes ver hasta unas 4,500 a la vez desde un lugar muy oscuro. La Vía Láctea tiene de 100 a 400 mil millones, y el universo muchas más de las que nadie puede contar.',
    body: [
      'Unas 9,000 estrellas son lo bastante brillantes para verse sin telescopio, pero la mitad siempre está bajo tu horizonte. Desde una ciudad quizá veas solo unas pocas docenas.',
      'Contar las de la Vía Láctea es difícil, porque el polvo oculta gran parte de ella y la mayoría de las estrellas son pequeñas y débiles. El telescopio espacial Gaia ha medido casi dos mil millones, alrededor del 1% del total.',
      'Más allá de nuestra galaxia hay al menos cientos de miles de millones más. Las estimaciones del número de estrellas en el universo observable llegan a unos 10²² a 10²⁴, un uno seguido de 22 a 24 ceros.',
    ],
  },
  'do-you-age-slower-in-space': {
    q: '¿Se envejece más despacio en el espacio?',
    short: 'Sí, pero muy poco. Tras seis meses en la estación espacial, los astronautas son unos 0.005 segundos más jóvenes que si se hubieran quedado en casa.',
    body: [
      'Dos efectos tiran en sentidos opuestos. La estación se mueve a unos 7.7 km por segundo, y los relojes en movimiento van más lentos. También está más alta, donde la gravedad es un poco más débil y los relojes van un poco más rápido. A esta altura, gana la velocidad.',
      'Para la navegación por satélite ocurre al revés. Esos satélites están mucho más altos, así que sus relojes se adelantan unas 38 millonésimas de segundo al día. El sistema lo corrige, o las posiciones se desviarían kilómetros.',
      'El cuerpo es otra cuestión. La ingravidez debilita músculos y huesos y cambia los ojos y el flujo sanguíneo, así que en algunos sentidos una estancia larga se siente como envejecer más rápido. La mayor parte se recupera después del regreso.',
    ],
  },
  'why-does-the-moon-turn-red': {
    q: '¿Por qué la Luna se pone roja durante un eclipse?',
    short: 'Porque la única luz solar que le llega ha atravesado el aire de la Tierra, que deja pasar la luz roja y dispersa la azul.',
    body: [
      'En un eclipse lunar total, la Tierra se sitúa exactamente entre el Sol y la Luna. La luz solar directa queda bloqueada, pero un anillo de aire alrededor de la Tierra desvía algo de luz hacia la sombra. Es el resplandor de todos los amaneceres y atardeceres de la Tierra a la vez.',
      'Lo roja que se pone la Luna depende de nuestro aire. Tras una gran erupción volcánica, o con mucho polvo en el ambiente, puede volverse muy oscura.',
      'No hay un eclipse cada mes, porque la órbita de la Luna está inclinada unos cinco grados. Normalmente la Luna llena pasa por encima o por debajo de la sombra de la Tierra.',
    ],
  },
  'how-hot-is-the-sun': {
    q: '¿Qué temperatura tiene el Sol?',
    short: 'Unos 5,500 °C en la superficie que vemos, y unos 15 millones de °C en el centro.',
    body: [
      'El centro está tan caliente y denso que el hidrógeno se convierte en helio. Esta fusión es lo que alimenta al Sol. Convierte unos cuatro millones de toneladas de materia en energía cada segundo.',
      'De camino hacia fuera, la temperatura baja de forma constante hasta llegar a la superficie visible. Las manchas solares oscuras son zonas unos 1,500 °C más frías que su entorno. Solo parecen negras por contraste.',
      'Luego viene un enigma. La atmósfera exterior tenue, la corona, está mucho más caliente que la superficie, a entre uno y tres millones de grados. El campo magnético del Sol debe llevar la energía hasta allí, pero todavía se está averiguando cómo ocurre exactamente.',
    ],
  },
  'how-many-moons-does-each-planet-have': {
    q: '¿Cuántas lunas tiene cada planeta?',
    short: 'Mercurio y Venus no tienen ninguna, la Tierra tiene 1 y Marte 2. Saturno va a la cabeza con más de 290 conocidas, y Júpiter tiene más de 110.',
    body: [
      'Urano tiene 29 y Neptuno 16. Los totales de los planetas gigantes no dejan de cambiar, porque los telescopios encuentran lunas cada vez más pequeñas. Estas cifras son de 2026, y solo las de Saturno se han duplicado en unos pocos años.',
      'La mayoría de esas lunas nuevas miden solo unos pocos kilómetros de ancho. Probablemente son asteroides o cometas capturados hace mucho tiempo, o trozos de lunas más grandes que se rompieron.',
      'Solo siete lunas son realmente grandes: la nuestra, Ío, Europa, Ganímedes y Calisto de Júpiter, Titán de Saturno y Tritón de Neptuno. Ganímedes y Titán son más anchos que el planeta Mercurio.',
    ],
  },
  'what-if-the-sun-disappeared': {
    q: '¿Qué pasaría si el Sol desapareciera?',
    short: 'Durante unos 8 minutos, nada. Luego el cielo se oscurecería y la Tierra saldría disparada en línea recta.',
    body: [
      'Ni la luz ni la gravedad viajan más rápido que la luz. Seguiríamos viendo el Sol, y dando vueltas a su alrededor, hasta que nos llegara la noticia.',
      'Después empezaría el frío. En aproximadamente una semana, la temperatura media en la superficie bajaría por debajo del punto de congelación, y en un año más o menos mucho más abajo. Los océanos se congelarían desde arriba, pero el hielo mantendría el agua profunda líquida durante muchísimo tiempo.',
      'Las plantas dejarían de crecer al instante. Parte de la vida podría continuar durante eras alrededor de fuentes termales en el fondo del mar, que funcionan con el propio calor de la Tierra. Por suerte, las estrellas no desaparecen sin más: esto es solo un experimento mental.',
    ],
  },
  'can-humans-live-on-mars': {
    q: '¿Pueden los humanos vivir en Marte?',
    short: 'No sin llevar todo lo que necesitan. El aire no se puede respirar, el frío es extremo y hay poca protección frente a la radiación.',
    body: [
      'El aire es alrededor de un 95% dióxido de carbono, y su presión es inferior al 1% de la nuestra. Sin un traje de presión perderías el conocimiento en segundos. La temperatura media es de unos −65 °C.',
      'Marte no tiene un campo magnético global y hay poco aire encima, así que llega más radiación al suelo. Las personas probablemente vivirían bajo una capa gruesa de suelo, o en túneles de lava naturales.',
      'También hay buenas noticias. Marte tiene mucho hielo de agua, un día solo 37 minutos más largo que el nuestro, y dióxido de carbono del que se puede obtener oxígeno. El vehículo explorador Perseverance ya lo ha hecho a pequeña escala. Nadie sabe todavía cómo aguanta el cuerpo años al 38% de la gravedad de la Tierra.',
    ],
  },
  'how-big-is-the-universe': {
    q: '¿Qué tamaño tiene el universo?',
    short: 'La parte que podemos ver mide unos 93 mil millones de años luz de diámetro. El conjunto puede ser mucho mayor, o incluso infinito.',
    body: [
      'Eso suena imposible para un universo de 13.8 mil millones de años. Pero el espacio ha seguido expandiéndose mientras la luz viajaba. Las regiones cuya luz más antigua nos llega hoy están ahora a unos 46 mil millones de años luz en cada dirección.',
      'Estamos en el centro solo de lo que podemos ver, igual que tú estás en el centro de tu propio horizonte en el mar. Alguien en una galaxia lejana estaría en el centro de una vista distinta.',
      'Más allá de ese borde casi con toda seguridad hay más. Las mediciones muestran que el espacio es plano, o casi, lo que encaja con un universo que sigue para siempre. Pero que sea plano no lo demuestra.',
    ],
  },
  'why-do-stars-twinkle': {
    q: '¿Por qué titilan las estrellas?',
    short: 'Porque su luz atraviesa aire en movimiento. Bolsas de aire más cálido y más frío la desvían de un lado a otro, muchas veces por segundo.',
    body: [
      'Una estrella está tan lejos que es solo un punto de luz. El menor desvío mueve el punto entero o cambia su brillo, y lo vemos como un parpadeo. Cerca del horizonte la luz cruza más aire, así que allí las estrellas titilan más e incluso pueden destellar en rojo y azul.',
      'Los planetas casi no titilan. Están mucho más cerca, así que a través de un telescopio son discos pequeños. La luz de distintas partes del disco parpadea en momentos distintos y se iguala. Es una forma práctica de distinguir unos de otros.',
      'Para los astrónomos el titileo es una molestia, porque emborrona las imágenes. Por eso los observatorios se construyen en montañas altas, por eso algunos telescopios cambian la forma de sus espejos cientos de veces por segundo para anularlo, y por eso otros se envían al espacio.',
    ],
  },
  'what-is-the-biggest-star': {
    q: '¿Cuál es la estrella más grande?',
    short: 'Entre las más anchas conocidas están las supergigantes rojas como UY Scuti y Stephenson 2-18, mucho más de 1,000 veces más anchas que el Sol. Sus tamaños exactos son inciertos.',
    body: [
      'Puesta en el lugar del Sol, una estrella así se tragaría Mercurio, Venus, la Tierra y Marte, y llegaría más o menos hasta la órbita de Júpiter o más allá.',
      'No hay un ganador claro, por dos razones. Las distancias a estas estrellas son difíciles de medir, y sus capas externas son tan tenues que no tienen un borde nítido. Las nuevas mediciones cambian el orden con regularidad.',
      'Las estrellas más anchas no son las más pesadas. La más masiva conocida, R136a1, tiene alrededor de 200 veces la masa del Sol, pero solo unos 40 veces su anchura. Es muy caliente y azul, y vivirá solo unos pocos millones de años.',
    ],
  },
  'how-fast-is-earth-moving': {
    q: '¿A qué velocidad se mueve la Tierra?',
    short: 'Alrededor del Sol, unos 30 km cada segundo, o 107,000 km/h. La Tierra también gira a velocidades de hasta 1,670 km/h.',
    body: [
      'El giro es más rápido en el ecuador y se anula en los polos. A la latitud de El Cairo es de unos 1,450 km/h, y en Londres de unos 1,040 km/h.',
      'El Sistema Solar también se mueve. Da vueltas al centro de la Vía Láctea a unos 220 a 240 km cada segundo, y aun así necesita alrededor de 230 millones de años para dar una vuelta.',
      'No sentimos nada de esto porque el movimiento es suave, y el suelo, el aire y todo lo que nos rodea lo comparten. Solo notas los cambios de velocidad, como en un avión que va tranquilo en vuelo pero no al despegar.',
    ],
  },
}
