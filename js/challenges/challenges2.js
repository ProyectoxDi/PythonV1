
/* ==========================================================
   ACADEMIA PYTHON
   CONTENIDO CURRICULAR DE RETOS
   ARCHIVO 2 DE 10

   TEMAS:
   04. Variables
   05. Operaciones matemáticas
   06. Entrada de datos

   TOTAL: 30 RETOS
   ========================================================== */

window.ACADEMIA = window.ACADEMIA || {};

window.ACADEMIA.CHALLENGES =
  window.ACADEMIA.CHALLENGES || [];


/* ==========================================================
   TEMA 04: VARIABLES
   GUARDAR INFORMACIÓN
   ========================================================== */

window.ACADEMIA.CHALLENGES.push(

  // --------------------------------------------------------
  // NIVEL 1: EXPLORADOR
  // RETOS 01 Y 02
  // --------------------------------------------------------

  {
    id: 1,
    topicId: 4,
    levelId: 1,
    number: 1,

    title: "Mi primera variable",

    objective:
      "Comprender que una variable permite guardar información utilizando un nombre.",

    statement:
      "Crea una variable llamada nombre y guarda en ella tu nombre. Después, utiliza print() para mostrar el contenido de la variable.",

    instructions: [
      "Busca la categoría Variables.",
      "Crea una variable llamada nombre.",
      "Asigna tu nombre como valor.",
      "Busca el bloque que permite mostrar información.",
      "Utiliza la variable nombre para mostrar su contenido."
    ],

    hints: [
      "Una variable funciona como una caja que guarda información.",
      "Primero necesitas crear la variable y guardar un valor dentro de ella.",
      "Utiliza un bloque de asignación para guardar tu nombre y después muestra la variable con print()."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Variables"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe guardar el nombre del estudiante en la variable nombre y mostrarlo en pantalla.",

    successCriteria: [
      "Crea una variable llamada nombre.",
      "Guarda un texto dentro de ella.",
      "Utiliza la variable para mostrar el resultado.",
      "Genera código Python válido."
    ]
  },


  {
    id: 2,
    topicId: 4,
    levelId: 1,
    number: 2,

    title: "Guarda tu edad",

    objective:
      "Reconocer que una variable también puede almacenar valores numéricos.",

    statement:
      "Crea una variable llamada edad y guarda en ella tu edad como un número. Después, muestra el contenido de la variable.",

    instructions: [
      "Crea una variable llamada edad.",
      "Asigna tu edad como valor numérico.",
      "Agrega una instrucción para mostrar información.",
      "Utiliza la variable edad.",
      "Comprueba que aparezca tu edad."
    ],

    hints: [
      "Las variables pueden guardar números y textos.",
      "Tu edad es un dato numérico.",
      "Asigna un número a edad y utiliza print() para mostrar la variable."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Variables"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe guardar la edad como un número y mostrar su contenido.",

    successCriteria: [
      "Crea la variable edad.",
      "Asigna un valor numérico.",
      "Muestra el contenido de la variable.",
      "Diferencia un número de un texto."
    ]
  },


  // --------------------------------------------------------
  // NIVEL 2: CONSTRUCTOR
  // RETOS 03 Y 04
  // --------------------------------------------------------

  {
    id: 3,
    topicId: 4,
    levelId: 2,
    number: 3,

    title: "Dos variables personales",

    objective:
      "Crear y utilizar varias variables para almacenar información diferente.",

    statement:
      "Crea dos variables: nombre y ciudad. Guarda tu nombre en la primera y el nombre de tu ciudad en la segunda. Después, muestra ambos datos.",

    instructions: [
      "Crea la variable nombre.",
      "Guarda tu nombre como texto.",
      "Crea la variable ciudad.",
      "Guarda el nombre de tu ciudad como texto.",
      "Utiliza print() para mostrar ambas variables.",
      "Comprueba que los dos datos aparezcan correctamente."
    ],

    hints: [
      "Cada variable tiene un nombre que permite identificar la información guardada.",
      "Necesitas dos variables diferentes para almacenar los dos datos.",
      "Crea nombre y ciudad mediante dos asignaciones y utiliza dos instrucciones print()."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Variables"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe almacenar y mostrar el nombre del estudiante y su ciudad utilizando dos variables.",

    successCriteria: [
      "Crea las dos variables.",
      "Asigna correctamente los textos.",
      "Muestra ambas variables.",
      "Utiliza nombres claros."
    ]
  },


  {
    id: 4,
    topicId: 4,
    levelId: 2,
    number: 4,

    title: "Prepara una mochila",

    objective:
      "Utilizar variables para guardar diferentes datos relacionados con una situación cotidiana.",

    statement:
      "Imagina que preparas tu mochila escolar. Crea tres variables para guardar estos datos: cuadernos, lapices y libros. Asigna una cantidad numérica a cada variable y muestra los tres valores.",

    instructions: [
      "Crea una variable llamada cuadernos.",
      "Asigna una cantidad de cuadernos.",
      "Crea una variable llamada lapices.",
      "Asigna una cantidad de lápices.",
      "Crea una variable llamada libros.",
      "Asigna una cantidad de libros.",
      "Muestra los tres valores."
    ],

    hints: [
      "Cada variable debe guardar una cantidad diferente.",
      "Las cantidades se representan mediante números.",
      "Crea tres variables numéricas y utiliza tres instrucciones print() para mostrar sus valores."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Variables"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe mostrar las cantidades guardadas en cuadernos, lapices y libros.",

    successCriteria: [
      "Crea tres variables.",
      "Asigna valores numéricos.",
      "Utiliza nombres comprensibles.",
      "Muestra los tres contenidos."
    ]
  },


  // --------------------------------------------------------
  // NIVEL 3: PROGRAMADOR
  // RETOS 05 Y 06
  // --------------------------------------------------------

  {
    id: 5,
    topicId: 4,
    levelId: 3,
    number: 5,

    title: "Actualiza una variable",

    objective:
      "Comprender que el valor almacenado en una variable puede cambiar.",

    statement:
      "Crea una variable llamada puntos y guarda inicialmente el número 10. Después, cambia su valor a 25 y muestra el resultado final.",

    instructions: [
      "Crea la variable puntos.",
      "Asigna el número 10.",
      "Realiza una nueva asignación a la misma variable.",
      "Cambia el valor a 25.",
      "Muestra la variable puntos.",
      "Observa cuál es el valor que conserva."
    ],

    hints: [
      "Una variable puede recibir un nuevo valor.",
      "Cuando asignas otro valor, el anterior deja de ser el valor actual.",
      "Asigna primero 10 y después 25 a la misma variable. Al final utiliza print()."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Variables"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe mostrar 25 porque es el último valor asignado a la variable puntos.",

    successCriteria: [
      "Crea la variable puntos.",
      "Realiza la primera asignación.",
      "Modifica su valor.",
      "Muestra el valor final correctamente."
    ]
  },


  {
    id: 6,
    topicId: 4,
    levelId: 3,
    number: 6,

    title: "Guarda el resultado de una suma",

    objective:
      "Almacenar en una variable el resultado de una operación matemática sencilla.",

    statement:
      "Crea dos variables llamadas numero1 y numero2. Guarda los valores 12 y 8 respectivamente. Después, crea una variable llamada resultado que almacene la suma de ambas variables y muestra el resultado.",

    instructions: [
      "Crea la variable numero1 y asigna 12.",
      "Crea la variable numero2 y asigna 8.",
      "Crea la variable resultado.",
      "Asigna a resultado la suma de numero1 y numero2.",
      "Muestra la variable resultado."
    ],

    hints: [
      "Necesitas guardar los dos números por separado.",
      "La variable resultado debe guardar una operación, no solamente un número escrito manualmente.",
      "Utiliza el bloque de suma para conectar numero1 y numero2 dentro de la asignación de resultado."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Variables",
      "Matemáticas"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe calcular y mostrar 20 mediante una variable resultado.",

    successCriteria: [
      "Crea las tres variables.",
      "Asigna correctamente los números.",
      "Calcula la suma utilizando las variables.",
      "Guarda el resultado en resultado.",
      "Muestra el resultado correcto."
    ]
  },


  // --------------------------------------------------------
  // NIVEL 4: RESOLUTOR
  // RETOS 07 Y 08
  // --------------------------------------------------------

  {
    id: 7,
    topicId: 4,
    levelId: 4,
    number: 7,

    title: "Controla tus ahorros",

    objective:
      "Resolver una situación cotidiana utilizando variables para representar cantidades que cambian.",

    statement:
      "Imagina que tienes 30 soles ahorrados. Después recibes otros 20 soles. Crea una variable llamada ahorros, guarda inicialmente 30 y actualiza su valor sumando los 20 soles recibidos. Muestra cuánto dinero tienes al final.",

    instructions: [
      "Crea la variable ahorros.",
      "Guarda inicialmente 30.",
      "Realiza una operación para agregar 20.",
      "Actualiza la variable ahorros con el nuevo resultado.",
      "Muestra el contenido de ahorros.",
      "Comprueba que el total sea correcto."
    ],

    hints: [
      "Primero necesitas guardar la cantidad inicial de dinero.",
      "Después debes sumar los 20 soles a la cantidad que ya tienes.",
      "Puedes actualizar ahorros utilizando una asignación que sume el valor actual de ahorros más 20."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Variables",
      "Matemáticas"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe mostrar 50 como cantidad final de ahorros.",

    successCriteria: [
      "Guarda los 30 soles iniciales.",
      "Suma los 20 soles recibidos.",
      "Actualiza la variable ahorros.",
      "Muestra el total de 50."
    ]
  },


  {
    id: 8,
    topicId: 4,
    levelId: 4,
    number: 8,

    title: "Organiza una tienda",

    objective:
      "Representar información relacionada mediante diferentes variables y utilizarlas para presentar un registro.",

    statement:
      "Crea un pequeño registro de una tienda. Utiliza las variables producto, precio y cantidad. Guarda un nombre de producto, un precio numérico y una cantidad disponible. Después, muestra los tres datos.",

    instructions: [
      "Crea la variable producto y asigna un nombre.",
      "Crea la variable precio y asigna un valor numérico.",
      "Crea la variable cantidad y asigna una cantidad disponible.",
      "Prepara una instrucción para mostrar cada variable.",
      "Comprueba que la información esté completa."
    ],

    hints: [
      "El nombre del producto es un texto.",
      "El precio y la cantidad se representan mediante números.",
      "Crea tres variables con sus respectivos tipos y utiliza print() para mostrar cada una."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Variables"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe mostrar el nombre de un producto, su precio y la cantidad disponible.",

    successCriteria: [
      "Crea las tres variables.",
      "Utiliza texto para producto.",
      "Utiliza números para precio y cantidad.",
      "Presenta los tres datos."
    ]
  },


  // --------------------------------------------------------
  // NIVEL 5: EXPERTO
  // RETOS 09 Y 10
  // --------------------------------------------------------

  {
    id: 9,
    topicId: 4,
    levelId: 5,
    number: 9,

    title: "Construye un registro escolar",

    objective:
      "Integrar variables de diferentes tipos para representar información relacionada con un estudiante.",

    statement:
      "Construye un registro escolar utilizando cinco variables: nombre, grado, edad, seccion y cursos. Guarda información en cada una y después muestra todos los datos de manera organizada.",

    instructions: [
      "Crea la variable nombre y guarda un texto.",
      "Crea la variable grado y guarda un número.",
      "Crea la variable edad y guarda un número.",
      "Crea la variable seccion y guarda un texto.",
      "Crea la variable cursos y guarda un número.",
      "Utiliza print() para mostrar los cinco datos.",
      "Comprueba que cada variable tenga el tipo correcto."
    ],

    hints: [
      "Los nombres y las secciones se guardan como textos.",
      "El grado, la edad y la cantidad de cursos pueden guardarse como números.",
      "Crea cinco variables independientes y utiliza cinco instrucciones print() para presentar sus contenidos."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Variables"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe mostrar los cinco datos escolares almacenados en sus respectivas variables.",

    successCriteria: [
      "Crea las cinco variables.",
      "Asigna los tipos de datos adecuados.",
      "Muestra todos los contenidos.",
      "Organiza la información correctamente."
    ]
  },


  {
    id: 10,
    topicId: 4,
    levelId: 5,
    number: 10,

    title: "Diseña un sistema de puntos",

    objective:
      "Demostrar el dominio de las variables mediante la creación y actualización de diferentes valores.",

    statement:
      "Imagina que estás creando un sistema de puntos para un juego. El jugador comienza con 100 puntos, gana 50 puntos adicionales y después pierde 20 puntos. Construye un programa que actualice la variable puntos y muestre el resultado final.",

    instructions: [
      "Crea una variable llamada puntos.",
      "Asigna el valor inicial de 100.",
      "Actualiza puntos agregando 50.",
      "Vuelve a actualizar puntos restando 20.",
      "Muestra el valor final.",
      "Comprueba que todas las operaciones se hayan realizado en el orden correcto."
    ],

    hints: [
      "El jugador comienza con una cantidad inicial de puntos.",
      "Primero debes aumentar los puntos y después disminuirlos.",
      "Utiliza la misma variable puntos para guardar cada nuevo resultado. El valor final debe ser 130."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Variables",
      "Matemáticas"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe mostrar 130 como resultado final de los puntos del jugador.",

    successCriteria: [
      "Inicializa puntos con 100.",
      "Suma 50 puntos.",
      "Resta 20 puntos.",
      "Actualiza correctamente la variable.",
      "Muestra el resultado final de 130."
    ]
  }

);


/* ==========================================================
   TEMA 05: OPERACIONES MATEMÁTICAS
   CALCULAR CON PYTHON
   ========================================================== */

window.ACADEMIA.CHALLENGES.push(

  // --------------------------------------------------------
  // NIVEL 1: EXPLORADOR
  // RETOS 01 Y 02
  // --------------------------------------------------------

  {
    id: 1,
    topicId: 5,
    levelId: 1,
    number: 1,

    title: "Una suma sencilla",

    objective:
      "Reconocer el operador de suma y utilizarlo para calcular un resultado.",

    statement:
      "Construye un programa que sume los números 5 y 3. El resultado debe mostrarse en la pantalla.",

    instructions: [
      "Busca la categoría Matemáticas.",
      "Identifica el bloque de suma.",
      "Coloca el número 5 en el primer espacio.",
      "Coloca el número 3 en el segundo espacio.",
      "Conecta el resultado a un bloque de impresión."
    ],

    hints: [
      "La suma permite reunir dos cantidades.",
      "Busca el bloque que tiene el símbolo +.",
      "Conecta los valores 5 y 3 en el bloque de suma y muestra el resultado con print()."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Matemáticas"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe mostrar el resultado 8.",

    successCriteria: [
      "Utiliza el operador de suma.",
      "Introduce los valores correctos.",
      "Muestra el resultado 8."
    ]
  },


  {
    id: 2,
    topicId: 5,
    levelId: 1,
    number: 2,

    title: "Una resta sencilla",

    objective:
      "Reconocer el operador de resta y utilizarlo para calcular una diferencia.",

    statement:
      "Construye un programa que reste 4 a 12 y muestre el resultado.",

    instructions: [
      "Busca el bloque de resta.",
      "Coloca el número 12 como primer valor.",
      "Coloca el número 4 como segundo valor.",
      "Conecta la operación a un bloque de impresión.",
      "Comprueba el resultado."
    ],

    hints: [
      "La resta permite quitar una cantidad de otra.",
      "Busca el bloque que utiliza el símbolo -.",
      "Coloca 12 primero y 4 después. El resultado debe ser 8."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Matemáticas"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe mostrar el resultado 8.",

    successCriteria: [
      "Utiliza el operador de resta.",
      "Ordena correctamente los números.",
      "Muestra el resultado correcto."
    ]
  },


  // --------------------------------------------------------
  // NIVEL 2: CONSTRUCTOR
  // RETOS 03 Y 04
  // --------------------------------------------------------

  {
    id: 3,
    topicId: 5,
    levelId: 2,
    number: 3,

    title: "Multiplica cantidades",

    objective:
      "Utilizar el operador de multiplicación para calcular el resultado de dos cantidades.",

    statement:
      "Una caja contiene 6 lápices. Si tienes 4 cajas iguales, construye un programa que calcule cuántos lápices tienes en total.",

    instructions: [
      "Identifica la cantidad de lápices de cada caja.",
      "Identifica cuántas cajas tienes.",
      "Busca el bloque de multiplicación.",
      "Coloca los valores 6 y 4.",
      "Muestra el resultado de la operación."
    ],

    hints: [
      "Cada caja tiene la misma cantidad de lápices.",
      "Cuando una cantidad se repite varias veces puedes utilizar una multiplicación.",
      "Multiplica 6 por 4 y conecta el resultado a print()."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Matemáticas"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe mostrar que hay 24 lápices en total.",

    successCriteria: [
      "Identifica los dos valores.",
      "Utiliza la multiplicación.",
      "Muestra el resultado 24."
    ]
  },


  {
    id: 4,
    topicId: 5,
    levelId: 2,
    number: 4,

    title: "Reparte una cantidad",

    objective:
      "Aplicar el operador de división para repartir una cantidad en partes iguales.",

    statement:
      "Una maestra tiene 20 caramelos y quiere repartirlos por igual entre 5 estudiantes. Construye un programa que calcule cuántos caramelos recibirá cada estudiante.",

    instructions: [
      "Identifica la cantidad total de caramelos.",
      "Identifica la cantidad de estudiantes.",
      "Busca el bloque de división.",
      "Coloca 20 como primer valor.",
      "Coloca 5 como segundo valor.",
      "Muestra el resultado."
    ],

    hints: [
      "Repartir en partes iguales es una situación de división.",
      "Necesitas dividir la cantidad total entre el número de estudiantes.",
      "Divide 20 entre 5 y muestra el resultado con print()."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Matemáticas"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe mostrar que cada estudiante recibe 4 caramelos.",

    successCriteria: [
      "Identifica el total y los participantes.",
      "Utiliza la división.",
      "Muestra el resultado 4."
    ]
  },


  // --------------------------------------------------------
  // NIVEL 3: PROGRAMADOR
  // RETOS 05 Y 06
  // --------------------------------------------------------

  {
    id: 5,
    topicId: 5,
    levelId: 3,
    number: 5,

    title: "Calcula el total de una compra",

    objective:
      "Combinar operaciones de suma para calcular el costo de varios productos.",

    statement:
      "Compraste un cuaderno que cuesta 8 soles y un lápiz que cuesta 3 soles. Construye un programa que calcule cuánto debes pagar en total.",

    instructions: [
      "Identifica el precio del cuaderno.",
      "Identifica el precio del lápiz.",
      "Busca el bloque de suma.",
      "Coloca los valores 8 y 3.",
      "Conecta el resultado a print().",
      "Comprueba el total."
    ],

    hints: [
      "Debes reunir los precios de los dos productos.",
      "Para conocer el total, suma ambos precios.",
      "Realiza la operación 8 + 3 y muestra el resultado 11."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Matemáticas"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe mostrar que la compra cuesta 11 soles.",

    successCriteria: [
      "Identifica ambos precios.",
      "Utiliza la suma.",
      "Muestra el total de 11."
    ]
  },


  {
    id: 6,
    topicId: 5,
    levelId: 3,
    number: 6,

    title: "Calcula el área de un rectángulo",

    objective:
      "Aplicar la multiplicación para resolver un problema geométrico sencillo.",

    statement:
      "Un rectángulo tiene 8 centímetros de largo y 4 centímetros de ancho. Construye un programa que calcule su área multiplicando ambas medidas.",

    instructions: [
      "Identifica el largo del rectángulo.",
      "Identifica el ancho.",
      "Busca el bloque de multiplicación.",
      "Coloca los valores 8 y 4.",
      "Conecta el resultado a print().",
      "Comprueba el área calculada."
    ],

    hints: [
      "El área representa la superficie que ocupa una figura.",
      "Para un rectángulo se multiplica el largo por el ancho.",
      "Realiza la operación 8 × 4. El resultado representa 32 centímetros cuadrados."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Matemáticas"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe mostrar 32 como área del rectángulo.",

    successCriteria: [
      "Identifica las medidas.",
      "Utiliza la multiplicación.",
      "Muestra el resultado 32.",
      "Reconoce que se trata de un área."
    ]
  },


  // --------------------------------------------------------
  // NIVEL 4: RESOLUTOR
  // RETOS 07 Y 08
  // --------------------------------------------------------

  {
    id: 7,
    topicId: 5,
    levelId: 4,
    number: 7,

    title: "Calcula el vuelto",

    objective:
      "Seleccionar y aplicar la operación de resta para resolver una situación de compra.",

    statement:
      "Compras un producto que cuesta 27 soles y pagas con un billete de 50 soles. Construye un programa que calcule cuánto dinero debes recibir de vuelto.",

    instructions: [
      "Identifica cuánto cuesta el producto.",
      "Identifica cuánto dinero entregas.",
      "Determina qué operación necesitas realizar.",
      "Coloca los valores correspondientes en el bloque matemático.",
      "Muestra el resultado del cálculo.",
      "Comprueba que el vuelto sea correcto."
    ],

    hints: [
      "El vuelto es el dinero que queda después de pagar una compra.",
      "Debes quitar el precio del producto al dinero entregado.",
      "Realiza la operación 50 - 27 y muestra el resultado."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Matemáticas"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe mostrar 23 soles como vuelto.",

    successCriteria: [
      "Identifica el precio y el pago.",
      "Selecciona la resta.",
      "Utiliza correctamente los valores.",
      "Muestra el vuelto de 23."
    ]
  },


  {
    id: 8,
    topicId: 5,
    levelId: 4,
    number: 8,

    title: "Organiza una excursión",

    objective:
      "Resolver un problema que requiere combinar operaciones matemáticas.",

    statement:
      "Una excursión escolar necesita 4 autobuses. Cada autobús transporta 30 estudiantes. Construye un programa que calcule cuántos estudiantes pueden viajar en total. Después, calcula cuántos estudiantes viajarían si 15 no participan.",

    instructions: [
      "Identifica cuántos autobuses hay.",
      "Identifica la capacidad de cada autobús.",
      "Multiplica ambas cantidades.",
      "Guarda o utiliza el resultado obtenido.",
      "Resta los 15 estudiantes que no participan.",
      "Muestra ambos resultados."
    ],

    hints: [
      "Primero necesitas calcular la capacidad total de los autobuses.",
      "Después debes quitar a los estudiantes que no participarán.",
      "Realiza dos operaciones: 4 × 30 y después resta 15 al resultado."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Matemáticas",
      "Variables"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe mostrar una capacidad total de 120 estudiantes y un resultado final de 105 participantes.",

    successCriteria: [
      "Calcula la capacidad total.",
      "Utiliza la multiplicación.",
      "Realiza correctamente la resta.",
      "Muestra ambos resultados.",
      "Conserva el orden de las operaciones."
    ]
  },


  // --------------------------------------------------------
  // NIVEL 5: EXPERTO
  // RETOS 09 Y 10
  // --------------------------------------------------------

  {
    id: 9,
    topicId: 5,
    levelId: 5,
    number: 9,

    title: "Calcula el promedio de tres notas",

    objective:
      "Combinar suma y división para calcular el promedio de un conjunto pequeño de valores.",

    statement:
      "Un estudiante obtuvo las notas 16, 18 y 14. Construye un programa que sume las tres notas y divida el total entre 3 para calcular el promedio.",

    instructions: [
      "Identifica las tres notas.",
      "Realiza la suma de 16, 18 y 14.",
      "Divide el resultado entre 3.",
      "Conecta la operación final a print().",
      "Comprueba el promedio obtenido."
    ],

    hints: [
      "El promedio se calcula sumando los valores y dividiendo entre la cantidad de datos.",
      "Primero necesitas sumar las tres notas.",
      "Realiza (16 + 18 + 14) / 3. El resultado debe ser 16."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Matemáticas"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe mostrar 16 como promedio de las tres notas.",

    successCriteria: [
      "Suma las tres notas.",
      "Divide entre 3.",
      "Respeta el orden de las operaciones.",
      "Muestra el promedio 16."
    ]
  },


  {
    id: 10,
    topicId: 5,
    levelId: 5,
    number: 10,

    title: "Diseña una calculadora de compras",

    objective:
      "Integrar las cuatro operaciones matemáticas básicas en la resolución de una situación cotidiana.",

    statement:
      "Una tienda vende tres productos: un cuaderno de 8 soles, un libro de 15 soles y un lápiz de 3 soles. Construye un programa que calcule el total de los tres productos, la diferencia entre el precio del libro y el cuaderno, el costo de dos libros y el precio promedio de los tres productos.",

    instructions: [
      "Identifica los tres precios.",
      "Calcula el total de los tres productos mediante sumas.",
      "Calcula la diferencia entre el libro y el cuaderno.",
      "Calcula el costo de dos libros mediante multiplicación.",
      "Calcula el promedio de los tres precios.",
      "Muestra cada resultado con una instrucción print().",
      "Comprueba que todas las operaciones sean correctas."
    ],

    hints: [
      "Necesitas resolver cuatro cálculos diferentes.",
      "Puedes utilizar suma, resta, multiplicación y división.",
      "Los resultados esperados son: total 26, diferencia 7, dos libros 30 y promedio aproximado 8.67."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Matemáticas"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe mostrar cuatro resultados: total 26, diferencia 7, costo de dos libros 30 y promedio aproximado 8.67.",

    successCriteria: [
      "Calcula correctamente el total.",
      "Calcula la diferencia de precios.",
      "Utiliza multiplicación para dos libros.",
      "Calcula el promedio.",
      "Muestra los cuatro resultados."
    ]
  }

);


/* ==========================================================
   TEMA 06: ENTRADA DE DATOS
   LA FUNCIÓN input()
   ========================================================== */

window.ACADEMIA.CHALLENGES.push(

  // --------------------------------------------------------
  // NIVEL 1: EXPLORADOR
  // RETOS 01 Y 02
  // --------------------------------------------------------

  {
    id: 1,
    topicId: 6,
    levelId: 1,
    number: 1,

    title: "Haz una pregunta",

    objective:
      "Reconocer que input() permite solicitar información al usuario.",

    statement:
      "Construye un programa que pregunte al usuario cuál es su nombre. Utiliza un mensaje que diga: ¿Cómo te llamas?",

    instructions: [
      "Busca la categoría de entrada de datos.",
      "Identifica el bloque que permite solicitar información.",
      "Escribe la pregunta ¿Cómo te llamas?.",
      "Coloca el bloque dentro del programa.",
      "Observa cómo se genera la instrucción input()."
    ],

    hints: [
      "Un programa puede hacer preguntas para recibir información.",
      "Necesitas un bloque que permita escribir una respuesta.",
      "Utiliza el bloque que genera input() y escribe la pregunta como mensaje."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Variables"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe mostrar la pregunta ¿Cómo te llamas? y permitir que el usuario escriba una respuesta.",

    successCriteria: [
      "Utiliza una entrada de datos.",
      "Escribe correctamente la pregunta.",
      "Permite introducir una respuesta."
    ]
  },


  {
    id: 2,
    topicId: 6,
    levelId: 1,
    number: 2,

    title: "Pregunta por tu color favorito",

    objective:
      "Utilizar input() para solicitar un dato de texto al usuario.",

    statement:
      "Construye un programa que pregunte cuál es el color favorito del usuario. La pregunta debe ser: ¿Cuál es tu color favorito?",

    instructions: [
      "Busca el bloque que permite recibir información.",
      "Escribe la pregunta solicitada.",
      "Agrega el bloque al programa.",
      "Comprueba que se pueda escribir una respuesta."
    ],

    hints: [
      "El programa necesita solicitar una respuesta al usuario.",
      "La respuesta será un texto con el nombre de un color.",
      "Utiliza input() con la pregunta ¿Cuál es tu color favorito?."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Variables"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe preguntar por el color favorito y permitir introducir una respuesta.",

    successCriteria: [
      "Utiliza input().",
      "Muestra la pregunta correctamente.",
      "Permite escribir una respuesta."
    ]
  },


  // --------------------------------------------------------
  // NIVEL 2: CONSTRUCTOR
  // RETOS 03 Y 04
  // --------------------------------------------------------

  {
    id: 3,
    topicId: 6,
    levelId: 2,
    number: 3,

    title: "Guarda tu nombre",

    objective:
      "Almacenar en una variable la información recibida mediante input().",

    statement:
      "Construye un programa que pregunte el nombre del usuario y guarde su respuesta en una variable llamada nombre. Después, muestra el contenido de la variable.",

    instructions: [
      "Crea una variable llamada nombre.",
      "Busca el bloque de entrada de datos.",
      "Escribe la pregunta ¿Cómo te llamas?.",
      "Conecta la entrada de datos con la variable nombre.",
      "Utiliza print() para mostrar el contenido de nombre."
    ],

    hints: [
      "Necesitas una variable para guardar la respuesta.",
      "La entrada de datos debe estar conectada a la asignación de la variable.",
      "Asigna input('¿Cómo te llamas?') a nombre y después utiliza print(nombre)."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Variables"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe solicitar el nombre, almacenarlo en nombre y mostrar la respuesta introducida.",

    successCriteria: [
      "Crea la variable nombre.",
      "Utiliza input() para recibir el dato.",
      "Guarda la respuesta en la variable.",
      "Muestra el contenido de nombre."
    ]
  },


  {
    id: 4,
    topicId: 6,
    levelId: 2,
    number: 4,

    title: "Pregunta por tu ciudad",

    objective:
      "Utilizar variables e input() para recibir y almacenar información textual.",

    statement:
      "Crea un programa que pregunte en qué ciudad vive el usuario. Guarda la respuesta en una variable llamada ciudad y después muestra el contenido.",

    instructions: [
      "Crea la variable ciudad.",
      "Prepara una entrada de datos.",
      "Escribe la pregunta ¿En qué ciudad vives?.",
      "Guarda la respuesta en ciudad.",
      "Utiliza print() para mostrar la respuesta."
    ],

    hints: [
      "El programa necesita guardar el nombre de una ciudad.",
      "La respuesta se recibe mediante input().",
      "Asigna la respuesta de input() a la variable ciudad y después muestra ciudad."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Variables"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe solicitar la ciudad, almacenar la respuesta y mostrarla en pantalla.",

    successCriteria: [
      "Crea la variable ciudad.",
      "Solicita información mediante input().",
      "Guarda la respuesta.",
      "Muestra el contenido de la variable."
    ]
  },


  // --------------------------------------------------------
  // NIVEL 3: PROGRAMADOR
  // RETOS 05 Y 06
  // --------------------------------------------------------

  {
    id: 5,
    topicId: 6,
    levelId: 3,
    number: 5,

    title: "Crea una presentación interactiva",

    objective:
      "Combinar varias entradas de datos para recibir información del usuario.",

    statement:
      "Construye un programa que pregunte el nombre y la ciudad del usuario. Guarda las respuestas en las variables nombre y ciudad. Después, muestra ambas respuestas.",

    instructions: [
      "Crea la variable nombre.",
      "Solicita el nombre utilizando input().",
      "Guarda la respuesta en nombre.",
      "Crea la variable ciudad.",
      "Solicita la ciudad utilizando input().",
      "Guarda la respuesta en ciudad.",
      "Muestra ambas variables."
    ],

    hints: [
      "Necesitas realizar dos preguntas diferentes.",
      "Cada respuesta debe guardarse en una variable independiente.",
      "Utiliza dos instrucciones input(), una para nombre y otra para ciudad, y después muestra ambas variables."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Variables"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe solicitar dos datos y mostrar el nombre y la ciudad introducidos por el usuario.",

    successCriteria: [
      "Solicita el nombre.",
      "Solicita la ciudad.",
      "Guarda ambas respuestas.",
      "Muestra los dos datos."
    ]
  },


  {
    id: 6,
    topicId: 6,
    levelId: 3,
    number: 6,

    title: "Crea una ficha de mascota interactiva",

    objective:
      "Recibir diferentes datos de texto y almacenarlos en variables.",

    statement:
      "Construye un programa que pregunte el nombre y el tipo de mascota del usuario. Guarda las respuestas en las variables nombre_mascota y tipo_mascota. Después, muestra ambas respuestas.",

    instructions: [
      "Crea la variable nombre_mascota.",
      "Pregunta cómo se llama la mascota.",
      "Guarda la respuesta en nombre_mascota.",
      "Crea la variable tipo_mascota.",
      "Pregunta qué tipo de mascota tiene.",
      "Guarda la respuesta en tipo_mascota.",
      "Muestra los dos datos."
    ],

    hints: [
      "El nombre de la mascota y su tipo son datos de texto.",
      "Cada pregunta necesita recibir una respuesta.",
      "Utiliza dos entradas input() y guarda cada respuesta en su variable correspondiente."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Variables"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe solicitar el nombre y tipo de mascota y mostrar las respuestas introducidas.",

    successCriteria: [
      "Solicita el nombre de la mascota.",
      "Solicita el tipo de mascota.",
      "Guarda las respuestas en variables diferentes.",
      "Muestra ambas respuestas."
    ]
  },


  // --------------------------------------------------------
  // NIVEL 4: RESOLUTOR
  // RETOS 07 Y 08
  // --------------------------------------------------------

  {
    id: 7,
    topicId: 6,
    levelId: 4,
    number: 7,

    title: "Encuesta de preferencias",

    objective:
      "Diseñar una pequeña encuesta utilizando varias entradas de información.",

    statement:
      "Construye una encuesta que pregunte el nombre del usuario, su deporte favorito y su comida favorita. Guarda cada respuesta en una variable y después muestra toda la información.",

    instructions: [
      "Crea una variable para el nombre.",
      "Pregunta el nombre del usuario.",
      "Crea una variable para el deporte favorito.",
      "Pregunta cuál es su deporte favorito.",
      "Crea una variable para la comida favorita.",
      "Pregunta cuál es su comida favorita.",
      "Muestra las tres respuestas en pantalla."
    ],

    hints: [
      "Una encuesta necesita formular preguntas diferentes.",
      "Cada respuesta debe almacenarse en su propia variable.",
      "Utiliza tres instrucciones input() y tres variables: nombre, deporte y comida."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Variables"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe solicitar tres respuestas y mostrar los datos de la encuesta.",

    successCriteria: [
      "Realiza tres preguntas.",
      "Utiliza tres variables.",
      "Guarda correctamente las respuestas.",
      "Muestra los resultados."
    ]
  },


  {
    id: 8,
    topicId: 6,
    levelId: 4,
    number: 8,

    title: "Registro de una compra",

    objective:
      "Organizar varias entradas de texto para construir un registro interactivo.",

    statement:
      "Construye un programa que pregunte qué producto desea comprar el usuario, de qué color lo quiere y en qué tienda piensa comprarlo. Guarda las respuestas en variables y muestra el registro completo.",

    instructions: [
      "Crea una variable llamada producto.",
      "Pregunta qué producto desea comprar.",
      "Crea una variable llamada color.",
      "Pregunta qué color prefiere.",
      "Crea una variable llamada tienda.",
      "Pregunta en qué tienda piensa comprarlo.",
      "Muestra las tres respuestas."
    ],

    hints: [
      "Cada pregunta representa un dato diferente de la compra.",
      "Las tres respuestas son textos que deben almacenarse por separado.",
      "Utiliza las variables producto, color y tienda para guardar las respuestas de tres entradas input()."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Variables"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe solicitar tres datos de la compra y mostrarlos organizadamente.",

    successCriteria: [
      "Solicita el producto.",
      "Solicita el color.",
      "Solicita la tienda.",
      "Guarda cada respuesta.",
      "Muestra los tres datos."
    ]
  },


  // --------------------------------------------------------
  // NIVEL 5: EXPERTO
  // RETOS 09 Y 10
  // --------------------------------------------------------

  {
    id: 9,
    topicId: 6,
    levelId: 5,
    number: 9,

    title: "Crea una entrevista",

    objective:
      "Integrar diferentes preguntas y respuestas para construir una interacción organizada.",

    statement:
      "Construye un pequeño programa de entrevista. Debe preguntar el nombre del entrevistado, su edad, su ocupación y su pasatiempo favorito. Guarda todas las respuestas en variables y muestra una presentación con la información recibida.",

    instructions: [
      "Crea una variable llamada nombre.",
      "Solicita el nombre del entrevistado.",
      "Crea una variable llamada edad.",
      "Solicita su edad.",
      "Crea una variable llamada ocupacion.",
      "Solicita su ocupación.",
      "Crea una variable llamada pasatiempo.",
      "Solicita su pasatiempo favorito.",
      "Muestra las cuatro respuestas mediante print()."
    ],

    hints: [
      "Una entrevista utiliza preguntas para conocer a una persona.",
      "Cada pregunta necesita su propia variable.",
      "Utiliza cuatro entradas input() y cuatro variables para almacenar las respuestas. En este tema, la edad también se recibirá como texto."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Variables"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe solicitar cuatro respuestas y mostrar una presentación del entrevistado.",

    successCriteria: [
      "Realiza las cuatro preguntas.",
      "Crea cuatro variables.",
      "Guarda todas las respuestas.",
      "Muestra los cuatro datos.",
      "Organiza la presentación correctamente."
    ]
  },


  {
    id: 10,
    topicId: 6,
    levelId: 5,
    number: 10,

    title: "Diseña un formulario interactivo",

    objective:
      "Demostrar el dominio de input() y las variables mediante la creación de un formulario de registro.",

    statement:
      "Diseña un programa que registre información básica de un estudiante. Debe solicitar nombre, apellido, grado, sección, ciudad y pasatiempo favorito. Guarda todas las respuestas en variables y presenta un resumen del registro.",

    instructions: [
      "Crea una variable para el nombre.",
      "Solicita el nombre del estudiante.",
      "Crea una variable para el apellido.",
      "Solicita el apellido.",
      "Crea una variable para el grado.",
      "Solicita el grado.",
      "Crea una variable para la sección.",
      "Solicita la sección.",
      "Crea una variable para la ciudad.",
      "Solicita la ciudad.",
      "Crea una variable para el pasatiempo.",
      "Solicita el pasatiempo favorito.",
      "Muestra todos los datos mediante print()."
    ],

    hints: [
      "Un formulario permite recoger varios datos de una persona.",
      "Cada pregunta debe guardar su respuesta en una variable independiente.",
      "Crea seis variables y utiliza seis entradas input(). Todas las respuestas serán textos en este ejercicio."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Variables"
    ],

    initialBlocks: null,

    expectedBehavior:
      "El programa debe solicitar seis datos y mostrar un resumen completo del estudiante.",

    successCriteria: [
      "Solicita los seis datos.",
      "Crea seis variables.",
      "Guarda correctamente todas las respuestas.",
      "Muestra el resumen completo.",
      "Organiza la información claramente."
    ]
  }

);


/* ==========================================================
   FIN DEL ARCHIVO 2
   TEMAS 04, 05 Y 06
   30 RETOS REGISTRADOS
   ========================================================== */
