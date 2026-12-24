import type { ReferenceText } from './types.ts'

export const COPY_ES: Record<string, ReferenceText> = {
  'solar-system': {
    title: 'El Sistema Solar',
    kind: 'El Sol y todo lo que gira a su alrededor',
    summary:
      'El Sistema Solar es una estrella, ocho planetas, cientos de lunas e incontables trozos más pequeños de roca y hielo, todos sujetos por la gravedad del Sol. Casi todo es espacio vacío.',
    sections: [
      {
        title: 'De dónde vino',
        body: [
          'Hace unos 4,6 mil millones de años, una parte de una nube de gas y polvo se desplomó sobre sí misma. La mayor parte se convirtió en el Sol. El resto se aplanó en un disco giratorio, donde los granos se pegaron y crecieron hasta formar planetas. Por eso todos los planetas giran en el mismo sentido, casi en el mismo plano.',
        ],
      },
      {
        title: 'Roca por dentro, gigantes por fuera',
        body: [
          'Cerca del Sol joven hacía demasiado calor para el hielo, así que los planetas de allí son pequeños y están hechos de roca y metal. Más lejos el hielo abundaba, y los núcleos crecieron lo bastante para atraer gas: Júpiter y Saturno, luego Urano y Neptuno.',
        ],
      },
      {
        title: 'Los cuerpos pequeños',
        body: [
          'Los restos rocosos llenan el cinturón de asteroides entre Marte y Júpiter, aunque todos juntos pesan solo cerca del 3% de nuestra Luna. Más allá de Neptuno está el cinturón de Kuiper, con Plutón y miles de mundos helados. Mucho más lejos, una enorme cáscara de cometas llamada nube de Oort probablemente rodea todo.',
        ],
      },
      {
        title: 'Dónde termina',
        body: [
          'Depende de lo que se cuente. La órbita de Neptuno está 30 veces más lejos del Sol que la Tierra. El viento solar cede el paso al gas entre las estrellas a unas 120 veces, y Voyager 1 cruzó ese límite en 2012. La gravedad del Sol todavía retiene cometas quizá a un año luz o más.',
        ],
      },
    ],
    maths: [
      'La tercera ley de Kepler los une a todos: el cuadrado del año es igual al cubo de la distancia, en años terrestres y distancias terrestres. Para Júpiter, 5.20³ = 140.6 y 11.86² = 140.7.',
      'Si el Sol midiera un metro de ancho, la Tierra sería una cuenta de 9 mm a 108 metros, Júpiter una bola de 10 cm a 560 metros, y Neptuno estaría a 3.2 km.',
    ],
    measured: [
      'Las posiciones y las masas de los planetas, con precisión suficiente para guiar naves espaciales.',
      'El borde del viento solar, por Voyager 1 y 2.',
    ],
    inferred: [
      'Cómo se formó, a partir de meteoritos, modelos y discos vistos alrededor de estrellas jóvenes.',
      'La nube de Oort, a partir de las órbitas de cometas que llegan desde muy lejos. Nadie la ha visto.',
    ],
    open: [
      'Si un noveno planeta gira mucho más allá de Neptuno. Algunos ven indicios en las órbitas de cuerpos pequeños; otros piensan que esos indicios vienen de hacia dónde miramos.',
      'Cuánto se desplazaron los planetas gigantes al principio.',
    ],
  },
  sun: {
    title: 'El Sol',
    kind: 'Estrella, tipo G2 V',
    summary:
      'El Sol es una estrella corriente junto a la que nos ha tocado vivir. Contiene el 99,8% de toda la masa del Sistema Solar y lleva unos 4,6 mil millones de años convirtiendo hidrógeno en helio.',
    sections: [
      {
        title: 'Por qué brilla',
        body: [
          'En el núcleo, el peso de todo lo que hay encima aprieta el hidrógeno hasta que sus núcleos se unen y forman helio. Cada segundo, unos cuatro millones de toneladas de materia se convierten en energía.',
          'Esa energía tarda muchísimo en salir, dispersada una y otra vez por el gas denso: las estimaciones habituales hablan de decenas de miles de años o más. Desde la superficie, la luz llega a la Tierra en 8 minutos y 20 segundos.',
        ],
      },
      {
        title: 'Manchas, fulguraciones y el ciclo de 11 años',
        body: [
          'Las manchas solares son lugares donde campos magnéticos fuertes retienen el calor que sube desde abajo. Están a unos 4.000 K y se ven oscuras solo porque lo que las rodea está más caliente. Su número sube y baja en un ciclo de unos 11 años.',
          'Cuando campos magnéticos retorcidos se reordenan de golpe, liberan fulguraciones y lanzan nubes de gas. Si apuntan a la Tierra, provocan auroras y pueden perturbar satélites y redes eléctricas.',
        ],
      },
      {
        title: 'Cómo terminará',
        body: [
          'El Sol está más o menos a mitad de su vida. Dentro de unos cinco mil millones de años se agotará el hidrógeno de su núcleo, se hinchará hasta convertirse en una gigante roja, perderá sus capas externas y dejará una enana blanca del tamaño de la Tierra. Es demasiado ligero para explotar como supernova o convertirse en un agujero negro.',
        ],
      },
    ],
    maths: [
      'Energía a partir de la masa: E = mc². La potencia del Sol, 3.828 × 10²⁶ W, dividida por c² da 4.26 × 10⁹ kg, o unas 4.3 millones de toneladas, cada segundo.',
      'Su temperatura superficial se deduce de su potencia y su tamaño: L = 4πR²σT⁴ da T = 5,772 K.',
    ],
    measured: [
      'Su tamaño, distancia, potencia luminosa y temperatura superficial.',
      'Ondas que cruzan su superficie, y los neutrinos que salen directamente de la fusión en su núcleo.',
    ],
    inferred: [
      'La temperatura y la densidad en el interior, a partir de modelos que coinciden con esas ondas y esos neutrinos.',
      'Su edad, a partir de los sólidos más antiguos de los meteoritos: 4.57 mil millones de años.',
    ],
    open: [
      'Por qué la atmósfera exterior, la corona, supera el millón de grados cuando la superficie de debajo está por debajo de seis mil.',
      'Qué fija la intensidad de cada ciclo de 11 años.',
    ],
  },
  mercury: {
    title: 'Mercurio',
    kind: 'Planeta rocoso',
    summary:
      'Mercurio es el planeta más pequeño y el más cercano al Sol. Casi no tiene aire, así que sus días son lo bastante calientes para fundir plomo y sus noches son más frías que cualquier lugar de la Tierra.',
    sections: [
      {
        title: 'Un día más largo que un año',
        body: [
          'Mercurio da tres vueltas sobre sí mismo por cada dos vueltas alrededor del Sol. Juntos, esos dos movimientos hacen que un día allí, de mediodía a mediodía, dure 176 días terrestres: dos de sus propios años.',
        ],
      },
      {
        title: 'Fuego y hielo',
        body: [
          'El suelo iluminado llega a unos 430 °C, y de noche baja a unos −180 °C, porque no hay atmósfera que reparta el calor. Aun así, algunos cráteres cerca de los polos nunca ven el Sol, y el radar y la nave MESSENGER encontraron hielo de agua en ellos.',
        ],
      },
      {
        title: 'Un planeta que se encoge, con un núcleo gigante',
        body: [
          'Un núcleo sobre todo de hierro ocupa cerca del 85% del radio de Mercurio. Al enfriarse, el planeta entero se encogió, y la corteza se agrietó en acantilados de cientos de kilómetros de largo.',
        ],
      },
      {
        title: 'Quién ha estado allí',
        body: [
          'Mariner 10 pasó cerca en 1974 y 1975, y MESSENGER lo orbitó de 2011 a 2015. La misión europea y japonesa BepiColombo entró en órbita el 21 de noviembre de 2026; se prevé que su ciencia empiece en 2027.',
        ],
      },
    ],
    maths: [
      'El día se deduce de los dos periodos: 1 ÷ (1 ÷ 58.65 − 1 ÷ 87.97) = 176 días.',
      'Su órbita es la más alargada de todos los planetas (excentricidad 0.206), así que la luz solar es más del doble de intensa en el punto más cercano que en el más lejano.',
    ],
    measured: ['Su tamaño, masa, superficie, campo magnético y el hielo, vistos por radar y por MESSENGER.'],
    inferred: ['El tamaño del núcleo, a partir de cómo se bambolea el planeta y de cómo atrae a las naves.'],
    open: [
      'Por qué tiene tanto hierro: un choque gigante pudo arrancarle la roca, o el material cerca del Sol joven pudo ser rico en metal.',
    ],
  },
  venus: {
    title: 'Venus',
    kind: 'Planeta rocoso',
    summary:
      'Venus tiene casi el mismo tamaño que la Tierra y es el planeta más caliente de todos. Su espeso aire de dióxido de carbono atrapa tan bien el calor que el suelo se mantiene a unos 464 °C, de día y de noche.',
    sections: [
      {
        title: 'Por qué está más caliente que Mercurio',
        body: [
          'Venus está casi el doble de lejos del Sol que Mercurio, y sus nubes brillantes devuelven la mayor parte de la luz solar. Pero lo que entra casi no puede salir: el aire es un 96,5% de dióxido de carbono y presiona con 92 veces el peso del nuestro. Es el efecto invernadero más fuerte que conocemos en un planeta con superficie.',
        ],
      },
      {
        title: 'El día que va al revés',
        body: [
          'Venus gira al contrario que la mayoría de los planetas, y muy despacio: una vuelta en 243 días terrestres. Allí el Sol sale por el oeste, y un día completo dura 117 días terrestres. Las nubes altas, en cambio, recorren el planeta en unos cuatro días.',
        ],
      },
      {
        title: 'Bajo las nubes',
        body: [
          'Las nubes son gotas de ácido sulfúrico y nunca se abren. El radar las atraviesa: el orbitador Magallanes encontró volcanes, llanuras de lava y pocos cráteres, así que la superficie debe de ser joven, quizá de unos cientos de millones de años. Imágenes antiguas de Magallanes también muestran una chimenea volcánica que cambió de forma en cuestión de meses en 1991.',
        ],
      },
      {
        title: 'Quién ha estado allí',
        body: [
          'Los módulos soviéticos Venera enviaron las únicas fotos desde el suelo, entre 1975 y 1982. Ninguno duró mucho más de dos horas.',
        ],
      },
    ],
    maths: [
      'Sin su atmósfera, un planeta a esa distancia que reflejara tanta luz como Venus se estabilizaría cerca de −40 °C. Los otros 500 grados son el efecto invernadero.',
      'Un día solar: 1 ÷ (1 ÷ 243 + 1 ÷ 224.7) = 117 días. Los periodos se suman porque gira al revés.',
    ],
    measured: [
      'La temperatura y la presión, por módulos de aterrizaje en la superficie.',
      'La forma del terreno, por radar desde la órbita.',
    ],
    inferred: [
      'La edad de la superficie, a partir del número de cráteres.',
      'Que hoy hay volcanes activos, a partir de cambios en imágenes de radar antiguas.',
    ],
    open: ['Si Venus tuvo alguna vez océanos y, si los tuvo, cuándo los perdió.', 'Por qué gira al revés.'],
  },
  earth: {
    title: 'La Tierra',
    kind: 'Planeta rocoso',
    summary:
      'La Tierra es el mayor de los planetas rocosos y el único lugar donde sabemos que hay vida. Los mares cubren cerca del 71% y su superficie se renueva sin cesar por el movimiento de las placas.',
    sections: [
      {
        title: 'Qué la hace habitable',
        body: [
          'La presión del aire y la temperatura permiten que el agua se mantenga líquida en la superficie, y así ha sido durante la mayor parte de la historia de la Tierra. Un efecto invernadero natural ayuda: sin él, la media sería de unos −18 °C en lugar de +15 °C.',
        ],
      },
      {
        title: 'Un planeta que se rehace',
        body: [
          'La corteza está rota en placas que se mueven unos pocos centímetros al año. Levantan montañas, abren océanos y llevan carbono hacia el interior y hacia fuera, lo que estabiliza el clima a lo largo de millones de años. No se conoce ningún otro planeta que las tenga.',
        ],
      },
      {
        title: 'Un escudo magnético',
        body: [
          'El hierro líquido que se mueve en el núcleo externo crea un campo magnético que desvía la mayor parte del viento solar. Donde las partículas llegan al aire alto cerca de los polos, lo hacen brillar: la aurora.',
        ],
      },
      {
        title: 'Por qué hay estaciones',
        body: [
          'El eje está inclinado 23,4°, así que cada mitad de la Tierra se inclina hacia el Sol durante una parte del año. La distancia no es la causa: la Tierra está más cerca del Sol a principios de enero, en pleno invierno del hemisferio norte.',
        ],
      },
    ],
    maths: [
      'La Tierra se mueve alrededor del Sol a 2π × 149.6 millones de km ÷ 365.25 días = 29.8 km/s.',
      'La temperatura sin efecto invernadero sale de equilibrar la luz solar que entra y el calor que sale: 255 K, o −18 °C, si se refleja el 30% de la luz.',
    ],
    measured: [
      'Su forma, masa y movimiento, con mucha precisión.',
      'El interior, mediante ondas de terremotos que se doblan y rebotan en él.',
    ],
    inferred: ['Su edad, a partir de la datación radiactiva de meteoritos y de los minerales más antiguos.'],
    open: [
      'Cómo y dónde empezó la vida.',
      'De dónde vino su agua: sobre todo de la roca con la que se formó, de asteroides, o de ambos.',
    ],
  },
  moon: {
    title: 'La Luna',
    kind: 'Satélite natural de la Tierra',
    summary:
      'La Luna es el único otro mundo por el que han caminado personas. Mide cerca de un cuarto del ancho de la Tierra, nos muestra siempre la misma cara y provoca la mayor parte de nuestras mareas.',
    sections: [
      {
        title: 'De dónde vino',
        body: [
          'La idea principal es que un cuerpo del tamaño de Marte chocó con la Tierra joven hace unos 4,5 mil millones de años, y la Luna se formó a partir de los restos. Las rocas de Apolo encajan bien con esto: se parecen mucho al manto terrestre, pero quedaron secas por un calor enorme.',
        ],
      },
      {
        title: 'Dos caras',
        body: [
          'Las manchas oscuras son llanuras de lava que se enfriaron hace más de mil millones de años; las zonas claras son más antiguas y están llenas de cráteres. La cara oculta casi no tiene llanuras oscuras, porque su corteza es más gruesa. No es un «lado oscuro»: recibe tanta luz solar como la nuestra.',
        ],
      },
      {
        title: 'Mareas y una despedida lenta',
        body: [
          'La atracción de la Luna levanta abultamientos en el mar, y la Tierra gira por debajo de ellos. El mismo efecto frena la rotación terrestre y aleja la Luna 3,8 cm al año, medido con espejos que dejaron los astronautas.',
        ],
      },
      {
        title: 'Volver',
        body: [
          'Doce personas caminaron allí entre 1969 y 1972. Desde entonces varios países han posado robots, con especial interés en el polo sur, donde cráteres en sombra guardan hielo de agua.',
        ],
      },
    ],
    maths: [
      'Las mareas disminuyen con el cubo de la distancia. Por eso la Luna, pequeña y cercana, levanta mareas unas dos veces más altas que el Sol, enorme y lejano.',
      'La Luna da una vuelta en 27.3 días, pero entre lunas llenas pasan 29.5 días, porque la Tierra ha avanzado alrededor del Sol.',
    ],
    measured: [
      'La distancia, con precisión de centímetros, por láser.',
      'La edad y la composición de 382 kg de roca que trajo Apolo.',
    ],
    inferred: ['El gran impacto, a partir de las rocas, del pequeño núcleo de hierro y de modelos por ordenador.'],
    open: [
      'Qué chocó exactamente con la Tierra, y por qué la roca de la Luna y la de la Tierra son tan parecidas.',
      'Cuánto hielo hay en los polos.',
    ],
  },
  mars: {
    title: 'Marte',
    kind: 'Planeta rocoso',
    summary:
      'Marte es un desierto frío, de la mitad del ancho de la Tierra, rojo por el polvo oxidado. Hace miles de millones de años tenía ríos y lagos, y averiguar si también tuvo vida es la razón principal por la que seguimos yendo.',
    sections: [
      {
        title: 'Adónde fue el agua',
        body: [
          'Valles fluviales secos, lechos de lagos y minerales que solo se forman en agua muestran que el Marte primitivo estuvo húmedo. Pero es pequeño, su núcleo se enfrió y perdió su campo magnético global. Con el tiempo, el viento solar y la luz del Sol se llevaron gran parte de su aire. Hoy el agua se encuentra como hielo en los polos y bajo tierra.',
        ],
      },
      {
        title: 'Paisajes gigantes',
        body: [
          'El monte Olimpo mide unos 22 km de altura, el volcán más alto conocido en cualquier planeta. Valles Marineris es un sistema de cañones de unos 4.000 km de largo, más o menos el ancho de Estados Unidos.',
        ],
      },
      {
        title: '¿Hubo vida?',
        body: [
          'Curiosity descubrió que un lago antiguo tenía la química adecuada para microbios. Perseverance recoge muestras de roca de un antiguo delta fluvial desde 2021. Una, de una roca llamada Cheyava Falls, tiene minerales que en la Tierra suelen asociarse a microbios, pero que también pueden formarse sin ellos. Nadie ha encontrado vida, ni pasada ni presente.',
        ],
      },
    ],
    maths: [
      'Marte y la Tierra se alinean cada 780 días: 1 ÷ (1 ÷ 365.25 − 1 ÷ 687) = 780. Por eso las misiones salen más o menos cada 26 meses.',
      'Con una gravedad de 3.7 m/s² pesarías el 38% de lo que pesas en la Tierra.',
    ],
    measured: [
      'El paisaje, el aire, el tiempo y las rocas, por orbitadores y vehículos.',
      'El interior, por el módulo InSight, que registró martemotos de 2018 a 2022.',
    ],
    inferred: ['Ríos y lagos antiguos, a partir de las formas y los minerales que dejaron.'],
    open: [
      'Si Marte tuvo alguna vez vida.',
      'Cuánto duraron las épocas cálidas y húmedas.',
      'De dónde viene el metano que algunos instrumentos detectan, si es que está ahí.',
    ],
  },
  jupiter: {
    title: 'Júpiter',
    kind: 'Gigante gaseoso',
    summary:
      'Júpiter es el planeta más grande, con más del doble de la masa de todos los demás juntos. Es una bola de hidrógeno y helio sin suelo donde apoyarse, envuelta en nubes y tormentas.',
    sections: [
      {
        title: 'Tiempo atmosférico sin superficie',
        body: [
          'Las bandas son nubes de amoniaco estiradas en franjas por vientos que soplan en sentidos opuestos. La Gran Mancha Roja es una tormenta más ancha que la Tierra, observada sin interrupción al menos desde la década de 1830, y se está encogiendo.',
        ],
      },
      {
        title: 'En lo profundo',
        body: [
          'Más abajo, la presión es tan alta que el hidrógeno conduce la electricidad como un metal. Su movimiento crea el campo magnético más fuerte de cualquier planeta. La nave Juno descubrió que el núcleo no es una bola nítida, sino que está en parte disuelto en las capas de encima.',
        ],
      },
      {
        title: 'Un sistema propio',
        body: [
          'Galileo vio las cuatro lunas grandes en 1610 y comprendió que no todo gira alrededor de la Tierra. Ío tiene cientos de volcanes activos. Europa muy probablemente oculta un océano salado bajo su hielo. Ganímedes es más grande que Mercurio. Calisto está cubierta de cráteres antiguos.',
        ],
      },
      {
        title: 'En camino',
        body: [
          'Juno está en órbita desde 2016. Europa Clipper debe llegar en 2030 y Juice, de Europa, en 2031, ambas para estudiar las lunas heladas.',
        ],
      },
    ],
    maths: [
      'Cualquier luna da la masa del planeta: M = 4π²a³ ÷ (GT²). Para Ío, con a = 421,700 km y T = 1.769 días, eso es 1.9 × 10²⁷ kg.',
      'Júpiter necesitaría unas 80 veces su masa para brillar como una estrella.',
    ],
    measured: ['Su masa, gravedad, campo magnético, vientos y la composición de su aire alto.'],
    inferred: [
      'El hidrógeno metálico y el núcleo extendido, a partir de su gravedad y de experimentos de laboratorio.',
      'El océano de Europa, a partir de su respuesta magnética y de su hielo agrietado.',
    ],
    open: ['Cuánto durará la Gran Mancha Roja.', 'Si el océano de Europa podría albergar vida.'],
  },
  saturn: {
    title: 'Saturno',
    kind: 'Gigante gaseoso',
    summary:
      'Saturno es el planeta de los grandes anillos: miles de millones de trozos de hielo extendidos en un disco más ancho que la mitad de la distancia a la Luna, y aun así, en la mayoría de los sitios, de solo decenas de metros de grosor.',
    sections: [
      {
        title: 'Los anillos',
        body: [
          'Los trozos van desde polvo hasta bloques del tamaño de una casa, y cada uno sigue su propia órbita. Los anillos principales brillantes llegan a 136.780 km del centro del planeta. El hueco que se ve con un telescopio pequeño, la división de Cassini, se mantiene abierto sobre todo por la atracción de la luna Mimas.',
        ],
      },
      {
        title: 'Más ligero que el agua',
        body: [
          'Saturno es sobre todo hidrógeno y helio, tan extendido que su densidad media es menor que la del agua. Gira en menos de 11 horas, y eso lo abulta: es cerca de un 10% más ancho por el ecuador que de polo a polo.',
        ],
      },
      {
        title: 'Dos lunas para observar',
        body: [
          'Titán tiene aire espeso, lluvia, ríos y mares, todo de metano líquido. La pequeña Encélado lanza agua desde un océano bajo su hielo, y Cassini atravesó ese chorro y encontró sales, moléculas orgánicas y fósforo.',
        ],
      },
      {
        title: 'Quién ha estado allí',
        body: [
          'Cassini orbitó Saturno de 2004 a 2017, y su sonda Huygens aterrizó en Titán. Dragonfly, de la NASA, un dron del tamaño de un coche, tiene previsto despegar hacia Titán en 2028.',
        ],
      },
    ],
    maths: [
      'Cada trozo de anillo obedece v = √(GM ÷ r), así que el borde interior da la vuelta más deprisa que el exterior. Un anillo sólido se desgarraría.',
      'Densidad = masa ÷ volumen. Usar la forma real, aplastada, da 687 kg/m³.',
    ],
    measured: [
      'El tamaño, el grosor y la composición de los anillos, por Cassini y por la luz de estrellas que los atraviesa.',
    ],
    inferred: ['El océano bajo Encélado, a partir de su bamboleo y de su chorro.'],
    open: [
      'Qué edad tienen los anillos. Algunas pruebas dicen que solo unos cientos de millones de años; otros estudios sostienen que podrían ser tan antiguos como Saturno.',
    ],
  },
  uranus: {
    title: 'Urano',
    kind: 'Gigante de hielo',
    summary:
      'Urano gira alrededor del Sol tumbado de lado. Un polo tiene luz solar durante 42 años mientras el otro está a oscuras, y luego cambian de sitio.',
    sections: [
      {
        title: 'Volcado',
        body: [
          'Su eje está inclinado 98°. La explicación habitual es un choque con un cuerpo mayor que la Tierra al principio de su historia, pero también se ha propuesto una inclinación lenta causada por una luna grande que se perdió.',
        ],
      },
      {
        title: 'Azul verdoso pálido',
        body: [
          'El aire es hidrógeno y helio con cerca de un 2% de metano, que absorbe la luz roja y deja un cian pálido. Debajo hay un fluido caliente y denso de agua, amoniaco y metano. Eso es lo que significa «gigante de hielo»: no está congelado.',
        ],
      },
      {
        title: 'Anillos oscuros, lunas con nombre',
        body: [
          'Tiene 13 anillos conocidos, estrechos y tan oscuros como el carbón, hallados en 1977 cuando una estrella parpadeó al pasar ellos por delante. Sus lunas llevan nombres de personajes de Shakespeare y de Alexander Pope.',
        ],
      },
      {
        title: 'Visto de cerca una sola vez',
        body: [
          'William Herschel lo encontró en 1781, el primer planeta descubierto con telescopio. Voyager 2 pasó cerca en enero de 1986, y nada ha vuelto desde entonces.',
        ],
      },
    ],
    maths: [
      'Una estación dura un cuarto de su órbita de 84 años: 21 años.',
      'Un día dura 17.2 horas, así que un año allí tiene unos 42,700 de sus propios días.',
    ],
    measured: [
      'Su tamaño, masa, inclinación, anillos y lunas.',
      'Su campo magnético ladeado, inclinado 59° respecto de su eje, por Voyager 2.',
    ],
    inferred: ['Lo que hay bajo las nubes, a partir de su gravedad y del trabajo de laboratorio.'],
    open: ['Qué lo volcó.', 'Por qué emite mucho menos calor que los otros gigantes.'],
  },
  neptune: {
    title: 'Neptuno',
    kind: 'Gigante de hielo',
    summary:
      'Neptuno es el planeta más lejano del Sol y el más ventoso. Se encontró con matemáticas: los astrónomos calcularon dónde debía estar un planeta invisible, apuntaron allí un telescopio y lo vieron.',
    sections: [
      {
        title: 'Hallado sobre el papel',
        body: [
          'Urano no se movía del todo como debía. Urbain Le Verrier calculó dónde tendría que estar otro planeta para desviarlo, y el 23 de septiembre de 1846 Johann Galle encontró Neptuno a menos de un grado de ese lugar. John Couch Adams había trabajado en el mismo problema en Inglaterra.',
        ],
      },
      {
        title: 'Vientos más rápidos que el sonido',
        body: [
          'Se han cronometrado nubes a más de 2.000 km/h, las más rápidas de cualquier planeta, aunque Neptuno recibe solo una novecentésima parte de la luz solar que llega a la Tierra. Emite más del doble del calor que recibe, resto de su formación.',
        ],
      },
      {
        title: 'No tan azul',
        body: [
          'Las famosas fotos de azul intenso de 1989 se reforzaron para resaltar las nubes. Un estudio cuidadoso de 2024 mostró que el color verdadero es un azul verdoso pálido, cercano al de Urano.',
        ],
      },
      {
        title: 'Tritón',
        body: [
          'Su luna más grande gira al revés, señal de que fue capturada. Voyager 2 vio penachos oscuros que se alzaban desde su superficie de nitrógeno congelado. Tritón se acerca poco a poco en espiral, y dentro de unos miles de millones de años se desgarrará.',
        ],
      },
    ],
    maths: [
      'La luz solar se debilita con el cuadrado de la distancia: (4,515 ÷ 149.6)² = 911 veces más débil que en la Tierra.',
      'Ha completado poco más de una órbita desde que se encontró: la primera terminó en 2011.',
    ],
    measured: [
      'Su posición, tamaño, masa y vientos.',
      'Sus anillos y arcos, vistos por Voyager 2 y por el telescopio James Webb.',
    ],
    inferred: ['Que Tritón fue capturado, a partir de su órbita retrógrada.'],
    open: [
      'Qué impulsa vientos tan fuertes tan lejos del Sol.',
      'Por qué sus tormentas oscuras aparecen y desaparecen en cuestión de años.',
    ],
  },
  pluto: {
    title: 'Plutón',
    kind: 'Planeta enano del cinturón de Kuiper',
    summary:
      'Plutón es un pequeño mundo helado más allá de Neptuno, más estrecho que nuestra Luna. Hasta que New Horizons pasó cerca en 2015 era una mancha borrosa; resultó tener montañas de hielo, una neblina azul y un glaciar con forma de corazón.',
    sections: [
      {
        title: 'Por qué es un planeta enano',
        body: [
          'En 2006 los astrónomos acordaron que un planeta debe orbitar el Sol, ser redondo y haber limpiado el espacio alrededor de su camino. Plutón cumple las dos primeras, pero comparte su región con miles de otros cuerpos helados. Algunos científicos siguen defendiendo otra definición.',
        ],
      },
      {
        title: 'El corazón',
        body: [
          'La mitad occidental del corazón, Sputnik Planitia, es una cuenca llena de nitrógeno congelado que se remueve despacio, como unas gachas espesas en el fuego. Casi no tiene cráteres, así que su superficie debe de ser más joven que unos diez millones de años.',
        ],
      },
      {
        title: 'Un mundo doble',
        body: [
          'Su luna Caronte mide la mitad de ancho que el propio Plutón. Los dos giran alrededor de un punto en el espacio entre ambos, y cada uno muestra siempre la misma cara al otro. Cuatro lunas diminutas dan tumbos alrededor de los dos.',
        ],
      },
    ],
    maths: [
      'El camino de Plutón está alargado (excentricidad 0.244), así que de 1979 a 1999 estuvo más cerca del Sol que Neptuno. No pueden chocar: Plutón da dos vueltas en el tiempo en que Neptuno da tres.',
      'El punto de equilibrio está a unos 2,100 km del centro de Plutón, fuera de su radio de 1,188 km.',
    ],
    measured: ['Su tamaño, superficie, neblina y lunas, por New Horizons.'],
    inferred: [
      'Un océano de agua líquida muy por debajo del hielo, a partir de grietas en la superficie y de la posición de la cuenca.',
    ],
    open: ['Si ese océano sigue ahí.', 'Qué mantiene activo un mundo tan pequeño y frío.'],
  },
  io: {
    title: 'Ío',
    kind: 'La luna volcánica de Júpiter',
    summary:
      'Ío es el mundo con más actividad volcánica que se conoce. La gravedad de Júpiter, sincronizada con las atracciones de Europa y Ganímedes, amasa la luna hasta que su roca se funde y erupcionan cientos de volcanes.',
    sections: [
      {
        title: 'Un mundo que se rehace',
        body: [
          'La lava y la ceniza cubren los cráteres viejos más deprisa de lo que los impactos pueden abrir otros nuevos, así que la superficie de Ío es joven. Algunas erupciones lanzan fuentes de decenas de kilómetros de altura. Los colores vienen del azufre y de la roca de silicato.',
        ],
      },
      {
        title: 'Por qué sigue caliente',
        body: [
          'Ío, Europa y Ganímedes están trabados en un ritmo: por cada órbita de Ganímedes, Europa da dos vueltas e Ío cuatro. Eso mantiene el camino de Ío un poco alargado, así que la atracción de Júpiter cambia y flexiona la luna. El propio suelo sube y baja hasta 100 metros.',
        ],
      },
      {
        title: 'Un generador en el campo de Júpiter',
        body: [
          'Ío corta el campo magnético de Júpiter y puede impulsar millones de amperios a lo largo de las líneas de campo. El gas arrancado de Ío, cerca de una tonelada por segundo, alimenta un anillo de plasma alrededor de Júpiter y ayuda a alimentar las auroras del planeta.',
        ],
      },
    ],
    maths: [
      'El radio medio de Ío es 1,821.5 km, así que su diámetro es 3,643 km.',
      'La resonancia de Laplace es 1 : 2 : 4. Los periodos de 1.769, 3.551 y 7.155 días encajan con esa razón.',
    ],
    measured: [
      'Cientos de centros volcánicos, lagos de lava y alturas de penachos, por Voyager, Galileo y Juno.',
      'La órbita, el tamaño y la masa, a partir del seguimiento de naves.',
    ],
    inferred: [
      'El calentamiento de marea como fuente principal de energía, a partir de la resonancia y del calor que emite Ío.',
      'Una atmósfera fina de dióxido de azufre, a partir de espectros.',
    ],
    open: [
      'Cuánta de la lava es azufre y cuánta es roca de silicato.',
      'Si Ío tiene un campo magnético propio, o solo uno inducido por Júpiter.',
    ],
  },
  europa: {
    title: 'Europa',
    kind: 'La luna oceánica de Júpiter',
    summary:
      'Europa es una luna de Júpiter cubierta de hielo. Bajo el hielo hay pruebas sólidas de un océano salado global, uno de los lugares más prometedores para buscar entornos que podrían albergar vida.',
    sections: [
      {
        title: 'Una superficie joven y agrietada',
        body: [
          'El hielo está cruzado por largas crestas oscuras y tiene muy pocos cráteres grandes, así que la superficie es joven: la NASA la sitúa en unos 40 a 90 millones de años. Bloques de hielo se han roto y han derivado como balsas.',
        ],
      },
      {
        title: 'El océano de debajo',
        body: [
          'Galileo midió cómo Europa perturba el campo magnético de Júpiter. La mejor explicación es una capa de agua salada que conduce la electricidad. La NASA estima una capa de hielo de 15 a 25 km de grosor sobre un océano de 60 a 150 km de profundidad.',
        ],
      },
      {
        title: 'Europa Clipper',
        body: [
          'La NASA lanzó Europa Clipper el 14 de octubre de 2024. Debe llegar a Júpiter en 2030 y hacer decenas de sobrevuelos para comprobar si los lugares bajo el hielo podrían albergar vida. No se ha encontrado vida.',
        ],
      },
    ],
    maths: [
      'El radio medio de Europa es 1,560.8 km, así que su diámetro es 3,122 km.',
      'Si el océano tiene 100 km de profundidad, es más profundo que cualquier océano de la Tierra, aunque Europa mide solo un cuarto del ancho de la Tierra.',
    ],
    measured: [
      'La superficie helada, las grietas y los cráteres escasos, por Voyager, Galileo y Juno.',
      'El campo magnético inducido, por Galileo.',
    ],
    inferred: [
      'Un océano salado global, a partir de esa firma magnética y de la geología del hielo.',
      'Posibles penachos finos de agua, a partir de Hubble y de trabajo telescópico posterior. No están confirmados.',
    ],
    open: ['Qué grosor tiene el hielo de un lugar a otro.', 'Si el océano toca la roca, y si algo vive allí.'],
  },
  ganymede: {
    title: 'Ganímedes',
    kind: 'La luna más grande',
    summary:
      'Ganímedes es la luna más grande del Sistema Solar, más ancha que el planeta Mercurio. Es la única luna conocida que tiene campo magnético propio, y Hubble ha hallado pruebas sólidas de un océano salado profundo bajo su hielo.',
    sections: [
      {
        title: 'Dos clases de terreno',
        body: [
          'Cerca del 40% de la superficie es oscura y está muy craterizada. El otro 60% es terreno más claro cortado por surcos, algunos de miles de kilómetros de largo. Esa mezcla apunta a una corteza que se ha estirado.',
        ],
      },
      {
        title: 'Un imán y un océano',
        body: [
          'Galileo encontró el campo magnético de Ganímedes en 1996. Más tarde Hubble observó cómo se balanceaban las auroras de la luna cuando cambiaba el campo de Júpiter. La cantidad de ese balanceo es la que causaría un océano salado bajo el hielo. La NASA describe ese océano como de unos 100 km de grosor, bajo unos 150 km de hielo.',
        ],
      },
      {
        title: 'Sigue recibiendo visitas',
        body: [
          'Juno pasó cerca de Ganímedes en 2021 y cartografió sales y compuestos orgánicos en la superficie. La misión europea Juice debe llegar a Júpiter en 2031 y más tarde orbitar Ganímedes.',
        ],
      },
    ],
    maths: [
      'El radio medio de Ganímedes es 2,631.2 km, así que su diámetro es 5,262 km. El diámetro de Mercurio es 4,879 km.',
      'Ganímedes orbita en 7.155 días, el doble del periodo de Europa y cuatro veces el de Ío.',
    ],
    measured: [
      'Su tamaño, los dos terrenos y el campo magnético.',
      'Sales y compuestos orgánicos en la superficie, por Juno en 2021.',
    ],
    inferred: [
      'Un océano profundo de agua salada, a partir de las auroras que se balancean y del campo magnético.',
      'Una atmósfera fina de oxígeno, a partir de Hubble.',
    ],
    open: ['Cómo está estratificado el océano, y si toca la roca.', 'Qué impulsa los surcos del terreno claro.'],
  },
  callisto: {
    title: 'Calisto',
    kind: 'La luna antigua de Júpiter',
    summary:
      'Calisto es la segunda luna más grande de Júpiter y el mundo más craterizado que se conoce. Su superficie tiene unos 4 mil millones de años, un registro de impactos que la geología posterior nunca borró.',
    sections: [
      {
        title: 'Una cara que conservó sus cicatrices',
        body: [
          'No hay volcanes activos ni placas en movimiento que borren los cráteres. Se piensa que los puntos claros sobre el hielo oscuro son picos de cráter todavía cubiertos de escarcha.',
        ],
      },
      {
        title: 'Lo bastante lejos de Júpiter',
        body: [
          'Calisto orbita bien fuera de la resonancia que calienta Ío, Europa y Ganímedes. Está acoplada por marea, muestra siempre la misma cara a Júpiter y tarda 16,689 días en dar la vuelta.',
        ],
      },
      {
        title: 'Un posible océano oculto',
        body: [
          'Las mediciones de Galileo sugirieron un océano salado muy bajo el hielo, quizá a 250 km de profundidad. Trabajos posteriores dicen que el océano puede estar aún más hondo, o que puede no existir. Eso sigue abierto.',
        ],
      },
    ],
    maths: [
      'El radio medio de Calisto es 2,410.3 km, así que su diámetro es 4,821 km.',
      'Calisto está unas 4.5 veces más lejos de Júpiter que Ío.',
    ],
    measured: [
      'La superficie craterizada y su edad, a partir de la densidad de impactos.',
      'Una atmósfera muy fina de dióxido de carbono, detectada por Galileo.',
    ],
    inferred: ['Un posible océano salado profundo, a partir de los datos magnéticos y de gravedad de Galileo.'],
    open: ['Si ese océano es real.', 'Hasta qué punto están mezclados el hielo y la roca en el interior.'],
  },
  titan: {
    title: 'Titán',
    kind: 'La luna de Saturno con tiempo atmosférico',
    summary:
      'Titán es la luna más grande de Saturno y la única luna con una atmósfera espesa. Es el único otro mundo conocido que tiene ríos, lagos y mares en su superficie, hechos de metano y etano líquidos.',
    sections: [
      {
        title: 'Un ciclo como el de la Tierra, con otros líquidos',
        body: [
          'El aire es sobre todo nitrógeno, con metano. Las nubes llueven metano sobre colinas de hielo. Los ríos llenan lagos y mares, sobre todo cerca de los polos, y el líquido se evapora otra vez. El hielo de agua hace el papel que la roca hace en la Tierra.',
        ],
      },
      {
        title: 'Oculto bajo la neblina',
        body: [
          'La luz solar rompe el metano en lo alto del aire. Los fragmentos se recomponen en una neblina naranja que oculta la superficie a la luz ordinaria. El radar y las cámaras infrarrojas de Cassini cartografiaron dunas, canales y los mares del norte. Huygens aterrizó en 2005.',
        ],
      },
      {
        title: 'Dragonfly',
        body: [
          'El aparato de rotores Dragonfly de la NASA tiene previsto despegar en 2028 y volar de un sitio a otro en Titán, estudiando la química que, en la Tierra, condujo hacia la vida. No hay pruebas de vida en Titán.',
        ],
      },
    ],
    maths: [
      'El radio de Titán es 2,575 km, así que su diámetro es 5,150 km. Ganímedes es solo cerca de un 2% más ancho.',
      'A −179 °C, el agua es hielo duro como la roca, y el metano puede ser líquido.',
    ],
    measured: [
      'El aire espeso de nitrógeno, la presión en la superficie y la temperatura.',
      'Lagos, mares, dunas y canales fluviales, por Cassini y Huygens.',
    ],
    inferred: [
      'Un océano subterráneo de agua, a partir de las mediciones de gravedad de Cassini y de las señales de radio de Huygens.',
      'El metano se repone de algún modo; de lo contrario, la luz solar lo destruiría.',
    ],
    open: [
      'De dónde viene el metano.',
      'Si los líquidos de la superficie o el océano oculto podrían albergar alguna forma de vida.',
    ],
  },
  enceladus: {
    title: 'Encélado',
    kind: 'La luna géiser de Saturno',
    summary:
      'Encélado es una pequeña luna helada de Saturno que lanza agua desde un océano global bajo su hielo. Cassini atravesó el chorro y encontró sal, moléculas orgánicas y señales de agua caliente en contacto con la roca.',
    sections: [
      {
        title: 'La superficie más brillante',
        body: [
          'Encélado refleja casi toda la luz solar que le llega, así que está extremadamente fría, a unos −201 °C. El hielo fresco de los penachos cae de nuevo como nieve y mantiene blanca la superficie.',
        ],
      },
      {
        title: 'Rayas de tigre y chorros',
        body: [
          'Grietas cálidas cerca del polo sur, apodadas rayas de tigre, lanzan vapor de agua y granos de hielo al espacio a cientos de metros por segundo. La mayor parte de ese material vuelve a caer. Una parte se extiende en el anillo E de Saturno.',
        ],
      },
      {
        title: 'Un océano que podemos muestrear',
        body: [
          'A diferencia de Europa, Encélado lanza trozos de su océano al espacio, así que una nave puede probarlo sin aterrizar. Cassini encontró los ingredientes que la NASA enumera como necesarios para la vida tal como la conocemos. Eso no es lo mismo que encontrar vida.',
        ],
      },
    ],
    maths: [
      'Los radios de la ficha son 257 × 251 × 248 km, así que el diámetro medio es de unos 504 km.',
      'Encélado orbita Saturno dos veces por cada órbita de Dione. Ese ritmo 2 : 1 mantiene la órbita un poco alargada y calienta el interior.',
    ],
    measured: [
      'Los chorros, su velocidad y su composición, por Cassini.',
      'Las grietas del polo sur y el terreno joven, pobre en cráteres, de allí.',
    ],
    inferred: [
      'Un océano global, a partir de la gravedad de la luna y de su ligero bamboleo.',
      'Actividad hidrotermal, a partir de granos de sílice que solo se forman en agua caliente en contacto con la roca.',
    ],
    open: ['Si algo vive en ese océano.', 'Cuánto tiempo llevan funcionando los chorros.'],
  },
  triton: {
    title: 'Tritón',
    kind: 'La luna capturada de Neptuno',
    summary:
      'Tritón es la luna más grande de Neptuno y la única luna grande que orbita al revés. Voyager 2 encontró una superficie de nitrógeno congelado, un aire fino y géiseres. Tritón es probablemente un mundo capturado del cinturón de Kuiper.',
    sections: [
      {
        title: 'Un camino al revés',
        body: [
          'Todas las demás lunas grandes giran alrededor de su planeta en el mismo sentido en que el planeta rota. Tritón hace lo contrario. Eso es difícil de explicar a menos que Neptuno lo capturara. Su superficie y su densidad se parecen más a Plutón que a las lunas heladas de Saturno.',
        ],
      },
      {
        title: 'Frío, y todavía activo',
        body: [
          'Voyager 2 midió −235 °C en 1989. La mayor parte del nitrógeno está como escarcha. Aun así, la nave vio penachos oscuros que se alzaban desde el casquete polar sur, impulsados por la luz solar estacional que calienta el hielo.',
        ],
      },
      {
        title: 'Una espiral lenta hacia dentro',
        body: [
          'Una luna capturada en una órbita retrógrada provoca mareas que roban energía a la órbita. Se espera que, a lo largo de muchísimo tiempo, Tritón se acerque a Neptuno.',
        ],
      },
    ],
    maths: [
      'El radio de Tritón es 1,353.4 km, así que su diámetro es 2,707 km.',
      'La órbita está inclinada 157°, que es como se escribe una órbita retrógrada: más de 90° respecto del ecuador de Neptuno.',
    ],
    measured: [
      'La órbita retrógrada, el tamaño y la temperatura de la superficie.',
      'Géiseres y una atmósfera fina de nitrógeno, por Voyager 2 en 1989.',
    ],
    inferred: [
      'La captura desde el cinturón de Kuiper, a partir de la órbita retrógrada y de la composición parecida a la de Plutón.',
    ],
    open: [
      'Cómo es ahora el interior de Tritón.',
      'Si un futuro orbitador encontrará los géiseres todavía activos.',
    ],
  },
  charon: {
    title: 'Caronte',
    kind: 'La luna gigante de Plutón',
    summary:
      'Caronte es la luna más grande de Plutón, de cerca de la mitad del ancho del propio Plutón. Los dos están trabados cara a cara, y a menudo se llama al par un sistema doble de planetas enanos.',
    sections: [
      {
        title: 'Una luna casi tan grande como su mundo',
        body: [
          'La mayoría de las lunas son diminutas junto a sus planetas. Caronte es lo bastante grande para que Plutón y Caronte giren ambos alrededor de un punto en el espacio entre ellos, fuera de la superficie de Plutón.',
        ],
      },
      {
        title: 'Siempre de cara',
        body: [
          'Caronte tarda 6,387 días en orbitar, y Plutón tarda el mismo tiempo en dar una vuelta sobre sí mismo. Desde Plutón, Caronte cuelga en un solo lugar del cielo y nunca sale ni se pone.',
        ],
      },
      {
        title: 'Lo que vio New Horizons',
        body: [
          'En 2015 New Horizons mostró un mundo gris con un polo norte rojizo, cañones y menos contrastes de color que Plutón. Se piensa que el casquete rojo es material que escapó de Plutón y se congeló sobre Caronte.',
        ],
      },
    ],
    maths: [
      'El radio de Caronte es 606 km, así que su diámetro es 1,212 km. El diámetro de Plutón es 2,376 km.',
      'El punto de equilibrio está a unos 2,100 km del centro de Plutón, fuera del radio de Plutón de 1,188 km.',
    ],
    measured: [
      'Tamaño, órbita y las caras trabadas, desde la Tierra y desde New Horizons.',
      'El polo rojizo y los cañones, por New Horizons en 2015.',
    ],
    inferred: [
      'Formación en un gran impacto, como la Luna de la Tierra, a partir del momento angular y la composición del par.',
    ],
    open: [
      'Si Caronte tuvo alguna vez un océano que se congeló y agrietó la corteza.',
      'Cómo sobrevivieron las pequeñas lunas exteriores a esa historia.',
    ],
  },
  phobos: {
    title: 'Fobos',
    kind: 'La luna mayor de Marte',
    summary:
      'Fobos es la mayor de las dos lunas pequeñas de Marte. Es un cuerpo irregular y craterizado que da tres vueltas a Marte al día, y se está acercando poco a poco.',
    sections: [
      {
        title: 'Cerca y rápido',
        body: [
          'Fobos orbita a solo unos 6.000 km sobre la superficie de Marte. Desde algunos lugares de Marte no siempre se puede ver. Sale por el oeste y se pone por el este, porque da la vuelta más deprisa de lo que Marte gira.',
        ],
      },
      {
        title: 'Stickney y los surcos',
        body: [
          'El cráter Stickney mide unos 9 km de ancho, una fracción grande de la propia luna. Hay surcos que cruzan la superficie. La NASA describe Fobos como casi destrozado por un gran impacto.',
        ],
      },
      {
        title: 'Una caída lenta',
        body: [
          'Fobos se acerca a Marte unos 1,8 metros cada cien años. La NASA dice que dentro de unos 50 millones de años chocará con Marte o se romperá y formará un anillo.',
        ],
      },
    ],
    maths: [
      'El periodo orbital es 0.31891 días, que son 7.65 horas.',
      'La distancia orbital media de 9,378 km menos el radio de Marte de unos 3,390 km deja unos 6,000 km de altura.',
    ],
    measured: [
      'Tamaño, órbita y el acercamiento hacia dentro.',
      'El cráter Stickney y la superficie polvorienta y surcada, por orbitadores de Marte.',
    ],
    inferred: ['Una superficie de material oscuro rico en carbono, como algunos asteroides.'],
    open: [
      'Si Fobos es un asteroide capturado o restos de un impacto en Marte.',
      'Exactamente cómo se romperá al acercarse.',
    ],
  },
  deimos: {
    title: 'Deimos',
    kind: 'La luna menor de Marte',
    summary:
      'Deimos es la luna más pequeña y más lisa de Marte. Es un bulto oscuro y craterizado de unos 15 km de largo, que da la vuelta a Marte en 30,3 horas.',
    sections: [
      {
        title: 'Más pequeña y más lisa que Fobos',
        body: [
          'Deimos es menos irregular que Fobos. Sus cráteres miden en su mayoría menos de 2,5 km, y el polvo ha llenado en parte algunos de ellos, así que la luna se ve más suave.',
        ],
      },
      {
        title: 'Polvo que no puede escapar mucho tiempo',
        body: [
          'Los impactos arrancan polvo de Deimos, porque su gravedad es diminuta. La gravedad de Marte mantiene cerca gran parte de ese polvo, y más tarde vuelve a posarse sobre la luna, formando una capa espesa y pulverulenta.',
        ],
      },
      {
        title: 'Nombrada junto con Fobos',
        body: [
          'Asaph Hall encontró las dos lunas en agosto de 1877. Deimos significa pavor, y Fobos significa miedo, los dos hijos de Ares en el mito griego.',
        ],
      },
    ],
    maths: [
      'El periodo orbital es 1.26244 días, que son 30.3 horas.',
      'Deimos está unas 2.5 veces más lejos del centro de Marte que Fobos: 23,459 km frente a 9,378 km.',
    ],
    measured: [
      'Tamaño, órbita y la superficie craterizada más lisa.',
      'Una superficie oscura, rica en carbono, como los asteroides del cinturón exterior.',
    ],
    inferred: ['Una cubierta espesa de polvo, quizá de decenas de metros de profundidad, a partir de impactos repetidos.'],
    open: ['Si Deimos y Fobos comparten un mismo origen.', 'Hasta qué profundidad llega de verdad el polvo.'],
  },
  ceres: {
    title: 'Ceres',
    kind: 'El único planeta enano del Sistema Solar interior',
    summary:
      'Ceres es el objeto más grande del cinturón de asteroides y el único planeta enano más cercano al Sol que Júpiter. Dawn lo orbitó en 2015 y encontró un mundo oscuro y craterizado, con depósitos brillantes de sal y hielo.',
    sections: [
      {
        title: 'Planeta, asteroide, luego planeta enano',
        body: [
          'Giuseppe Piazzi encontró Ceres en 1801, el primer objeto descubierto en el cinturón de asteroides. Se le llamó planeta, luego asteroide. En 2006 se clasificó como planeta enano, porque es redondo pero comparte su órbita con muchos otros cuerpos.',
        ],
      },
      {
        title: 'Un mundo con mucha agua',
        body: [
          'Ceres puede ser hasta un 25 por ciento de agua, lo que significaría más agua de la que guarda la Tierra. Probablemente tiene un núcleo rocoso y un manto de hielo de agua. Su corteza es roca polvorienta con grandes depósitos de sal, no sal de mesa sino minerales como el sulfato de magnesio.',
        ],
      },
      {
        title: 'Lo que vio Dawn',
        body: [
          'Dawn entró en órbita el 6 de marzo de 2015, la primera nave que orbitó un planeta enano. Ceres tiene incontables cráteres pequeños, pero ninguno más ancho de 280 km. Las manchas brillantes del cráter Occator son sal que quedó cuando agua salobre llegó a la superficie y el hielo se convirtió en vapor.',
        ],
      },
    ],
    maths: [
      'Un radio de 476 km da un diámetro de 952 km, cerca de 1/13 del radio de la Tierra.',
      'La luz solar tarda 22 minutos en llegar a Ceres a 2.8 UA.',
      'Ceres guarda cerca del 25% de la masa del cinturón de asteroides, y aun así Plutón sigue siendo 14 veces más masivo.',
    ],
    measured: [
      'Tamaño, giro y la inclinación de 4 grados, a partir de Hubble y luego de Dawn.',
      'Depósitos brillantes de sal, cráteres y un velo fino de vapor de agua, por Dawn.',
    ],
    inferred: [
      'Un interior estratificado con un manto rico en hielo, a partir de la densidad y la forma.',
      'Que el hielo o la sal bajo la superficie alisaron los cráteres antiguos más grandes.',
    ],
    open: ['Si hoy sigue existiendo salmuera líquida bajo la corteza.', 'Cómo subieron las sales brillantes de Occator.'],
  },
  eris: {
    title: 'Eris',
    kind: 'Un planeta enano lejano casi tan ancho como Plutón',
    summary:
      'Eris orbita mucho más allá de Neptuno, en un camino que sale del cinturón de Kuiper. Su descubrimiento ayudó a forzar la decisión de 2006 que convirtió a Plutón en planeta enano. Es más o menos tan ancho como Plutón y tiene una luna conocida, Disnomia.',
    sections: [
      {
        title: 'El mundo que reabrió el debate sobre los planetas',
        body: [
          'Mike Brown, Chad Trujillo y David Rabinowitz anunciaron Eris el 5 de enero de 2005, a partir de imágenes tomadas en 2003. Al principio se le apodó Xena. En 2006 la Unión Astronómica Internacional lo llamó Eris, por la diosa de la discordia, y Disnomia por su hija.',
        ],
      },
      {
        title: 'Lejos, frío y a veces cubierto de nieve',
        body: [
          'A 68 UA, la luz solar tarda más de nueve horas en llegar. Las temperaturas de la superficie van de unos −217 °C a −243 °C. Cuando Eris está más lejos del Sol, su aire fino se congela y cae como nieve; más cerca del Sol, esa escarcha puede deshelarse otra vez.',
        ],
      },
      {
        title: 'Una luna que pesa el mundo',
        body: [
          'Disnomia da la vuelta a Eris en unos 16 días. Seguir una luna es como los astrónomos miden la masa de un planeta enano. Esas mediciones mostraron que Eris es comparable a Plutón, y por eso la antigua lista de nueve planetas no podía simplemente crecer en uno.',
        ],
      },
    ],
    maths: [
      '68 UA son unos 10 mil millones de km. La luz necesita más de 9 horas para cruzar esa distancia.',
      'Una órbita tarda 557 años terrestres; un giro tarda 25.9 horas.',
      'Un diámetro de unos 2,400 km es cerca de 1/5 del ancho de la Tierra.',
    ],
    measured: [
      'La órbita, la luna Disnomia y un día de 25.9 horas.',
      'Un diámetro cercano a 2,400 km, a partir de cómo Eris tapa la luz de una estrella y de mediciones infrarrojas.',
    ],
    inferred: [
      'Una superficie rocosa y helada parecida a la de Plutón, a partir de espectros y brillo.',
      'Una atmósfera que se congela sobre el suelo cuando Eris está más lejos del Sol.',
    ],
    open: [
      'Cómo se ve la superficie de cerca. Ninguna nave ha estado allí.',
      'Si Eris es un poco más grande o un poco más pequeño que Plutón: los dos diámetros están cerca.',
    ],
  },
  haumea: {
    title: 'Haumea',
    kind: 'Un planeta enano de giro rápido, estirado como un balón',
    summary:
      'Haumea es un planeta enano del cinturón de Kuiper que da una vuelta cada 4 horas, uno de los giros más rápidos de cualquier cuerpo grande del Sistema Solar. El giro lo estira en un óvalo. Tiene dos lunas y un anillo.',
    sections: [
      {
        title: 'Un mundo sacado de la redondez',
        body: [
          'La mayoría de los mundos grandes son casi esféricos. El día de 4 horas de Haumea es tan corto que el ecuador sale disparado hacia fuera y le da forma de balón. La NASA da un diámetro ecuatorial de unos 1.740 km, cerca de 1/7 del ancho de la Tierra.',
        ],
      },
      {
        title: 'Dos lunas y un anillo',
        body: [
          'Namaka es la luna interior y Hiʻiaka la exterior. Las dos se hallaron en 2005 y llevan nombres de hijas de Haumea, la diosa hawaiana de la fertilidad. En 2017 los astrónomos anunciaron un anillo, el primero hallado alrededor de un objeto del cinturón de Kuiper, tras ver a Haumea pasar delante de una estrella.',
        ],
      },
      {
        title: 'Un descubrimiento disputado',
        body: [
          'Dos equipos reclamaron el descubrimiento a partir de observaciones de 2003 y 2004. La Unión Astronómica Internacional indica como lugar del descubrimiento el Observatorio de Sierra Nevada, en España, el 7 de marzo de 2003, pero no nombra a un descubridor oficial. Un gran impacto hace miles de millones de años pudo fijar el giro y crear las lunas.',
        ],
      },
    ],
    maths: [
      '43 UA son unos 6.5 mil millones de km. La luz solar tarda 6 horas en llegar.',
      'Una órbita tarda 285 años terrestres; un giro tarda 4 horas.',
      'Un diámetro ecuatorial de 1,740 km es cerca de 1/7 del ancho de la Tierra.',
    ],
    measured: [
      'El giro de 4 horas, las dos lunas y el anillo, a partir de telescopios y de una ocultación estelar.',
      'Una distancia media de 43 UA y un año de 285 años terrestres.',
    ],
    inferred: [
      'Un cuerpo rocoso cubierto de hielo, a partir de espectros y densidad.',
      'Un impacto antiguo como causa probable del giro, de las lunas y de una familia de fragmentos helados parecidos.',
    ],
    open: ['Cómo se ve la superficie en detalle. Ninguna nave la ha visitado.', 'Exactamente cómo se mantiene el anillo en su sitio.'],
  },
  makemake: {
    title: 'Makemake',
    kind: 'El segundo mundo más brillante del cinturón de Kuiper',
    summary:
      'Makemake es un planeta enano rojizo del cinturón de Kuiper, solo superado por Plutón en brillo visto desde la Tierra. Tiene metano congelado en la superficie y una luna conocida, un punto oscuro apodado MK 2.',
    sections: [
      {
        title: 'Hallado justo después de Pascua',
        body: [
          'Mike Brown, Chad Trujillo y David Rabinowitz vieron Makemake por primera vez en marzo de 2005 en el Observatorio de Palomar. El apodo del equipo era Easterbunny. En 2008 recibió el nombre del dios creador rapanui. Junto con Eris, su descubrimiento ayudó a impulsar la nueva clase de planetas enanos.',
        ],
      },
      {
        title: 'Una superficie brillante y fría',
        body: [
          'Makemake mide unos 1.430 km de ancho, cerca de 1/9 del ancho de la Tierra. Se han detectado metano y etano congelados, y en el suelo puede haber gránulos de hielo de metano de hasta 1 cm. Cerca de su máximo acercamiento al Sol puede desarrollar una atmósfera muy fina, lo más probable de nitrógeno.',
        ],
      },
      {
        title: 'Una luna que se ocultaba en el resplandor',
        body: [
          'Hubble encontró la luna en 2015. La página de datos de Makemake de la NASA le da un radio de unos 80 km y una distancia de unas 13.000 millas. Es más de 1.300 veces más débil que Makemake, y por eso las búsquedas anteriores no la vieron.',
        ],
      },
    ],
    maths: [
      '45.8 UA son unos 6.8 mil millones de km. La luz solar tarda 6 horas 20 minutos en llegar.',
      'Una órbita tarda 305 años terrestres; un giro tarda 22.5 horas.',
      'Un diámetro de 1,430 km es cerca de 1/9 del ancho de la Tierra.',
    ],
    measured: [
      'Brillo, órbita y un día de 22.5 horas.',
      'La luna MK 2, por Hubble en 2015.',
      'Metano y etano congelados en la superficie, a partir de espectros.',
    ],
    inferred: [
      'Un color rojizo por material orgánico irradiado, como en Plutón.',
      'Una atmósfera fina cerca del perihelio, a partir de cómo se comportan los hielos de la superficie.',
    ],
    open: ['El nombre oficial de la luna. MK 2 sigue siendo un apodo.', 'Si Makemake tiene campo magnético.'],
  },
  vesta: {
    title: 'Vesta',
    kind: 'Un asteroide estratificado que casi llegó a ser planeta',
    summary:
      'Vesta es el segundo cuerpo más masivo del cinturón de asteroides, después de Ceres. A diferencia de la mayoría de los asteroides, se fundió pronto y se separó en corteza, manto y núcleo. Dawn lo orbitó de 2011 a 2012.',
    sections: [
      {
        title: 'Casi redondo, todavía no un planeta enano',
        body: [
          'Heinrich Olbers encontró Vesta en 1807. Es casi esférico, y por eso a veces se le menciona junto a los planetas enanos, pero sigue clasificado como asteroide. En su máximo brillo apenas puede verse sin telescopio desde un lugar oscuro.',
        ],
      },
      {
        title: 'Un mundo con capas',
        body: [
          'Vesta se formó en 1 a 2 millones de años desde el nacimiento del Sistema Solar. El calor radiactivo de vida corta lo fundió, así que el metal más denso se hundió hacia un núcleo. Los meteoritos llamados howarditas, eucritas y diogenitas son trozos de Vesta que han caído en la Tierra.',
        ],
      },
      {
        title: 'Un cráter casi tan ancho como el mundo',
        body: [
          'Rheasilvia, cerca del polo sur, mide unos 500 km de ancho, cerca del 95 por ciento del diámetro medio de Vesta. El choque que lo abrió lanzó cerca del 1 por ciento de la masa de Vesta. Hay fosas que rodean el ecuador; la mayor, Divalia Fossa, es más ancha que el Gran Cañón.',
        ],
      },
    ],
    maths: [
      'Los ejes medidos son 569 × 555 × 453 km. El diámetro medio que usa Vesta Trek de la NASA es 525 km.',
      'Rheasilvia, con 500 km, es cerca del 95% de ese diámetro medio de 525 km.',
      'Dawn llegó el 16 de julio de 2011 y se marchó el 5 de septiembre de 2012.',
    ],
    measured: [
      'Forma, cráteres, fosas y la mezcla de roca nativa clara y polvo más oscuro, por Dawn.',
      'Masa y giro, a partir del seguimiento y de la ficha del asteroide.',
    ],
    inferred: [
      'Un núcleo metálico y un manto rocoso, a partir de la densidad, la gravedad y los meteoritos.',
      'La familia de asteroides menores de Vesta como restos del impacto de Rheasilvia.',
    ],
    open: [
      'Cuánto del material oscuro es resto de los impactos que lo trajeron.',
      'Si sobrevive algo de hielo en cráteres polares siempre en sombra.',
    ],
  },
  'halleys-comet': {
    title: 'Cometa Halley',
    kind: 'El cometa que demostró que algunos visitantes vuelven',
    summary:
      'Halley es el cometa periódico más conocido. Edmond Halley demostró que los cometas brillantes de 1531, 1607 y 1682 eran un solo objeto, y predijo correctamente su regreso en 1758. La última vez vino en 1986 y volverá en 2061.',
    sections: [
      {
        title: 'Una predicción que cambió los cometas',
        body: [
          'Hasta el trabajo de Halley se pensaba que los cometas pasaban junto al Sol una sola vez. En 1705 usó la gravedad de Newton para emparejar tres visitas registradas. Desde entonces el cometa se ha vinculado a avistamientos de hace más de 2.000 años, incluido el Tapiz de Bayeux después de 1066.',
        ],
      },
      {
        title: 'Un núcleo oscuro e irregular',
        body: [
          'El núcleo mide unos 15 km por 8 km y refleja solo el 3 por ciento de la luz que le llega, una de las superficies más oscuras que se conocen. Cada regreso arranca de 1 a 3 metros de hielo y polvo. Esos restos alimentan dos lluvias de meteoros anuales: las Eta Acuáridas en mayo y las Oriónidas en octubre.',
        ],
      },
      {
        title: 'Una flota que fue a su encuentro',
        body: [
          'En 1986 una flota internacional se encontró con Halley, incluida Giotto de la ESA, que fotografió el núcleo. El cometa viaja al revés alrededor del Sol, inclinado 18 grados respecto de la órbita de la Tierra, y su punto más lejano queda más allá de Neptuno. El periodo es de 76 años de media, pero ha ido de 74,42 a 79,25 años.',
        ],
      },
    ],
    maths: [
      'El núcleo mide 15 km por 8 km. Un albedo de 0.03 significa que refleja el 3% de la luz que llega.',
      '1986 + 76 = 2062, pero el próximo perihelio figura como 2061 porque el periodo no es exacto.',
      'En el perihelio de 1986 Halley estaba a 0.5871 UA del Sol, dentro de la órbita de Venus.',
    ],
    measured: [
      'El tamaño y la oscuridad del núcleo, por Giotto en 1986.',
      'La órbita, el camino retrógrado y las dos corrientes de meteoros.',
    ],
    inferred: [
      'Una vida de unos 1,000 viajes para un cometa de este tamaño, a partir de cuánto hielo pierde en cada regreso.',
      'Un vínculo con registros de más de 2,000 años, al emparejar fechas antiguas con la órbita.',
    ],
    open: [
      'Qué brillo tendrá el regreso de 2061 desde la Tierra: depende de dónde esté la Tierra cuando Halley brille más.',
      'Cuánto tiempo puede el núcleo seguir soltando hielo antes de quedar en silencio.',
    ],
  },
  sirius: {
    title: 'Sirio',
    kind: 'La estrella más brillante del cielo nocturno',
    summary:
      'Sirio es la estrella más brillante que vemos de noche. Es una estrella blanca a 8,6 años luz, con una compañera débil, una enana blanca, Sirio B, y las dos estrellas se dan la vuelta cada 50 años.',
    sections: [
      {
        title: 'Brillante porque está cerca y es luminosa',
        body: [
          'Sirio está en Can Mayor, el Perro Mayor, así que también se le llama Estrella del Perro. La página de Hubble de la NASA la sitúa a 8,6 años luz. Se ve como la más brillante de todas las estrellas nocturnas porque está cerca y además es intrínsecamente brillante: la nota APOD de la NASA dice que brilla más de 20 veces más que el Sol y es más del doble de masiva.',
        ],
      },
      {
        title: 'Una compañera del tamaño de la Tierra',
        body: [
          'Sirio B es una enana blanca, el núcleo restante de una estrella que ha terminado la fusión. Hubble la midió en unos 7.500 millas de ancho, y unas 10.000 veces más débil que Sirio A. Su masa es el 98 por ciento de la del Sol, concentrada en un cuerpo más o menos del tamaño de la Tierra.',
        ],
      },
      {
        title: 'Pesar una enana blanca con la gravedad',
        body: [
          'El espectrógrafo de Hubble midió cómo la gravedad de Sirio B estira su luz hacia longitudes de onda más largas, una predicción de la relatividad general. Ese corrimiento al rojo gravitacional dio la masa. Conocer las masas de las enanas blancas importa porque algunas explotan más tarde como supernovas de tipo Ia, usadas para medir distancias cósmicas.',
        ],
      },
    ],
    maths: [
      '8.6 años luz es la cifra de Hubble; una nota APOD más antigua de la NASA usaba 8.7.',
      'El par orbita cada 50 años. En la imagen de Hubble de 2003 su separación era de 16.1 UA.',
      'Sirio B es unas 10,000 veces más débil que Sirio A, y su superficie está a unos 25,200 K.',
    ],
    measured: [
      'La distancia, la órbita de 50 años y la compañera débil, a partir de telescopios y de Hubble.',
      'La masa y la temperatura de Sirio B, a partir de espectros de Hubble y del corrimiento al rojo gravitacional.',
    ],
    inferred: [
      'Sirio B como enana blanca, a partir de su tamaño diminuto, su alta temperatura y su enorme densidad.',
      'El futuro del Sol, por analogía: una estrella como el Sol también termina como enana blanca.',
    ],
    open: [
      'El tiempo de vida exacto que le queda a Sirio A antes de convertirse también en enana blanca.',
      'Cuánta masa perdió Sirio B cuando su estrella madre soltó sus capas externas.',
    ],
  },
  betelgeuse: {
    title: 'Betelgeuse',
    kind: 'La supergigante roja en el hombro de Orión',
    summary:
      'Betelgeuse es una supergigante roja, una de las estrellas más grandes visibles sin telescopio. Es más fría que el Sol, pero muchísimo más grande. En 2019 y 2020 se oscureció de golpe tras lanzar una nube de polvo, y luego se recuperó.',
    sections: [
      {
        title: 'Una estrella cerca del final de su vida',
        body: [
          'Las supergigantes rojas se han hinchado al acercarse al final de la fusión. El texto explicativo de la NASA de 2023 sitúa a Betelgeuse en unas 700 veces el ancho del Sol y unas 15 veces su masa. Si ocupara el lugar del Sol, se extendería más allá de la órbita de Júpiter. Su superficie está a solo unos 3.300 °C, más fría que el Sol, pero su enorme área la hace de 7.500 a 14.000 veces más brillante.',
        ],
      },
      {
        title: 'El Gran Oscurecimiento',
        body: [
          'Betelgeuse suele brillar y apagarse en un ciclo de unos 400 días. A finales de 2019 se oscureció cerca de un 60 por ciento, fuera de ese patrón. En abril de 2020 se había recuperado. Datos posteriores de Hubble mostraron que había lanzado un enorme trozo de su superficie; el gas se enfrió en polvo que tapó parte de la estrella.',
        ],
      },
      {
        title: 'Explotará, pero no pronto',
        body: [
          'La NASA espera que Betelgeuse se convierta en supernova dentro de unos 100.000 años, y deje una estrella de neutrones o un agujero negro. La distancia sigue siendo incierta: la página de la NASA de 2023 dice unos 700 años luz, mientras que una nota de la NASA de 2024 usa unos 548 años luz. En cualquier caso, la luz que vemos salió de la estrella hace siglos.',
        ],
      },
    ],
    maths: [
      'Un ancho de 700 Soles es unos 700 × 1.39 millones de km.',
      'De 7,500 a 14,000 veces la luz del Sol es el intervalo que da la NASA, porque la estrella varía.',
      'Un oscurecimiento del 60% significa que solo pasaba cerca del 40% de la luz habitual.',
    ],
    measured: [
      'Cambios de brillo, incluido el oscurecimiento de 2019–2020, a partir de observadores del cielo y de telescopios.',
      'Polvo y material expulsado alrededor de la estrella, por Hubble y observatorios infrarrojos.',
    ],
    inferred: [
      'Una eyección de masa de la superficie como causa del Gran Oscurecimiento, a partir de datos ultravioleta de Hubble.',
      'Una supernova futura, a partir de la masa de la estrella y de su etapa de supergigante roja.',
    ],
    open: [
      'La distancia exacta y, por tanto, el tamaño exacto.',
      'Cuándo ocurrirá la supernova, más allá de «no antes de unos 100.000 años».',
    ],
  },
  'proxima-centauri': {
    title: 'Próxima Centauri',
    kind: 'La estrella más cercana después del Sol',
    summary:
      'Próxima Centauri es una enana roja débil a 4,25 años luz, la estrella más cercana al Sol. Pertenece al sistema triple de Alfa Centauri y alberga Próxima b, el exoplaneta conocido más cercano.',
    sections: [
      {
        title: 'Cerca, pero invisible a simple vista',
        body: [
          'La página de Hubble dice que Próxima está a poco más de cuatro años luz y tiene cerca de un octavo de la masa del Sol. Es demasiado débil para verse sin telescopio. Los dos miembros más brillantes del sistema, Alfa Centauri A y B, quedan fuera de ese encuadre de Hubble y tardan 80 años en orbitarse. Próxima tarda más de medio millón de años en dar la vuelta al par.',
        ],
      },
      {
        title: 'Una estrella que fulgura',
        body: [
          'Próxima es una estrella fulgurante: la convección en su interior puede hacer saltar el brillo. La NASA espera que siga siendo una estrella de secuencia principal otros cuatro billones de años, mucho más que la edad actual del universo. Esa vida larga es típica de las enanas rojas pequeñas, que queman su combustible despacio.',
        ],
      },
      {
        title: 'El exoplaneta más cercano',
        body: [
          'Próxima b se anunció en 2016. La nota de la NASA de 2025 le da 1,27 masas terrestres y un año de 11 días, lo bastante cerca para estar en la zona habitable de esta estrella fría. No se sabe si tiene atmósfera, y las fulguraciones ultravioleta de la estrella podrían arrancársela. El catálogo de exoplanetas de la NASA indica una masa un poco menor, así que la cifra exacta sigue afinándose.',
        ],
      },
    ],
    maths: [
      '4.25 años luz son unas 9,000 veces más lejos que Neptuno.',
      'Un año de 11 días significa que Próxima b orbita mucho más cerca de su estrella de lo que Mercurio orbita el Sol.',
      'Un octavo de la masa del Sol es cerca de 0.125 masas solares.',
    ],
    measured: [
      'La distancia y la pertenencia al sistema de Alfa Centauri.',
      'El tirón del planeta sobre la estrella, que reveló Próxima b en 2016.',
      'Fulguraciones, a partir de saltos repentinos de brillo.',
    ],
    inferred: [
      'Un planeta rocoso, a partir de una masa cercana a la de la Tierra.',
      'Un posible acoplamiento de marea, de modo que una cara mira siempre a la estrella.',
      'Una vida restante en la secuencia principal de unos cuatro billones de años, a partir de modelos de enanas rojas.',
    ],
    open: [
      'Si Próxima b tiene atmósfera, y si el agua líquida podría durar allí.',
      'Si los otros planetas candidatos del sistema son reales.',
    ],
  },
  polaris: {
    title: 'Polaris',
    kind: 'La estrella Polar, un sistema triple y una cefeida',
    summary:
      'Polaris está casi encima del polo norte de la Tierra, así que permanece casi fija mientras las demás estrellas giran a su alrededor. No es una estrella, sino tres, y la primaria brillante es una cefeida, una estrella cuyo pulso se usa para medir distancias.',
    sections: [
      {
        title: 'Por qué los marineros se fiaban de ella',
        body: [
          'Polaris está a menos de un grado del polo norte celeste. Al girar la Tierra, el cielo parece dar vueltas alrededor de ese punto, así que Polaris apenas se mueve. Es la estrella más brillante de la Osa Menor. El polo se desplaza despacio, así que Polaris no siempre ha sido la estrella polar y no lo seguirá siendo siempre.',
        ],
      },
      {
        title: 'Tres estrellas, no una',
        body: [
          'Una compañera visible con telescopios pequeños se conoce desde hace siglos. Hubble encontró la compañera más cercana, a menos de dos décimas de segundo de arco. A 430 años luz eso son unos 2.000 millones de millas. El comunicado de la NASA de 2006 dice que la estrella brillante es una supergigante más de 2.000 veces más brillante que el Sol.',
        ],
      },
      {
        title: 'Una vara de medir para el universo',
        body: [
          'Polaris es la cefeida variable más cercana. Las cefeidas brillan y se apagan con un ritmo regular, y la duración de ese ritmo dice a los astrónomos el brillo verdadero de la estrella. Compararlo con lo débil que se ve da la distancia. Medir la masa de Polaris, observando a sus compañeras, ayuda a fijar esa regla cósmica.',
        ],
      },
    ],
    maths: [
      '430 años luz es la distancia que usó la NASA en 2006 cuando Hubble resolvió la compañera cercana.',
      'Menos de 0.2 segundos de arco a esa distancia son unos 2 mil millones de millas.',
      'Una órbita de 30 años es el periodo que la NASA esperaba para la compañera cercana.',
    ],
    measured: [
      'La posición cerca del polo norte celeste.',
      'La compañera cercana, por Hubble en 2006.',
      'La pulsación de cefeida, a partir de décadas de registros de brillo.',
    ],
    inferred: [
      'Las masas de las estrellas, a partir de las órbitas de las compañeras, todavía en afinación.',
      'Polaris como candela estándar, a partir de la regla periodo-luminosidad de las cefeidas.',
    ],
    open: [
      'La masa precisa de Polaris, que fija lo fiable que es como marcador de distancia.',
      'Cómo seguirá cambiando la amplitud de la pulsación: no se ha mantenido constante.',
    ],
  },
  andromeda: {
    title: 'Andrómeda',
    kind: 'La galaxia grande más cercana a la Vía Láctea',
    summary:
      'Andrómeda, también llamada M31, es una galaxia espiral a 2,5 millones de años luz. Es la galaxia grande más cercana a la nuestra, y lejos de las luces de la ciudad puede verse sin telescopio como una mancha débil.',
    sections: [
      {
        title: 'Una vecina que podemos estudiar desde fuera',
        body: [
          'Vivimos dentro de la Vía Láctea, así que no podemos fotografiarla desde lejos. Andrómeda está lo bastante cerca, e inclinada, para que Hubble resuelva estrellas individuales en su disco. La NASA compara la vista desde dentro de la Vía Láctea con estar en Central Park e intentar cartografiar Nueva York. Andrómeda es el sustituto que muestra cómo se ve una espiral entera.',
        ],
      },
      {
        title: 'Más ancha que la Luna llena',
        body: [
          'El ancho aparente de la galaxia es seis veces el de la Luna llena, aunque la mayor parte de ese resplandor es demasiado débil para el ojo. Su magnitud es 3,1, así que basta una noche clara lejos de las luces de la ciudad. El primer informe escrito conocido está en el Libro de las estrellas fijas de Abd al-Rahman al-Sufi, del año 964.',
        ],
      },
      {
        title: 'Se acerca, pero el encuentro no es seguro',
        body: [
          'Andrómeda se mueve hacia la Vía Láctea. Un estudio de 2025 halló que una fusión en los próximos 10 mil millones de años es solo tan probable como no. Incluso un paso cercano remodelaría las dos galaxias. Las estrellas mismas están tan separadas que casi nunca chocan; el gas entre ellas sí.',
        ],
      },
    ],
    maths: [
      '2.5 millones de años luz significa que vemos Andrómeda como era hace 2.5 millones de años.',
      'Seis veces el ancho de la Luna son unos 3 grados en el cielo.',
      'El mosaico de Hubble de 2025 resolvió unas 200 millones de estrellas, todavía una fracción de la galaxia.',
    ],
    measured: [
      'La distancia, a partir de estrellas cuyo brillo verdadero se conoce.',
      'Estrellas individuales, cúmulos y franjas de polvo, por Hubble.',
      'El movimiento hacia la Vía Láctea, a partir del espectro de su luz.',
    ],
    inferred: [
      'Una estructura espiral como la de la Vía Láctea, a partir de los brazos y del bulbo central.',
      'Fusiones pasadas con galaxias más pequeñas, a partir de corrientes de estrellas en el halo.',
    ],
    open: [
      'Si la Vía Láctea y Andrómeda se fusionarán, y cuándo.',
      'Cuántas estrellas guarda Andrómeda: los 200 millones de Hubble son solo las más calientes de la parte cartografiada.',
    ],
  },
  'orion-nebula': {
    title: 'Nebulosa de Orión',
    kind: 'La gran cuna de estrellas nuevas más cercana',
    summary:
      'La nebulosa de Orión, M42, es una nube de gas y polvo a 1.500 años luz donde están naciendo miles de estrellas. Desde un lugar oscuro puede verse sin telescopio, justo debajo del cinturón de Orión.',
    sections: [
      {
        title: 'Una nube que se encuentra a simple vista',
        body: [
          'La NASA indica la nebulosa con magnitud 4,0, bastante brillante para el ojo desnudo bajo un cielo oscuro. Está en la espada de Orión. Muchas culturas la conocían; la NASA señala que los mayas la compararon con un fuego cósmico de la creación. Enero es el mejor mes para mirarla.',
        ],
      },
      {
        title: 'Cuatro estrellas que iluminan la cueva',
        body: [
          'En el centro brillante, cuatro estrellas jóvenes y masivas forman el Trapecio. Su luz ultravioleta talla una cavidad en la nube y frena el crecimiento de cientos de estrellas más pequeñas. Hubble también ha visto discos oscuros de polvo alrededor de estrellas recién nacidas, posibles sistemas planetarios todavía en formación.',
        ],
      },
      {
        title: 'Por qué los astrónomos siguen volviendo',
        body: [
          'Porque es la región grande de formación estelar más cercana, Orión es un laboratorio de cómo empiezan las estrellas y los planetas. Un mosaico de Hubble de 520 exposiciones mostró la nebulosa con más detalle que cualquier imagen anterior. Los colores de las imágenes procesadas marcan gases distintos: hidrógeno, oxígeno y azufre.',
        ],
      },
    ],
    maths: [
      '1,500 años luz significa que la luz salió de la nebulosa hacia el año 526.',
      'La magnitud 4.0 es débil, pero alcanzable sin telescopio desde un lugar oscuro.',
      '520 exposiciones de Hubble entraron en el mosaico más nítido que describe la NASA.',
    ],
    measured: [
      'La distancia, el brillo y las estrellas del Trapecio.',
      'Estrellas jóvenes, discos y flujos de salida, por Hubble y telescopios infrarrojos.',
    ],
    inferred: [
      'Las edades de las estrellas recién nacidas, a partir de sus colores y del gas que las rodea.',
      'Que nuestro propio Sistema Solar se formó en una nube de este tipo, hace 4.5 mil millones de años.',
    ],
    open: [
      'Cuántos planetas sobrevivirán a la luz dura del Trapecio.',
      'La forma tridimensional completa de la nube, que solo vemos desde un lado.',
    ],
  },
  pleiades: {
    title: 'Pléyades',
    kind: 'Un cúmulo abierto cercano de estrellas jóvenes',
    summary:
      'Las Pléyades, M45, son un cúmulo abierto de más de mil estrellas en Tauro, a unos 445 años luz. Un puñado de miembros brillantes forma la conocida figura de cazo, fácil de ver sin telescopio.',
    sections: [
      {
        title: 'Siete hermanas, y muchas más',
        body: [
          'La mayoría de la gente distingue seis o siete estrellas. El cúmulo guarda en realidad más de mil, unidas de forma laxa por la gravedad. La página Messier de la NASA da una distancia de 445 años luz y una magnitud de 1,6. Diciembre es el mejor mes. Galileo fue el primero en mirarlas con un telescopio.',
        ],
      },
      {
        title: 'Estrellas adolescentes',
        body: [
          'La guía de observación del cielo de la NASA llama a las Pléyades estrellas adolescentes: más viejas que las recién nacidas de la nebulosa de Orión, más jóvenes que las Híades. Ya han soplado casi todo el gas del que se formaron. La neblina azul de las fotografías es polvo que el cúmulo está atravesando, no la nube natal que quedó.',
        ],
      },
      {
        title: 'Una discusión famosa sobre la distancia',
        body: [
          'La distancia se discutió durante años. Hipparcos situó el cúmulo cerca de 392 años luz; Hubble, la interferometría de radio y más tarde Gaia lo devolvieron cerca de 440 a 445. La NASA señala que la cifra todavía no está aceptada por todos, y por eso esta página usa la cifra Messier de la NASA y lo dice.',
        ],
      },
    ],
    maths: [
      '445 años luz significa que la luz salió del cúmulo a finales del siglo 16.',
      'La magnitud 1.6 hace del cúmulo uno de los objetos de cielo profundo más brillantes.',
      'Más de 1,000 estrellas comparten el cúmulo; solo un puñado domina la vista a simple vista.',
    ],
    measured: [
      'Posiciones, brillos y el movimiento del cúmulo por el cielo.',
      'Distancias por paralaje, por Hipparcos, Hubble, redes de radio y Gaia.',
    ],
    inferred: [
      'Una edad joven, a partir de las estrellas azules calientes y de la nube natal ausente.',
      'Que la nebulosidad azul es luz reflejada por polvo de paso.',
    ],
    open: [
      'Los últimos pocos años luz del debate sobre la distancia.',
      'Cuánto tiempo seguirá unido el cúmulo antes de que las estrellas se dispersen.',
    ],
  },
  asteroids: {
    title: 'Asteroides',
    kind: 'Restos rocosos del Sistema Solar primitivo',
    summary:
      'Los asteroides son restos rocosos, sin aire, que quedaron de la formación del Sistema Solar hace unos 4,6 mil millones de años. La mayoría orbitan el Sol entre Marte y Júpiter. La NASA trata ahora a Ceres como planeta enano, así que Vesta figura como el asteroide más grande.',
    sections: [
      {
        title: 'De qué están hechos',
        body: [
          'La mayoría de los asteroides son irregulares y están craterizados. La NASA agrupa los tipos comunes como tipo C, arcilla oscura y roca de silicato; tipo S, roca de silicato con níquel-hierro; y tipo M, sobre todo metal. Las diferencias siguen lo lejos del Sol que se formó la roca, y si más tarde se fundió.',
        ],
      },
      {
        title: 'No solo el cinturón principal',
        body: [
          'La mayoría de los asteroides conocidos se quedan en el cinturón entre Marte y Júpiter. Otros comparten la órbita de un planeta en los puntos estables de Lagrange: los troyanos de Júpiter pueden ser tan numerosos como el propio cinturón. Los objetos cercanos a la Tierra se acercan a 1,3 veces la distancia de la Tierra al Sol. Un asteroide potencialmente peligroso mide al menos 140 metros de ancho y puede pasar a menos de 7,5 millones de km de la órbita terrestre.',
        ],
      },
      {
        title: 'Impactos y defensa',
        body: [
          'El centro de objetos cercanos a la Tierra de la NASA dice que un impacto grande y dañino es muy improbable en los próximos 100 años. Aun así llegan rocas del tamaño de una casa: el 15 de febrero de 2013 una explotó sobre Cheliábinsk, en Rusia, y la onda de choque rompió ventanas. El 26 de septiembre de 2022 la nave DART golpeó la lunita Dimorphos y cambió su órbita, una primera prueba de mover un asteroide.',
        ],
      },
    ],
    maths: [
      'Un objeto cercano a la Tierra se acerca a 1.3 veces la distancia de la Tierra al Sol.',
      'Un asteroide potencialmente peligroso mide al menos 140 metros de ancho y puede pasar a menos de 7.5 millones de km de la órbita terrestre.',
      'Se estima que el cinturón guarda de 1.1 a 1.9 millones de asteroides más anchos de 1 km, y millones de otros más pequeños.',
    ],
    measured: [
      'Tamaños, formas y giros, a partir de radar, naves y de cómo los asteroides oscurecen estrellas.',
      'El impacto de DART del 26 de septiembre de 2022, que cambió la órbita de Dimorphos.',
    ],
    inferred: [
      'La composición, a partir de la luz reflejada y de meteoritos que coinciden con esos espectros.',
      'Que la gravedad de Júpiter impidió que se formara un planeta en el cinturón y mantuvo los restos chocando.',
    ],
    open: [
      'Cuántos asteroides menores de 140 metros siguen sin encontrarse.',
      'Qué asteroides cercanos a la Tierra son escombros sueltos y no roca sólida.',
    ],
  },
  'asteroid-belt': {
    title: 'El cinturón de asteroides',
    kind: 'La zona rocosa entre Marte y Júpiter',
    summary:
      'El cinturón de asteroides es la región entre Marte y Júpiter donde orbitan la mayoría de los asteroides conocidos. Guarda millones de cuerpos, y aun así todos los asteroides juntos pesan menos que la Luna. La gravedad de Júpiter impidió que se convirtieran en un planeta.',
    sections: [
      {
        title: 'Sobre todo espacio vacío',
        body: [
          'El cinturón no es un campo apretado de rocas. La NASA estima de 1,1 a 1,9 millones de asteroides más anchos de 1 km, y millones de otros más pequeños, repartidos en un volumen enorme. Una nave puede cruzar el cinturón sin encontrarse con ninguno.',
        ],
      },
      {
        title: 'Por qué no se formó un planeta',
        body: [
          'Al principio del Sistema Solar, la gravedad del Júpiter recién formado agitó esta región. Los cuerpos pequeños chocaban y se rompían en lugar de crecer hasta ser un planeta. Lo que queda es el escombro de ese crecimiento interrumpido.',
        ],
      },
      {
        title: 'Los dos gigantes del cinturón',
        body: [
          'Ceres es el objeto más grande de allí y ahora se clasifica como planeta enano. Vesta es el asteroide más grande, de unos 530 km de ancho, y uno de los pocos que se fundieron y formaron corteza, manto y núcleo. Dawn orbitó Vesta y luego Ceres.',
        ],
      },
    ],
    maths: [
      'La NASA estima de 1.1 a 1.9 millones de asteroides del cinturón más anchos de 1 km.',
      'Vesta, el asteroide más grande, mide unos 530 km de ancho.',
      'La masa combinada de los asteroides es menor que la masa de la Luna.',
    ],
    measured: [
      'Las órbitas de los asteroides conocidos del cinturón, a partir de rastreos del cielo.',
      'Mapas de cerca de Vesta y Ceres, por Dawn.',
    ],
    inferred: [
      'Que la gravedad temprana de Júpiter rompió los cuerpos que crecían en esta región.',
      'La masa total del cinturón, a partir de los tamaños y las densidades de los miembros más grandes.',
    ],
    open: [
      'Cuántos asteroides pequeños oculta todavía el cinturón.',
      'Cuánta agua y carbono entregó el cinturón a los planetas interiores.',
    ],
  },
  comets: {
    title: 'Cometas',
    kind: 'Restos helados que desarrollan cola cerca del Sol',
    summary:
      'Los cometas son restos del amanecer del Sistema Solar, hace unos 4,6 mil millones de años, hechos sobre todo de hielo cubierto de material orgánico oscuro. Cerca del Sol el hielo se convierte en gas, y la luz solar y el viento solar soplan una cola de millones de millas de largo.',
    sections: [
      {
        title: 'Núcleo, coma y dos colas',
        body: [
          'La parte sólida es el núcleo, a menudo de unas pocas millas de ancho. Al calentarse, el gas y el polvo forman una coma que puede extenderse cientos de miles de kilómetros. Luego la luz solar y el viento solar empujan una cola de polvo y otra cola de iones, las dos apuntando lejos del Sol.',
        ],
      },
      {
        title: 'De dónde vienen',
        body: [
          'Los cometas de periodo corto tardan menos de 200 años en orbitar el Sol y vienen sobre todo del cinturón de Kuiper, más allá de Neptuno. Los cometas de periodo largo llegan de la nube de Oort, a unas 100.000 UA, y pueden tardar hasta 30 millones de años en dar una vuelta. El cometa Halley se mantiene al menos a 89 millones de km del Sol.',
        ],
      },
      {
        title: 'Lo que hallaron las naves',
        body: [
          'Giotto fotografió el núcleo de Halley en 1986. Deep Space 1 pasó cerca de Borrelly en 2001. Stardust pasó a 236 km de Wild 2 en enero de 2004 y trajo polvo a casa en 2006. Deep Impact golpeó Tempel 1 el 4 de julio de 2005 y lanzó polvo de debajo de la superficie.',
        ],
      },
    ],
    maths: [
      'Un cometa de periodo corto tarda menos de 200 años en orbitar el Sol.',
      'La NASA sitúa la nube de Oort a unas 100,000 UA, y algunos de esos cometas tardan hasta 30 millones de años en orbitar.',
      'El cometa Halley no se acerca a menos de 89 millones de km del Sol.',
    ],
    measured: [
      'Núcleos de varios cometas, por Giotto, Deep Space 1, Stardust y Deep Impact.',
      'Polvo de Wild 2, traído a la Tierra en 2006.',
    ],
    inferred: [
      'Que los cometas de periodo corto vienen sobre todo del cinturón de Kuiper y los de periodo largo de la nube de Oort.',
      'Que los cometas pudieron traer agua y compuestos orgánicos a la Tierra primitiva.',
    ],
    open: [
      'Cuánta del agua de la Tierra llegó en cometas y no en asteroides.',
      'Cómo es el interior de la mayoría de los núcleos de cometa. Solo unos pocos se han visto de cerca.',
    ],
  },
  'kuiper-belt': {
    title: 'El cinturón de Kuiper',
    kind: 'La región helada más allá de Neptuno',
    summary:
      'El cinturón de Kuiper es una región con forma de rosquilla de cuerpos helados más allá de Neptuno. Es el hogar de Plutón y de la mayoría de los planetas enanos conocidos. El cinturón principal va de unas 30 a 50 UA, y un disco disperso continúa mucho más lejos.',
    sections: [
      {
        title: 'Una tercera zona del Sistema Solar',
        body: [
          'La NASA llama al cinturón de Kuiper la tercera zona, después de los planetas interiores rocosos y de los planetas gigantes. Además de roca y hielo de agua, sus objetos guardan amoniaco y metano congelados. Se han catalogado más de 2.000, una parte diminuta de los cientos de miles que se cree que miden más de 100 km de ancho.',
        ],
      },
      {
        title: 'Familias de órbitas',
        body: [
          'Los objetos clásicos se quedan entre unas 40 y 50 UA. Los objetos resonantes mantienen un patrón que se repite con Neptuno: Plutón da dos vueltas al Sol por cada tres órbitas de Neptuno. El disco disperso guarda cuerpos en caminos alargados e inclinados; Eris es su miembro conocido más grande.',
        ],
      },
      {
        title: 'Visitado dos veces',
        body: [
          'New Horizons pasó cerca de Plutón en julio de 2015, y luego cerca del binario de contacto Arrokoth el 1 de enero de 2019. Arrokoth es el objeto más lejano y más primitivo que ha explorado una nave. El cinturón también es una fuente de cometas de periodo corto.',
        ],
      },
    ],
    maths: [
      'El borde interior está a unas 30 UA, en la órbita de Neptuno, y la región principal termina hacia 50 UA.',
      'El disco disperso continúa hacia fuera hasta casi 1,000 UA.',
      'La resonancia 3:2 de Plutón significa que orbita el Sol dos veces mientras Neptuno orbita tres.',
    ],
    measured: [
      'Más de 2,000 objetos transneptunianos, a partir de telescopios terrestres y de Hubble.',
      'Plutón y Arrokoth, por New Horizons en 2015 y 2019.',
    ],
    inferred: [
      'Que la gravedad de Neptuno impidió que estos restos helados se convirtieran en un planeta.',
      'Que el cinturón tuvo alguna vez de 7 a 10 veces la masa de la Tierra, y que la mayor parte se perdió después.',
    ],
    open: [
      'Cuántos mundos grandes del cinturón de Kuiper siguen sin descubrirse.',
      'Si un planeta más lejano está agitando las órbitas más distantes.',
    ],
  },
  'oort-cloud': {
    title: 'La nube de Oort',
    kind: 'La cáscara lejana que se cree que rodea el Sistema Solar',
    summary:
      'La nube de Oort es una cáscara esférica teórica de cuerpos helados mucho más allá del cinturón de Kuiper. Jan Oort la propuso en 1950 para explicar los cometas de periodo largo que llegan desde todas las direcciones. Ningún telescopio ha visto la nube misma.',
    sections: [
      {
        title: 'Mucho más allá de los planetas',
        body: [
          'La NASA sitúa el borde interior entre 2.000 y 5.000 UA, y el borde exterior entre 10.000 y 100.000 UA. La luz solar tarda de 10 a 28 días en llegar al borde interior, y hasta un año y medio en pasar el borde exterior. A su velocidad actual, Voyager 1 no entrará en la nube hasta dentro de unos 300 años.',
        ],
      },
      {
        title: 'Una nube, no un cinturón',
        body: [
          'A diferencia de los planetas y del cinturón de Kuiper, los objetos de la nube de Oort no comparten un solo plano orbital. Viajan por debajo, por encima y con muchas inclinaciones, y por eso los cometas de periodo largo llegan desde todas las direcciones. Puede haber cientos de miles de millones, incluso billones, de cuerpos helados.',
        ],
      },
      {
        title: 'Cómo pudo formarse',
        body: [
          'La idea principal es que Júpiter y los otros planetas gigantes lanzaron hacia fuera los trozos helados que sobraban. Luego la gravedad de la galaxia asentó muchos de ellos en una cáscara lejana. Las estrellas de paso pueden empujar uno de esos cuerpos a una larga caída hacia el Sol. El cometa Siding Spring, tras su paso por Marte en 2014, no volverá hasta dentro de unos 740.000 años.',
        ],
      },
    ],
    maths: [
      'Se cree que el borde interior está entre 2,000 y 5,000 UA, y el borde exterior entre 10,000 y 100,000 UA.',
      'La luz solar tarda de 10 a 28 días en llegar al borde interior.',
      'Voyager 1, a cerca de un millón de millas al día, necesita unos 300 años para llegar a la nube.',
    ],
    measured: [
      'Cometas de periodo largo que llegan desde todas las direcciones, registrados durante siglos.',
      'Cometas individuales como Siding Spring, seguidos al pasar junto a los planetas.',
    ],
    inferred: [
      'La nube misma, a partir de esas órbitas de cometas. Nadie la ha visto.',
      'Que los planetas gigantes dispersaron los cuerpos helados hacia fuera, y que la marea de la galaxia ayudó a retenerlos allí.',
    ],
    open: [
      'Dónde están exactamente los bordes interior y exterior.',
      'Cuántos cuerpos helados guarda la nube, y si algunos fueron capturados de otras estrellas.',
    ],
  },
  nebulae: {
    title: 'Nebulosas',
    kind: 'Nubes donde nacen estrellas o donde han muerto',
    summary:
      'Una nebulosa es una nube de gas y polvo, sobre todo hidrógeno y helio. Algunas nebulosas son cunas donde se forman estrellas. Otras son el gas que lanzan estrellas moribundas, o los restos de una supernova.',
    sections: [
      {
        title: 'Cinco maneras en que una nube puede mostrarse',
        body: [
          'Las nebulosas de emisión brillan porque estrellas cercanas arrancan electrones al hidrógeno; la nebulosa de Orión es el ejemplo grande más cercano, a 1.500 años luz. Las nebulosas de reflexión solo dispersan la luz de las estrellas y a menudo se ven azules; las Pléyades iluminan una nube de polvo de paso. Las nebulosas oscuras tapan la luz que hay detrás. Las nebulosas planetarias son cáscaras de estrellas parecidas al Sol que mueren. Los restos de supernova son los escombros en expansión de estrellas que explotaron.',
        ],
      },
      {
        title: 'Nacimiento y muerte en la misma nube',
        body: [
          'Las estrellas se forman en nubes moleculares frías. La NASA dice que esas nubes pueden guardar de 1.000 a 10 millones de veces la masa del Sol y abarcar cientos de años luz. La misma región puede contener estrellas recién nacidas y los restos de estrellas que ya han muerto.',
        ],
      },
      {
        title: 'Qué significan los colores',
        body: [
          'En las fotos procesadas de telescopio, a menudo se asignan colores a clases concretas de luz, así que un resplandor rojo no siempre es el color que vería el ojo. La nebulosa del Cangrejo, a 6.500 años luz, sigue expandiéndose desde la explosión registrada en 1054. Se espera que el Sol termine como nebulosa planetaria y deje una enana blanca.',
        ],
      },
    ],
    maths: [
      'El espacio entre las estrellas puede ser tan tenue como 0.1 átomos por centímetro cúbico.',
      'La nebulosa de Orión está a 1,500 años luz; la nebulosa del Cangrejo está a 6,500 años luz.',
      'Los restos de una supernova pueden salir disparados a de 15,000 a 40,000 km por segundo.',
    ],
    measured: [
      'Formas, espectros y distancias de nebulosas cercanas, por Hubble y telescopios terrestres.',
      'La expansión de la nebulosa del Cangrejo, a partir de imágenes tomadas con años de diferencia.',
    ],
    inferred: [
      'Que las nebulosas de emisión brillan porque la luz ultravioleta ioniza el hidrógeno.',
      'Que las nebulosas planetarias son la última etapa brillante de estrellas como el Sol.',
    ],
    open: [
      'Cómo las nebulosas planetarias toman formas tan distintas.',
      'Cuántas estrellas formará todavía una cuna gigante típica.',
    ],
  },
  'star-clusters': {
    title: 'Cúmulos estelares',
    kind: 'Estrellas que se formaron juntas y siguen viajando juntas',
    summary:
      'Un cúmulo estelar es un grupo de estrellas nacidas de la misma nube, más o menos al mismo tiempo, y sujetas por la gravedad. Los cúmulos abiertos son sueltos y suelen ser jóvenes. Los cúmulos globulares son bolas densas y antiguas de estrellas en las afueras de las galaxias.',
    sections: [
      {
        title: 'Cúmulos abiertos',
        body: [
          'Los cúmulos abiertos suelen guardar de decenas a miles de estrellas y están en el disco de la Vía Láctea. La NASA dice que suelen tener menos de mil millones de años, y que la galaxia guarda miles de ellos. Las Pléyades son un cúmulo abierto de más de 1.000 estrellas, a unos 445 años luz. El Sol pudo formarse en un cúmulo abierto.',
        ],
      },
      {
        title: 'Cúmulos globulares',
        body: [
          'Los cúmulos globulares guardan de decenas de miles a millones de estrellas en una bola de 50 a 450 años luz de ancho. Sus estrellas se formaron hace unos 8 a 13 mil millones de años. La Vía Láctea tiene unos 150 cúmulos globulares conocidos. Messier 13, el Cúmulo de Hércules, guarda más de 100.000 estrellas y está a 25.000 años luz.',
        ],
      },
      {
        title: 'Familias más sueltas',
        body: [
          'La mayoría de las estrellas nacen en grupos aún más sueltos llamados asociaciones estelares, que pueden medir de media 700 años luz de ancho. Hubble también estudia cúmulos embebidos, todavía envueltos en el gas y el polvo de su nube natal. El Trapecio de la nebulosa de Orión es uno de esos grupos jóvenes.',
        ],
      },
    ],
    maths: [
      'Los cúmulos globulares van de 50 a 450 años luz de ancho, y sus estrellas tienen unos 8 a 13 mil millones de años.',
      'Las Pléyades guardan más de 1,000 estrellas a 445 años luz; Messier 13 guarda más de 100,000 estrellas a 25,000 años luz.',
      'La Vía Láctea tiene unos 150 cúmulos globulares conocidos, y Andrómeda más de 400.',
    ],
    measured: [
      'Distancias, edades y recuentos de estrellas de cúmulos cercanos, a partir de Hubble, Gaia y telescopios terrestres.',
      'Estrellas individuales en núcleos globulares apiñados, que los telescopios más antiguos no podían separar.',
    ],
    inferred: [
      'Que las estrellas de un cúmulo comparten un origen, a partir de sus edades, movimientos y química coincidentes.',
      'Que algunos cúmulos globulares fueron capturados cuando la Vía Láctea se encontró con otra galaxia.',
    ],
    open: [
      'Cómo algunos cúmulos globulares formaron más de una generación de estrellas.',
      'Cuántos cúmulos abiertos débiles oculta todavía la Vía Láctea.',
    ],
  },
  stars: {
    title: 'Estrellas',
    kind: 'Bolas de gas que fabrican su propia luz',
    summary:
      'Una estrella es una bola de gas caliente sujeta por su propia gravedad e iluminada por la fusión nuclear en su núcleo. Un solo número decide casi todo sobre ella, desde su color hasta cómo muere: la masa con la que nace.',
    sections: [
      {
        title: 'Un equilibrio que dura',
        body: [
          'La gravedad tira de la estrella hacia dentro, y la presión del gas caliente empuja hacia fuera. Si el núcleo produce demasiado poco calor, la estrella se encoge y se calienta; si produce demasiado, se hincha y se enfría. Por eso una estrella puede brillar de forma estable durante millones o miles de millones de años.',
        ],
      },
      {
        title: 'El color es temperatura',
        body: [
          'Las estrellas frías brillan en rojo, a unos 3.000 K. El Sol, a 5.772 K, es blanco, y solo se ve amarillo a través de nuestro aire. Las estrellas más calientes, por encima de 10.000 K, son blancoazuladas. Los astrónomos las ordenan de caliente a fría con las letras O, B, A, F, G, K y M.',
        ],
      },
      {
        title: 'Las estrellas pesadas viven deprisa',
        body: [
          'Una estrella diez veces más pesada que el Sol tiene diez veces el combustible, pero lo quema miles de veces más deprisa. Se acaba al cabo de unos 20 a 30 millones de años. Una enana roja puede durar billones de años, mucho más de lo que ha existido el universo, así que ninguna ha muerto nunca de vejez.',
        ],
      },
      {
        title: 'Cómo terminan',
        body: [
          'Las estrellas de hasta unos ocho Soles se hinchan en gigantes rojas, pierden sus capas externas y dejan una enana blanca. Las más pesadas acumulan un núcleo de hierro que se desploma. La mayoría de esas explotan como supernovas y dejan una estrella de neutrones o un agujero negro, y esparcen los elementos de los que están hechos los planetas y las personas.',
        ],
      },
    ],
    maths: [
      'Potencia luminosa: L = 4πR²σT⁴. El doble de temperatura da dieciséis veces la luz desde la misma área.',
      'El experimento de arriba usa reglas de libro: L crece como M⁴ cerca de la masa del Sol (M³·⁵ para estrellas más pesadas), R como M⁰·⁸ o M⁰·⁵⁷, y la vida como 10 mil millones de años × M ÷ L. Son buenas hasta un factor de dos o tres. Las estrellas reales también dependen de su química, de su giro y de sus compañeras.',
      'Los límites de 8 y 20 Soles están redondeados. Dónde exactamente las estrellas de neutrones dan paso a los agujeros negros no está resuelto, y no depende solo de la masa.',
    ],
    measured: [
      'Distancias a casi dos mil millones de estrellas, por la nave Gaia.',
      'Temperatura y química, a partir del patrón de colores de la luz estelar.',
      'Masa, a partir de pares de estrellas que se orbitan.',
    ],
    inferred: [
      'Qué ocurre en el interior, y cuánto dura cada etapa, a partir de modelos contrastados con cúmulos enteros de estrellas de la misma edad.',
    ],
    open: [
      'Cómo eran las primerísimas estrellas. Ninguna se ha visto con certeza.',
      'Qué estrellas pesadas se desploman en un agujero negro sin explotar.',
    ],
  },
  'neutron-stars': {
    title: 'Estrellas de neutrones',
    kind: 'Los núcleos aplastados de estrellas que explotaron',
    summary:
      'Una estrella de neutrones concentra más masa que el Sol en una bola del ancho de una ciudad. Es lo que queda cuando se desploma el núcleo de una estrella pesada, y no se conoce nada más denso aparte de los agujeros negros.',
    sections: [
      {
        title: 'Cómo una estrella se vuelve tan pequeña',
        body: [
          'Cuando el núcleo de hierro de una estrella pesada ya no puede sostenerse, se desploma sobre sí mismo en menos de un segundo. Los electrones se aprietan contra los protones y forman neutrones. A unos 12 km de radio los neutrones empujan hacia fuera, el colapso se detiene, y el resto de la estrella sale despedido en una supernova.',
        ],
      },
      {
        title: 'Giro y magnetismo',
        body: [
          'Un patinador que recoge los brazos gira más deprisa. Una estrella que se encoge del ancho de un planeta al ancho de una ciudad hace lo mismo, y puede acabar dando muchas vueltas por segundo. Su campo magnético también se aprieta, y se vuelve miles de millones de veces más fuerte que un imán de nevera, o muchísimo más en el tipo llamado magnetares.',
        ],
      },
      {
        title: 'Púlsares',
        body: [
          'Muchas estrellas de neutrones emiten haces de ondas de radio. Si un haz barre la Tierra, vemos un pulso regular. Los mejores marcan el tiempo casi tan bien como los relojes atómicos, y los astrónomos los usan para buscar ondas gravitacionales.',
        ],
      },
      {
        title: 'Cuando dos chocan',
        body: [
          'El 17 de agosto de 2017 llegaron ondas gravitacionales y luego luz de dos estrellas de neutrones que se fusionaban a unos 130 millones de años luz. El resplandor mostró que esos choques fabrican elementos pesados, entre ellos el oro.',
        ],
      },
    ],
    maths: [
      'El experimento de arriba aprieta la masa de un Sol. La gravedad superficial es GM ÷ R², la velocidad de escape √(2GM ÷ R), y la duración de una vuelta se encoge con R² porque se conserva el momento angular.',
      'Estas son las fórmulas de Newton. Para una estrella de neutrones real importan las correcciones de Einstein: la gravedad en la superficie es cerca de un cuarto más fuerte de lo mostrado.',
      'Un núcleo real pierde la mayor parte de su masa y de su giro por el camino, y solo el núcleo, no la estrella entera, participa en el colapso.',
    ],
    measured: [
      'La masa, a partir de púlsares en pares, mejor que el 1% en algunos.',
      'El giro, con más de diez cifras decimales.',
      'El radio, a partir de manchas calientes de rayos X que entran y salen de la vista.',
    ],
    inferred: [
      'La densidad, a partir de la masa y el radio.',
      'Que se forman en supernovas: las encontramos dentro de los restos, como en la nebulosa del Cangrejo.',
    ],
    open: [
      'Qué es la materia del centro. Puede seguir siendo neutrones, o puede deshacerse en quarks.',
      'Qué tan pesada puede ser una antes de convertirse en agujero negro: en algún punto por encima de dos Soles.',
    ],
  },
  'black-holes': {
    title: 'Agujeros negros',
    kind: 'Lugares de los que la luz no puede salir',
    summary:
      'Un agujero negro es una región donde la gravedad es tan fuerte que nada de lo que entra puede salir, ni siquiera la luz. No tiene superficie: su borde, el horizonte de sucesos, es simplemente el punto de no retorno.',
    sections: [
      {
        title: 'No succionan las cosas',
        body: [
          'Desde lejos, un agujero negro atrae igual de fuerte que cualquier otra cosa de la misma masa. Si se cambiara el Sol por un agujero negro de igual masa, la Tierra seguiría girando exactamente como ahora, a oscuras. Solo cerca del horizonte ocurre algo inusual.',
        ],
      },
      {
        title: 'Pequeños y gigantes',
        body: [
          'Algunos se forman cuando se desploman estrellas pesadas, con masas de unos pocos Soles hasta un centenar más o menos. Otros, con millones o miles de millones de Soles, están en el centro de la mayoría de las galaxias grandes. Cómo crecieron tanto los gigantes tan pronto es una de las preguntas abiertas de la astronomía.',
        ],
      },
      {
        title: 'Cómo vemos algo negro',
        body: [
          'El gas que cae forma un disco, se calienta a millones de grados y brilla. Las estrellas giran alrededor de una masa invisible, como ocurre en el centro de nuestra galaxia. Los pares que se fusionan sacuden el propio espacio, y detectores en la Tierra lo sienten. Y en 2019 el Telescopio del Horizonte de Sucesos mostró la sombra de uno contra el gas brillante que lo rodea.',
        ],
      },
      {
        title: 'Caer dentro',
        body: [
          'Cerca de un agujero negro pequeño, la gravedad tira tanto más fuerte de los pies que de la cabeza que te desgarraría mucho antes del horizonte. En uno gigante la diferencia es suave, y cruzarías el borde sin notarlo. En cualquier caso, no hay vuelta atrás.',
        ],
      },
    ],
    maths: [
      'Radio del horizonte: r = 2GM ÷ c². Crece al mismo ritmo que la masa, así que la densidad media interior baja: para mil millones de Soles es menor que la del agua.',
      'El estiramiento entre la cabeza y los pies es 2GMh ÷ r³. En el horizonte es proporcional a 1 ÷ M², y por eso los gigantes son más suaves.',
      'Un reloj quieto a distancia r atrasa según √(1 − r_horizon ÷ r). Todos los números de arriba son para un agujero negro que no gira. Los reales sí giran, lo que hace el horizonte más pequeño.',
    ],
    measured: [
      'Las órbitas de estrellas alrededor del centro de la Vía Láctea, seguidas durante más de 30 años.',
      'Ondas gravitacionales de cientos de fusiones.',
      'El anillo de luz alrededor de M87* y de Sagitario A*.',
    ],
    inferred: [
      'El horizonte mismo. Todo lo visto hasta ahora coincide con la teoría de Einstein, pero por su naturaleza el interior no puede observarse.',
    ],
    open: [
      'Qué ocurre en el centro, donde la teoría deja de funcionar.',
      'Si los agujeros negros se evaporan despacio, como predijo Stephen Hawking en 1974. Para los conocidos, el efecto es demasiado débil para medirlo.',
    ],
  },
  galaxies: {
    title: 'Galaxias',
    kind: 'Ciudades de estrellas',
    summary:
      'Una galaxia es una gran colección de estrellas, gas y polvo sujeta por la gravedad, con mucha más masa que no podemos ver. La nuestra, la Vía Láctea, es una de cientos de miles de millones.',
    sections: [
      {
        title: 'Tres formas principales',
        body: [
          'Las espirales, como la nuestra, son discos planos donde se forman estrellas nuevas a lo largo de los brazos. Las elípticas son enjambres redondeados de estrellas sobre todo viejas, con poco gas restante. Las galaxias irregulares no tienen una forma ordenada, y a menudo son pequeñas o están perturbadas por una vecina.',
        ],
      },
      {
        title: 'La Vía Láctea desde dentro',
        body: [
          'Vivimos en el disco, más o menos a mitad de camino desde el centro, y lo vemos de canto como una banda pálida sobre un cielo oscuro. Sus brazos espirales se cartografiaron midiendo distancias a estrellas jóvenes y nubes de gas, porque nadie puede salir fuera a mirar.',
        ],
      },
      {
        title: 'Más de lo que se ve',
        body: [
          'Las estrellas lejos del centro de una galaxia se mueven tan deprisa que la materia visible no podría sujetarlas. Algo invisible aporta la mayor parte de la gravedad. Lo llamamos materia oscura, y no sabemos qué es.',
        ],
      },
      {
        title: 'Choques',
        body: [
          'Las galaxias crecen fusionándose. Las estrellas están tan separadas que casi nunca se golpean, pero el gas sí choca, y se encienden estrellas nuevas. Andrómeda viene hacia nosotros, y aun así un estudio de 2025 halló solo una probabilidad más o menos pareja de que se fusione con la Vía Láctea en los próximos diez mil millones de años.',
        ],
      },
    ],
    maths: [
      'Masa a partir del movimiento: M = v²r ÷ G. Para el camino del Sol, con v = 230 km/s y r = 26,700 años luz, la masa interior es de unos 100 mil millones de Soles.',
      'Lejos de la materia visible, v debería caer como 1 ÷ √r. En las galaxias reales se mantiene casi plana, y esa es la pista principal de la materia oscura.',
    ],
    measured: [
      'Distancias a galaxias cercanas, a partir de estrellas cuyo brillo verdadero se conoce.',
      'Qué tan deprisa giran y se mueven, a partir de desplazamientos en su luz.',
    ],
    inferred: [
      'La materia oscura, a partir de ese movimiento y de cómo las galaxias desvían la luz.',
      'La forma espiral de nuestra galaxia, a partir de distancias en su interior.',
    ],
    open: [
      'Qué es la materia oscura.',
      'Cómo se formaron las primeras galaxias tan deprisa como sugiere el telescopio James Webb.',
    ],
  },
  exoplanets: {
    title: 'Exoplanetas',
    kind: 'Planetas alrededor de otras estrellas',
    summary:
      'Un exoplaneta es un planeta que gira alrededor de una estrella distinta del Sol. Se conocen más de 6.000, y muestran que los planetas son normales: probablemente hay más de ellos en nuestra galaxia que estrellas.',
    sections: [
      {
        title: 'Encontrar lo que no se puede ver',
        body: [
          'Cerca de tres cuartas partes se hallaron por tránsitos: la estrella se oscurece un poco cada vez que el planeta pasa por delante. Otros se delatan porque hacen bambolearse a su estrella. Solo unas pocas docenas se han fotografiado, porque un planeta se pierde en el resplandor de su estrella.',
        ],
      },
      {
        title: 'Mundos que no esperábamos',
        body: [
          'Los primeros hallazgos fueron «júpiteres calientes», gigantes que dan la vuelta a su estrella en días. El tamaño más común hallado hasta ahora, entre la Tierra y Neptuno, no existe en absoluto en nuestro Sistema Solar.',
        ],
      },
      {
        title: '¿Podría alguno tener vida?',
        body: [
          'La zona habitable es donde un planeta con el aire adecuado podría mantener agua líquida. Estar en ella no demuestra nada: Venus y Marte están cerca de los bordes de la nuestra. Conocemos el tamaño o la masa de la mayoría de los planetas, y el aire de solo unos pocos, sobre todo grandes.',
        ],
      },
      {
        title: 'Mirar el aire',
        body: [
          'Cuando la luz de la estrella atraviesa la atmósfera de un planeta, los gases dejan su marca en ella. El telescopio James Webb ha encontrado dióxido de carbono, agua y metano en planetas grandes. En TRAPPIST-1, los dos planetas rocosos más interiores parecen tener poco aire o ninguno.',
        ],
      },
    ],
    maths: [
      'Un tránsito oscurece la estrella en (R_planet ÷ R_star)². La Tierra cruzando el Sol lo oscurecería un 0.008%, Júpiter cerca de un 1%.',
      'El experimento de arriba halla el año a partir de la tercera ley de Kepler y la temperatura a partir de T = 278.6 K × (1 − A)^¼ × L^¼ ÷ √d, con el 30% de la luz reflejada (A = 0.3) y sin efecto invernadero. La Tierra sale a −18 °C; su media real es +15 °C por su aire.',
      'Los bordes de la zona, 0.99 y 1.70 UA para el Sol, se escalan con la luz de la estrella. Un modelo más completo también tiene en cuenta el color de la estrella.',
    ],
    measured: [
      'La duración del año, con mucha exactitud.',
      'El tamaño a partir de tránsitos y la masa a partir del bamboleo, comparados con los de la propia estrella.',
    ],
    inferred: [
      'De qué están hechos, a partir de la densidad. A menudo encajan varias mezclas.',
      'Que los planetas superan en número a las estrellas, tras corregir por los que no habríamos podido ver.',
    ],
    open: [
      'Si alguno de ellos tiene vida.',
      'De qué están hechos los planetas entre la Tierra y Neptuno.',
      'Si los planetas rocosos alrededor de enanas rojas pueden conservar su aire.',
    ],
  },
}
