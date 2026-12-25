
/* ==========================================================
   ACADEMIA PYTHON
   CONTENIDO CURRICULAR DE RETOS
   ARCHIVO 1 DE 10

   TEMAS:
   01. Primeros pasos
   02. Mostrar información
   03. Datos y valores

   TOTAL: 30 RETOS
   ========================================================== */

window.ACADEMIA = window.ACADEMIA || {};

window.ACADEMIA.CHALLENGES =
  window.ACADEMIA.CHALLENGES || [];


/* ==========================================================
   TEMA 01: PRIMEROS PASOS
   SECUENCIAS E INSTRUCCIONES
   ========================================================== */

window.ACADEMIA.CHALLENGES.push(

  // --------------------------------------------------------
  // NIVEL 1: EXPLORADOR
  // RETOS 01 Y 02
  // --------------------------------------------------------

  {
    id: 1,
    topicId: 1,
    levelId: 1,
    number: 1,

    title: "Mi primera instrucción",

    objective:
      "Reconocer que un programa está formado por instrucciones que indican qué debe hacer la computadora.",

    statement:
      "Imagina que quieres mostrar un saludo en la pantalla. Construye un pequeño programa que muestre el mensaje ¡Hola, mundo! utilizando una instrucción de programación.",

    instructions: [
      "Observa el área de programación.",
      "Busca la categoría Inicio.",
      "Identifica el bloque que permite mostrar un mensaje.",
      "Arrastra el bloque al área de trabajo.",
      "Completa el mensaje ¡Hola, mundo!."
    ],

    hints: [
      "Un programa necesita instrucciones para realizar una tarea.",
      "Busca un bloque que permita mostrar información en la pantalla.",
      "El bloque que necesitas es el que genera la instrucción print() en Python."
    ],

    allowedCategories: [
      "Inicio"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe mostrar exactamente el mensaje ¡Hola, mundo! en la pantalla.",

    successCriteria: [
      "Utiliza un bloque para mostrar información.",
      "Escribe correctamente el mensaje solicitado.",
      "El programa genera una instrucción Python válida."
    ]
  },


  {
    id: 2,
    topicId: 1,
    levelId: 1,
    number: 2,

    title: "Dos instrucciones en orden",

    objective:
      "Comprender que un programa puede tener varias instrucciones que se ejecutan en secuencia.",

    statement:
      "Construye un programa que muestre dos mensajes en la pantalla. Primero debe aparecer ¡Buenos días! y después ¡Bienvenido a clase!.",

    instructions: [
      "Identifica el bloque que permite mostrar mensajes.",
      "Coloca un primer bloque en el área de programación.",
      "Escribe el mensaje ¡Buenos días!.",
      "Agrega otro bloque debajo del primero.",
      "Escribe el mensaje ¡Bienvenido a clase!."
    ],

    hints: [
      "Necesitas mostrar dos mensajes diferentes.",
      "Cada mensaje debe tener su propia instrucción.",
      "Coloca las dos instrucciones una debajo de la otra y respeta el orden solicitado."
    ],

    allowedCategories: [
      "Inicio"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe mostrar primero ¡Buenos días! y después ¡Bienvenido a clase! en líneas separadas.",

    successCriteria: [
      "Utiliza dos instrucciones.",
      "Escribe correctamente ambos mensajes.",
      "Mantiene el orden indicado."
    ]
  },


  // --------------------------------------------------------
  // NIVEL 2: CONSTRUCTOR
  // RETOS 03 Y 04
  // --------------------------------------------------------

  {
    id: 3,
    topicId: 1,
    levelId: 2,
    number: 3,

    title: "Mi presentación personal",

    objective:
      "Construir una secuencia de instrucciones para presentar información sencilla.",

    statement:
      "Crea un programa que presente tu información. Debe mostrar tres mensajes: tu nombre, tu edad y tu curso favorito.",

    instructions: [
      "Prepara tres instrucciones para mostrar mensajes.",
      "En la primera escribe tu nombre.",
      "En la segunda escribe tu edad.",
      "En la tercera escribe tu curso favorito.",
      "Organiza los mensajes en el orden indicado."
    ],

    hints: [
      "Piensa en los tres datos que quieres presentar.",
      "Cada dato debe aparecer en una instrucción diferente.",
      "Utiliza tres bloques para mostrar información y colócalos uno debajo del otro."
    ],

    allowedCategories: [
      "Inicio"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe mostrar tres mensajes: nombre, edad y curso favorito, respetando ese orden.",

    successCriteria: [
      "Incluye los tres datos solicitados.",
      "Utiliza tres instrucciones de salida.",
      "Organiza correctamente la secuencia."
    ]
  },


  {
    id: 4,
    topicId: 1,
    levelId: 2,
    number: 4,

    title: "Los pasos de una receta",

    objective:
      "Organizar instrucciones en una secuencia lógica para representar una actividad cotidiana.",

    statement:
      "Imagina que vas a preparar un sándwich. Construye un programa que muestre estos pasos en orden: colocar el pan, agregar el relleno y cerrar el sándwich.",

    instructions: [
      "Identifica los tres pasos de la actividad.",
      "Crea una instrucción para cada paso.",
      "Escribe el primer paso: Colocar el pan.",
      "Escribe el segundo paso: Agregar el relleno.",
      "Escribe el tercer paso: Cerrar el sándwich.",
      "Comprueba que los pasos estén ordenados correctamente."
    ],

    hints: [
      "Una receta necesita seguir un orden para que salga bien.",
      "Primero se prepara la base, después se agrega el relleno y finalmente se cierra.",
      "Utiliza tres instrucciones de impresión, una para cada paso."
    ],

    allowedCategories: [
      "Inicio"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe presentar los tres pasos de preparación del sándwich en el orden correcto.",

    successCriteria: [
      "Incluye los tres pasos.",
      "Respeta la secuencia de preparación.",
      "Utiliza instrucciones independientes."
    ]
  },


  // --------------------------------------------------------
  // NIVEL 3: PROGRAMADOR
  // RETOS 05 Y 06
  // --------------------------------------------------------

  {
    id: 5,
    topicId: 1,
    levelId: 3,
    number: 5,

    title: "Mi rutina de la mañana",

    objective:
      "Aplicar secuencias de instrucciones para representar una rutina diaria.",

    statement:
      "Crea un programa que muestre cinco actividades de tu rutina de la mañana. Las actividades deben aparecer en el orden en que normalmente las realizas.",

    instructions: [
      "Piensa en cinco actividades que realizas por la mañana.",
      "Decide cuál ocurre primero.",
      "Prepara una instrucción para cada actividad.",
      "Organiza las cinco instrucciones.",
      "Revisa que la rutina tenga sentido."
    ],

    hints: [
      "Puedes pensar en actividades como despertar, levantarte o desayunar.",
      "Cada actividad debe mostrarse en una línea diferente.",
      "Utiliza cinco instrucciones de impresión y ordena tus actividades desde la primera hasta la última."
    ],

    allowedCategories: [
      "Inicio"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe mostrar cinco actividades diferentes en una secuencia lógica.",

    successCriteria: [
      "Incluye cinco actividades.",
      "Las actividades tienen un orden comprensible.",
      "El programa muestra cada actividad en una línea."
    ]
  },


  {
    id: 6,
    topicId: 1,
    levelId: 3,
    number: 6,

    title: "Organiza una misión espacial",

    objective:
      "Aplicar el orden secuencial para representar una serie de acciones relacionadas.",

    statement:
      "Un astronauta necesita prepararse para viajar al espacio. Construye un programa que muestre cinco pasos de su misión: ponerse el traje, revisar el casco, subir a la nave, encender los controles y comenzar el viaje.",

    instructions: [
      "Lee cuidadosamente los cinco pasos de la misión.",
      "Identifica qué acción debe realizarse primero.",
      "Crea una instrucción para cada paso.",
      "Coloca las instrucciones en el orden indicado.",
      "Comprueba que aparezcan los cinco mensajes."
    ],

    hints: [
      "El astronauta debe prepararse antes de comenzar el viaje.",
      "No puede iniciar el viaje sin revisar su equipo y subir a la nave.",
      "Utiliza cinco bloques de impresión y conserva el orden de las acciones del enunciado."
    ],

    allowedCategories: [
      "Inicio"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe mostrar las cinco acciones de la misión espacial en el orden solicitado.",

    successCriteria: [
      "Incluye las cinco acciones.",
      "Respeta el orden de la misión.",
      "Cada acción se muestra mediante una instrucción."
    ]
  },


  // --------------------------------------------------------
  // NIVEL 4: RESOLUTOR
  // RETOS 07 Y 08
  // --------------------------------------------------------

  {
    id: 7,
    topicId: 1,
    levelId: 4,
    number: 7,

    title: "Corrige la secuencia",

    objective:
      "Analizar una secuencia de instrucciones y reconocer cuándo el orden de las acciones es incorrecto.",

    statement:
      "Una computadora debe explicar cómo lavarse las manos, pero sus instrucciones están desordenadas. Construye un programa con esta secuencia correcta: mojar las manos, aplicar jabón, frotar las manos, enjuagar y secar.",

    instructions: [
      "Lee las cinco acciones.",
      "Piensa en el orden correcto para lavarse las manos.",
      "Crea una instrucción para cada acción.",
      "Organiza las instrucciones desde el inicio hasta el final.",
      "Comprueba que ninguna acción esté fuera de lugar."
    ],

    hints: [
      "Piensa qué necesitas hacer antes de utilizar el jabón.",
      "Después de frotar las manos, necesitas retirar el jabón con agua.",
      "La secuencia comienza mojando las manos y termina secándolas."
    ],

    allowedCategories: [
      "Inicio"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe mostrar las cinco acciones del lavado de manos en una secuencia correcta.",

    successCriteria: [
      "Incluye las cinco acciones.",
      "Identifica y corrige el orden.",
      "La secuencia representa correctamente el lavado de manos."
    ]
  },


  {
    id: 8,
    topicId: 1,
    levelId: 4,
    number: 8,

    title: "Planifica un día de clases",

    objective:
      "Resolver una situación cotidiana organizando varias instrucciones relacionadas entre sí.",

    statement:
      "Construye un programa que represente el recorrido de un estudiante durante una jornada escolar. Debe mostrar: llegar al colegio, ingresar al aula, escuchar la clase, realizar una actividad, guardar los materiales y regresar a casa.",

    instructions: [
      "Identifica todas las actividades de la jornada.",
      "Determina qué sucede primero y qué sucede al final.",
      "Crea una instrucción para cada actividad.",
      "Organiza las seis instrucciones.",
      "Comprueba que la jornada tenga un orden lógico."
    ],

    hints: [
      "Piensa en lo que hace un estudiante desde que llega al colegio.",
      "Las actividades del aula suceden después de ingresar.",
      "El programa necesita seis instrucciones, desde llegar al colegio hasta regresar a casa."
    ],

    allowedCategories: [
      "Inicio"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe presentar las seis actividades de una jornada escolar en el orden indicado.",

    successCriteria: [
      "Incluye las seis actividades.",
      "Organiza correctamente la jornada.",
      "Utiliza una instrucción para cada actividad."
    ]
  },


  // --------------------------------------------------------
  // NIVEL 5: EXPERTO
  // RETOS 09 Y 10
  // --------------------------------------------------------

  {
    id: 9,
    topicId: 1,
    levelId: 5,
    number: 9,

    title: "Diseña una aventura",

    objective:
      "Integrar secuencias de instrucciones para construir una pequeña historia con inicio, desarrollo y final.",

    statement:
      "Crea un programa que cuente una pequeña aventura de un explorador. La historia debe tener al menos seis mensajes y presentar un inicio, varias acciones y un final.",

    instructions: [
      "Imagina una aventura sencilla.",
      "Piensa cómo comienza la historia.",
      "Decide qué acciones realizará el explorador.",
      "Prepara al menos seis mensajes.",
      "Organiza los mensajes para contar la aventura.",
      "Comprueba que la historia tenga un inicio y un final."
    ],

    hints: [
      "Puedes imaginar que el explorador busca un tesoro en una montaña.",
      "Una historia necesita presentar al personaje y explicar qué le sucede.",
      "Organiza los mensajes en tres partes: inicio, desarrollo y final. Utiliza una instrucción de impresión para cada mensaje."
    ],

    allowedCategories: [
      "Inicio"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe mostrar una historia original con al menos seis mensajes organizados en una secuencia comprensible.",

    successCriteria: [
      "La historia tiene un inicio, desarrollo y final.",
      "Incluye al menos seis mensajes.",
      "Las instrucciones están ordenadas correctamente.",
      "La historia puede comprenderse al leer su resultado."
    ]
  },


  {
    id: 10,
    topicId: 1,
    levelId: 5,
    number: 10,

    title: "Crea tu propio algoritmo",

    objective:
      "Demostrar el dominio de las secuencias mediante la planificación y construcción de un algoritmo sencillo.",

    statement:
      "Elige una actividad que conozcas bien, como preparar tu mochila, ordenar tu habitación o cuidar una planta. Construye un programa que explique cómo realizarla mediante al menos siete instrucciones ordenadas.",

    instructions: [
      "Selecciona una actividad cotidiana.",
      "Piensa en todos los pasos necesarios para realizarla.",
      "Elige al menos siete pasos importantes.",
      "Organiza los pasos desde el inicio hasta el final.",
      "Construye tu programa utilizando instrucciones de impresión.",
      "Revisa el resultado y comprueba que otra persona pueda comprenderlo."
    ],

    hints: [
      "Elige una actividad que puedas explicar fácilmente.",
      "Piensa qué sucedería si cambiaras el orden de algunos pasos.",
      "Utiliza al menos siete instrucciones y comprueba que la actividad pueda realizarse siguiendo el orden de los mensajes."
    ],

    allowedCategories: [
      "Inicio"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe explicar una actividad cotidiana mediante al menos siete instrucciones organizadas correctamente.",

    successCriteria: [
      "Selecciona una actividad concreta.",
      "Incluye al menos siete instrucciones.",
      "Mantiene una secuencia lógica.",
      "El resultado explica cómo realizar la actividad."
    ]
  }

);


/* ==========================================================
   TEMA 02: MOSTRAR INFORMACIÓN
   LA FUNCIÓN print()
   ========================================================== */

window.ACADEMIA.CHALLENGES.push(

  // --------------------------------------------------------
  // NIVEL 1: EXPLORADOR
  // RETOS 01 Y 02
  // --------------------------------------------------------

  {
    id: 1,
    topicId: 2,
    levelId: 1,
    number: 1,

    title: "Un mensaje en pantalla",

    objective:
      "Reconocer la función print() como una instrucción para mostrar información.",

    statement:
      "Construye un programa que muestre el siguiente mensaje: Estoy aprendiendo Python.",

    instructions: [
      "Abre la categoría Inicio.",
      "Busca el bloque que permite mostrar un mensaje.",
      "Colócalo en el área de programación.",
      "Escribe Estoy aprendiendo Python.",
      "Observa el código Python que se genera."
    ],

    hints: [
      "Necesitas una instrucción que permita mostrar información.",
      "En Python existe una función especial para mostrar mensajes.",
      "Utiliza el bloque de impresión que genera la instrucción print()."
    ],

    allowedCategories: [
      "Inicio"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe mostrar el mensaje Estoy aprendiendo Python.",

    successCriteria: [
      "Utiliza la función print().",
      "Escribe correctamente el mensaje.",
      "Genera código Python válido."
    ]
  },


  {
    id: 2,
    topicId: 2,
    levelId: 1,
    number: 2,

    title: "Mi nombre en Python",

    objective:
      "Utilizar print() para mostrar un mensaje personal.",

    statement:
      "Crea un programa que muestre tu nombre en la pantalla utilizando un mensaje como: Mi nombre es Ana. Reemplaza Ana por tu propio nombre.",

    instructions: [
      "Prepara el bloque para mostrar información.",
      "Escribe el texto Mi nombre es.",
      "Agrega tu nombre al mensaje.",
      "Comprueba que el texto esté escrito correctamente."
    ],

    hints: [
      "El programa debe mostrar un mensaje con tu nombre.",
      "Recuerda que los textos deben escribirse entre comillas en Python.",
      "Utiliza una instrucción print() con el mensaje completo dentro del texto."
    ],

    allowedCategories: [
      "Inicio"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe mostrar un mensaje que presente el nombre del estudiante.",

    successCriteria: [
      "Utiliza print().",
      "Incluye su propio nombre.",
      "Muestra el mensaje completo correctamente."
    ]
  },


  // --------------------------------------------------------
  // NIVEL 2: CONSTRUCTOR
  // RETOS 03 Y 04
  // --------------------------------------------------------

  {
    id: 3,
    topicId: 2,
    levelId: 2,
    number: 3,

    title: "Mi cartel de bienvenida",

    objective:
      "Construir una presentación sencilla utilizando varios mensajes con print().",

    statement:
      "Crea un cartel de bienvenida que muestre tres mensajes: BIENVENIDOS, A MI ESPACIO DE APRENDIZAJE y ¡COMENCEMOS!.",

    instructions: [
      "Crea una instrucción para el primer mensaje.",
      "Escribe BIENVENIDOS.",
      "Agrega una segunda instrucción con A MI ESPACIO DE APRENDIZAJE.",
      "Agrega una tercera instrucción con ¡COMENCEMOS!.",
      "Comprueba que los mensajes aparezcan en líneas separadas."
    ],

    hints: [
      "Un cartel puede tener varios mensajes.",
      "Cada mensaje puede mostrarse con una instrucción print().",
      "Necesitas tres instrucciones print(), una para cada línea del cartel."
    ],

    allowedCategories: [
      "Inicio"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe mostrar los tres mensajes del cartel, cada uno en una línea.",

    successCriteria: [
      "Incluye los tres mensajes.",
      "Utiliza tres instrucciones de impresión.",
      "Respeta el orden solicitado."
    ]
  },


  {
    id: 4,
    topicId: 2,
    levelId: 2,
    number: 4,

    title: "Presenta tu colegio",

    objective:
      "Mostrar información organizada mediante diferentes instrucciones print().",

    statement:
      "Crea un programa que presente tu colegio. Debe mostrar su nombre, su ubicación y una frase sobre lo que más te gusta de estudiar allí.",

    instructions: [
      "Prepara un mensaje para el nombre de tu colegio.",
      "Prepara otro mensaje para indicar dónde se encuentra.",
      "Escribe una frase sobre lo que más te gusta de estudiar allí.",
      "Utiliza una instrucción print() para cada mensaje.",
      "Revisa que la información aparezca ordenada."
    ],

    hints: [
      "Primero presenta el nombre del colegio.",
      "Después puedes indicar su ubicación y finalmente escribir tu opinión.",
      "Construye tres instrucciones print() con textos diferentes."
    ],

    allowedCategories: [
      "Inicio"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe mostrar tres datos sobre el colegio en líneas separadas.",

    successCriteria: [
      "Incluye el nombre del colegio.",
      "Incluye su ubicación.",
      "Presenta una frase personal.",
      "Organiza los mensajes correctamente."
    ]
  },


  // --------------------------------------------------------
  // NIVEL 3: PROGRAMADOR
  // RETOS 05 Y 06
  // --------------------------------------------------------

  {
    id: 5,
    topicId: 2,
    levelId: 3,
    number: 5,

    title: "Menú de una cafetería",

    objective:
      "Aplicar print() para presentar información organizada en forma de menú.",

    statement:
      "Diseña el menú de una pequeña cafetería. Debe mostrar un título y cuatro productos con sus respectivos precios.",

    instructions: [
      "Crea un mensaje para el título MENÚ DE LA CAFETERÍA.",
      "Elige cuatro productos.",
      "Asigna un precio a cada producto.",
      "Utiliza una instrucción print() para cada producto.",
      "Organiza la información para que sea fácil de leer."
    ],

    hints: [
      "Puedes elegir productos como jugo, sándwich, agua o fruta.",
      "Cada producto debe aparecer acompañado de su precio.",
      "Utiliza cinco o más instrucciones print(): una para el título y al menos cuatro para los productos."
    ],

    allowedCategories: [
      "Inicio"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe mostrar un título y cuatro productos con sus precios.",

    successCriteria: [
      "Incluye un título.",
      "Presenta cuatro productos.",
      "Cada producto tiene un precio.",
      "La información aparece organizada."
    ]
  },


  {
    id: 6,
    topicId: 2,
    levelId: 3,
    number: 6,

    title: "Una tarjeta de felicitación",

    objective:
      "Combinar varios mensajes para comunicar una idea mediante la salida de información.",

    statement:
      "Crea una tarjeta digital de felicitación. El programa debe mostrar un título, el nombre de la persona que recibe la tarjeta, un mensaje especial y una despedida.",

    instructions: [
      "Escribe un título para la tarjeta.",
      "Incluye el nombre de la persona felicitada.",
      "Redacta un mensaje especial.",
      "Agrega una despedida.",
      "Utiliza print() para mostrar cada parte.",
      "Organiza la tarjeta de manera agradable."
    ],

    hints: [
      "Piensa en una ocasión especial, como un cumpleaños.",
      "Una tarjeta puede comenzar con un saludo y terminar con una despedida.",
      "Utiliza al menos cuatro instrucciones print() para presentar las diferentes partes."
    ],

    allowedCategories: [
      "Inicio"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe mostrar una tarjeta con título, destinatario, mensaje y despedida.",

    successCriteria: [
      "Incluye todas las partes de la tarjeta.",
      "Utiliza instrucciones print() independientes.",
      "Presenta un mensaje comprensible y ordenado."
    ]
  },


  // --------------------------------------------------------
  // NIVEL 4: RESOLUTOR
  // RETOS 07 Y 08
  // --------------------------------------------------------

  {
    id: 7,
    topicId: 2,
    levelId: 4,
    number: 7,

    title: "Boletín informativo",

    objective:
      "Organizar diferentes tipos de información en una presentación textual mediante print().",

    statement:
      "Construye un pequeño boletín informativo de tu colegio. Debe contener un título, una noticia, una actividad próxima y un mensaje final para los estudiantes.",

    instructions: [
      "Inventa un título para el boletín.",
      "Redacta una noticia escolar breve.",
      "Escribe una actividad que se realizará próximamente.",
      "Agrega un mensaje final.",
      "Utiliza print() para mostrar cada parte.",
      "Comprueba que el boletín tenga un orden claro."
    ],

    hints: [
      "Un boletín sirve para comunicar información importante.",
      "Puedes inventar una noticia sobre deportes, ciencia o actividades escolares.",
      "Organiza el boletín en cuatro partes: título, noticia, actividad y mensaje final."
    ],

    allowedCategories: [
      "Inicio"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe mostrar un boletín con cuatro partes informativas organizadas.",

    successCriteria: [
      "Presenta un título.",
      "Incluye una noticia breve.",
      "Comunica una actividad próxima.",
      "Termina con un mensaje para los estudiantes.",
      "Organiza correctamente la información."
    ]
  },


  {
    id: 8,
    topicId: 2,
    levelId: 4,
    number: 8,

    title: "Ficha de un animal",

    objective:
      "Resolver una actividad de presentación de información utilizando varios mensajes organizados.",

    statement:
      "Crea una ficha informativa sobre un animal. Debe mostrar su nombre, alimentación, hábitat, característica principal y un dato curioso.",

    instructions: [
      "Selecciona un animal.",
      "Investiga o recuerda sus características principales.",
      "Prepara un mensaje para su nombre.",
      "Escribe su alimentación y hábitat.",
      "Incluye una característica y un dato curioso.",
      "Muestra toda la información utilizando print()."
    ],

    hints: [
      "Puedes elegir un animal conocido, como el perro, el delfín o el cóndor.",
      "Piensa dónde vive y qué alimentos consume.",
      "Organiza la ficha en cinco mensajes: nombre, alimentación, hábitat, característica y dato curioso."
    ],

    allowedCategories: [
      "Inicio"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe mostrar una ficha informativa con cinco datos sobre un animal.",

    successCriteria: [
      "Selecciona un animal.",
      "Incluye los cinco datos solicitados.",
      "Utiliza print() para presentar la información.",
      "Los datos son coherentes y comprensibles."
    ]
  },


  // --------------------------------------------------------
  // NIVEL 5: EXPERTO
  // RETOS 09 Y 10
  // --------------------------------------------------------

  {
    id: 9,
    topicId: 2,
    levelId: 5,
    number: 9,

    title: "Presentación de un proyecto",

    objective:
      "Integrar diferentes mensajes para presentar una idea de manera clara y estructurada.",

    statement:
      "Imagina que vas a presentar un proyecto tecnológico. Crea un programa que explique su nombre, qué problema busca resolver, cómo funciona, qué materiales necesita y qué beneficio ofrece.",

    instructions: [
      "Inventa un nombre para tu proyecto.",
      "Identifica el problema que quieres resolver.",
      "Explica brevemente cómo funcionará.",
      "Menciona los materiales necesarios.",
      "Describe el beneficio de tu proyecto.",
      "Organiza todos los mensajes en una presentación."
    ],

    hints: [
      "Puedes imaginar un robot, una aplicación o un invento para ayudar a las personas.",
      "Cada parte debe explicar un aspecto diferente del proyecto.",
      "Utiliza cinco o más instrucciones print() para presentar el nombre, problema, funcionamiento, materiales y beneficio."
    ],

    allowedCategories: [
      "Inicio"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe mostrar una presentación estructurada de un proyecto tecnológico con sus cinco componentes principales.",

    successCriteria: [
      "Presenta el nombre del proyecto.",
      "Explica el problema que busca resolver.",
      "Describe su funcionamiento.",
      "Menciona los materiales.",
      "Explica el beneficio del proyecto.",
      "Organiza correctamente los mensajes."
    ]
  },


  {
    id: 10,
    topicId: 2,
    levelId: 5,
    number: 10,

    title: "Crea una presentación informativa",

    objective:
      "Demostrar el dominio de print() mediante la creación de una presentación textual completa y organizada.",

    statement:
      "Elige un tema que te interese y crea una presentación informativa utilizando Python. Puede ser sobre un deporte, un animal, un lugar del Perú, un videojuego o un tema científico. Tu programa debe mostrar un título y al menos seis mensajes informativos.",

    instructions: [
      "Selecciona un tema que conozcas.",
      "Escribe un título para tu presentación.",
      "Prepara seis mensajes con información diferente.",
      "Organiza los mensajes para que expliquen bien el tema.",
      "Construye el programa con instrucciones print().",
      "Ejecuta o revisa el código generado.",
      "Comprueba que otra persona pueda comprender la información."
    ],

    hints: [
      "Elige un tema que te resulte interesante y que puedas explicar.",
      "Puedes organizar la presentación con una introducción, características, ejemplos y una conclusión.",
      "Utiliza al menos siete instrucciones print(): una para el título y seis para desarrollar la información."
    ],

    allowedCategories: [
      "Inicio"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe presentar un tema mediante un título y al menos seis mensajes informativos organizados.",

    successCriteria: [
      "Selecciona un tema concreto.",
      "Incluye un título.",
      "Presenta al menos seis mensajes informativos.",
      "Organiza la información de manera coherente.",
      "Utiliza correctamente print()."
    ]
  }

);


/* ==========================================================
   TEMA 03: DATOS Y VALORES
   NÚMEROS Y TEXTOS
   ========================================================== */

window.ACADEMIA.CHALLENGES.push(

  // --------------------------------------------------------
  // NIVEL 1: EXPLORADOR
  // RETOS 01 Y 02
  // --------------------------------------------------------

  {
    id: 1,
    topicId: 3,
    levelId: 1,
    number: 1,

    title: "Reconoce los números",

    objective:
      "Identificar los números como valores que pueden utilizarse directamente en un programa.",

    statement:
      "Construye un programa que muestre tres números diferentes: 8, 15 y 20. Cada número debe aparecer en una línea diferente.",

    instructions: [
      "Busca el bloque que permite mostrar información.",
      "Identifica cómo puedes introducir un número.",
      "Prepara una instrucción para mostrar el número 8.",
      "Agrega otra instrucción para mostrar el número 15.",
      "Agrega una tercera instrucción para mostrar el número 20.",
      "Comprueba que los números aparezcan en orden."
    ],

    hints: [
      "Los números pueden utilizarse como valores en Python.",
      "Un número como 15 no necesita comillas para representarse como dato numérico.",
      "Utiliza tres instrucciones de impresión y coloca los valores numéricos 8, 15 y 20."
    ],

    allowedCategories: [
      "Inicio",
      "Datos"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe mostrar los números 8, 15 y 20 en líneas separadas.",

    successCriteria: [
      "Utiliza valores numéricos.",
      "Incluye los tres números solicitados.",
      "Respeta el orden indicado.",
      "Distingue los números de los textos."
    ]
  },


  {
    id: 2,
    topicId: 3,
    levelId: 1,
    number: 2,

    title: "Reconoce los textos",

    objective:
      "Identificar los textos como valores que se representan mediante caracteres y palabras.",

    statement:
      "Crea un programa que muestre tres textos diferentes: Python, Computación y Aprendizaje. Cada texto debe aparecer en una línea diferente.",

    instructions: [
      "Busca el bloque para mostrar información.",
      "Identifica el espacio donde se escribe un texto.",
      "Prepara el primer mensaje con Python.",
      "Agrega el texto Computación.",
      "Agrega el texto Aprendizaje.",
      "Comprueba que los tres mensajes aparezcan correctamente."
    ],

    hints: [
      "Las palabras son datos de tipo texto.",
      "En Python los textos se escriben entre comillas.",
      "Utiliza tres instrucciones de impresión y coloca cada palabra como un texto."
    ],

    allowedCategories: [
      "Inicio",
      "Datos"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe mostrar Python, Computación y Aprendizaje en líneas separadas.",

    successCriteria: [
      "Utiliza valores de texto.",
      "Incluye las tres palabras.",
      "Muestra cada palabra correctamente.",
      "Reconoce que los textos se diferencian de los números."
    ]
  },


  // --------------------------------------------------------
  // NIVEL 2: CONSTRUCTOR
  // RETOS 03 Y 04
  // --------------------------------------------------------

  {
    id: 3,
    topicId: 3,
    levelId: 2,
    number: 3,

    title: "Números y palabras",

    objective:
      "Diferenciar valores numéricos y valores de texto dentro de un mismo programa.",

    statement:
      "Construye un programa que muestre tu nombre y tu edad. El nombre debe representarse como texto y la edad como número.",

    instructions: [
      "Prepara una instrucción para mostrar tu nombre.",
      "Escribe tu nombre como un valor de texto.",
      "Prepara otra instrucción para mostrar tu edad.",
      "Introduce tu edad como un valor numérico.",
      "Comprueba que ambos valores aparezcan correctamente."
    ],

    hints: [
      "Tu nombre está formado por letras y tu edad se representa mediante un número.",
      "Los textos se escriben entre comillas, mientras que los números se pueden escribir directamente.",
      "Utiliza una instrucción print() para el nombre como texto y otra para la edad como número."
    ],

    allowedCategories: [
      "Inicio",
      "Datos"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe mostrar el nombre del estudiante y su edad, utilizando correctamente un valor de texto y uno numérico.",

    successCriteria: [
      "Incluye el nombre como texto.",
      "Incluye la edad como número.",
      "Distingue ambos tipos de valores.",
      "Muestra correctamente la información."
    ]
  },


  {
    id: 4,
    topicId: 3,
    levelId: 2,
    number: 4,

    title: "Ficha de una mascota",

    objective:
      "Utilizar diferentes tipos de datos para representar información sencilla.",

    statement:
      "Crea una ficha de una mascota. El programa debe mostrar su nombre, su especie, su edad y la cantidad de patas que tiene.",

    instructions: [
      "Elige una mascota.",
      "Escribe su nombre como texto.",
      "Indica su especie como texto.",
      "Representa su edad mediante un número.",
      "Representa la cantidad de patas mediante un número.",
      "Muestra todos los datos en el orden solicitado."
    ],

    hints: [
      "El nombre y la especie son datos de texto.",
      "La edad y la cantidad de patas son datos numéricos.",
      "Utiliza cuatro instrucciones print() y coloca cada valor con su tipo correspondiente."
    ],

    allowedCategories: [
      "Inicio",
      "Datos"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe mostrar cuatro datos de una mascota: nombre, especie, edad y cantidad de patas.",

    successCriteria: [
      "Incluye los cuatro datos.",
      "Utiliza textos para nombre y especie.",
      "Utiliza números para edad y patas.",
      "Presenta la ficha de forma ordenada."
    ]
  },


  // --------------------------------------------------------
  // NIVEL 3: PROGRAMADOR
  // RETOS 05 Y 06
  // --------------------------------------------------------

  {
    id: 5,
    topicId: 3,
    levelId: 3,
    number: 5,

    title: "Los datos de mi aula",

    objective:
      "Aplicar diferentes tipos de valores para representar información de un grupo.",

    statement:
      "Construye un programa que presente información de tu aula: nombre del aula, grado, cantidad de estudiantes y año escolar.",

    instructions: [
      "Escribe el nombre o sección de tu aula como texto.",
      "Representa el grado como un número.",
      "Indica la cantidad de estudiantes mediante un número.",
      "Escribe el año escolar como un número.",
      "Utiliza print() para mostrar cada dato.",
      "Comprueba que cada valor tenga el tipo adecuado."
    ],

    hints: [
      "Los nombres y las secciones se representan como textos.",
      "Las cantidades y los años pueden representarse mediante números.",
      "Prepara cuatro instrucciones print() y revisa qué valores necesitan comillas y cuáles no."
    ],

    allowedCategories: [
      "Inicio",
      "Datos"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe mostrar cuatro datos del aula, utilizando correctamente valores de texto y números.",

    successCriteria: [
      "Incluye los cuatro datos.",
      "Representa correctamente los textos.",
      "Representa correctamente los números.",
      "Presenta la información de forma clara."
    ]
  },


  {
    id: 6,
    topicId: 3,
    levelId: 3,
    number: 6,

    title: "Clasifica los valores",

    objective:
      "Distinguir entre números y textos al construir un programa con diferentes valores.",

    statement:
      "Construye un programa que muestre los siguientes valores en el orden indicado: 25, Perú, 2026, Computadora, 100 y Programación. Debes utilizar correctamente los valores numéricos y los textos.",

    instructions: [
      "Observa los seis valores del desafío.",
      "Identifica cuáles son números.",
      "Identifica cuáles son textos.",
      "Prepara una instrucción de impresión para cada valor.",
      "Coloca los números como valores numéricos.",
      "Coloca las palabras como textos.",
      "Comprueba que los seis valores aparezcan en el orden solicitado."
    ],

    hints: [
      "Los números representan cantidades o valores numéricos.",
      "Las palabras necesitan representarse como textos.",
      "Utiliza seis instrucciones print(): 25, 2026 y 100 sin comillas; Perú, Computadora y Programación como textos."
    ],

    allowedCategories: [
      "Inicio",
      "Datos"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe mostrar los seis valores en el orden solicitado, utilizando correctamente sus tipos de datos.",

    successCriteria: [
      "Identifica los tres números.",
      "Identifica los tres textos.",
      "Representa correctamente cada valor.",
      "Mantiene el orden solicitado."
    ]
  },


  // --------------------------------------------------------
  // NIVEL 4: RESOLUTOR
  // RETOS 07 Y 08
  // --------------------------------------------------------

  {
    id: 7,
    topicId: 3,
    levelId: 4,
    number: 7,

    title: "Organiza una ficha deportiva",

    objective:
      "Analizar información y seleccionar correctamente los tipos de datos necesarios para representarla.",

    statement:
      "Crea una ficha de un deportista. Debe mostrar su nombre, deporte, edad, número de camiseta y país. Utiliza textos y números de acuerdo con cada dato.",

    instructions: [
      "Elige un deportista real o inventado.",
      "Escribe su nombre como texto.",
      "Indica su deporte como texto.",
      "Representa su edad como número.",
      "Representa su número de camiseta como número.",
      "Escribe su país como texto.",
      "Muestra toda la información en el orden solicitado."
    ],

    hints: [
      "Los nombres de personas, deportes y países son textos.",
      "La edad y el número de camiseta pueden representarse como números.",
      "Utiliza cinco instrucciones print() y revisa el tipo de cada valor."
    ],

    allowedCategories: [
      "Inicio",
      "Datos"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe mostrar una ficha deportiva con cinco datos representados mediante sus tipos correspondientes.",

    successCriteria: [
      "Incluye los cinco datos.",
      "Utiliza textos para nombre, deporte y país.",
      "Utiliza números para edad y camiseta.",
      "Presenta la ficha de forma ordenada."
    ]
  },


  {
    id: 8,
    topicId: 3,
    levelId: 4,
    number: 8,

    title: "Construye una ficha de un planeta",

    objective:
      "Combinar información textual y numérica para representar las características de un elemento.",

    statement:
      "Crea una ficha informativa sobre un planeta. Debe mostrar su nombre, posición respecto al Sol, cantidad de lunas y una característica escrita como texto.",

    instructions: [
      "Selecciona un planeta del sistema solar.",
      "Escribe su nombre como texto.",
      "Indica su posición respecto al Sol mediante un número.",
      "Representa su cantidad de lunas mediante un número.",
      "Escribe una característica como texto.",
      "Utiliza instrucciones print() para presentar todos los datos.",
      "Comprueba que cada valor tenga el tipo correcto."
    ],

    hints: [
      "El nombre del planeta y su característica son textos.",
      "La posición y la cantidad de lunas se representan con números.",
      "Construye cuatro instrucciones print() y combina correctamente valores numéricos y de texto."
    ],

    allowedCategories: [
      "Inicio",
      "Datos"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe mostrar una ficha de un planeta con cuatro datos de diferentes tipos.",

    successCriteria: [
      "Incluye el nombre del planeta.",
      "Incluye su posición.",
      "Incluye la cantidad de lunas.",
      "Presenta una característica.",
      "Diferencia correctamente textos y números."
    ]
  },


  // --------------------------------------------------------
  // NIVEL 5: EXPERTO
  // RETOS 09 Y 10
  // --------------------------------------------------------

  {
    id: 9,
    topicId: 3,
    levelId: 5,
    number: 9,

    title: "Diseña una ficha de investigación",

    objective:
      "Integrar diferentes tipos de datos para organizar información sobre un tema de investigación.",

    statement:
      "Elige un animal, lugar o elemento científico y crea una ficha de investigación. Debe contener un nombre, una categoría, al menos tres datos numéricos y dos características escritas como texto.",

    instructions: [
      "Selecciona el tema de tu investigación.",
      "Escribe su nombre como texto.",
      "Indica su categoría mediante un texto.",
      "Identifica tres características que puedan expresarse con números.",
      "Escribe dos características adicionales como textos.",
      "Organiza los datos en instrucciones print().",
      "Revisa que los valores estén representados correctamente."
    ],

    hints: [
      "Puedes investigar un animal, un planeta, una ciudad o un objeto científico.",
      "Busca datos que puedan expresarse mediante cantidades o números.",
      "Tu ficha debe combinar al menos cuatro textos y tres valores numéricos, organizados mediante instrucciones print()."
    ],

    allowedCategories: [
      "Inicio",
      "Datos"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe mostrar una ficha de investigación que combine nombre, categoría, tres datos numéricos y dos características textuales.",

    successCriteria: [
      "Selecciona un tema de investigación.",
      "Incluye nombre y categoría.",
      "Incluye al menos tres valores numéricos.",
      "Incluye al menos dos características textuales.",
      "Representa correctamente cada tipo de dato.",
      "Organiza la información de manera comprensible."
    ]
  },


  {
    id: 10,
    topicId: 3,
    levelId: 5,
    number: 10,

    title: "Crea un registro de información",

    objective:
      "Demostrar el dominio de los tipos de datos básicos mediante la construcción de un registro informativo completo.",

    statement:
      "Imagina que estás creando el registro de un estudiante para un sistema escolar. Construye un programa que muestre: nombre, apellido, grado, edad, sección, cantidad de cursos y año escolar. Utiliza textos y números según corresponda.",

    instructions: [
      "Prepara el nombre y el apellido como textos.",
      "Representa el grado mediante un número.",
      "Representa la edad mediante un número.",
      "Escribe la sección como texto.",
      "Representa la cantidad de cursos mediante un número.",
      "Representa el año escolar mediante un número.",
      "Construye una instrucción print() para cada dato.",
      "Comprueba que el registro esté completo y organizado."
    ],

    hints: [
      "Los nombres, apellidos y secciones son datos de texto.",
      "La edad, el grado, la cantidad de cursos y el año escolar pueden representarse mediante números.",
      "Utiliza siete instrucciones print() y revisa cuidadosamente qué valores deben llevar comillas."
    ],

    allowedCategories: [
      "Inicio",
      "Datos"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe mostrar los siete datos del estudiante, diferenciando correctamente los valores numéricos y textuales.",

    successCriteria: [
      "Incluye los siete datos solicitados.",
      "Representa correctamente los textos.",
      "Representa correctamente los números.",
      "Utiliza instrucciones print() independientes.",
      "Organiza la información de manera clara.",
      "Genera código Python válido."
    ]
  }

);


/* ==========================================================
   FIN DEL ARCHIVO 1
   TEMAS 01, 02 Y 03
   30 RETOS REGISTRADOS
   ========================================================== */
