
window.ACADEMIA = window.ACADEMIA || {};
window.ACADEMIA.CHALLENGES = window.ACADEMIA.CHALLENGES || [];

window.ACADEMIA.CHALLENGES.push(

  // =========================================================================
  // TEMA 10: CONDICIONES ALTERNATIVAS (IF, ELSE, ELIF)
  // RETOS 1 AL 10
  // =========================================================================

  {
    id: 1,
    topicId: 10,
    levelId: 1,
    number: 1,
    title: "¿Es mayor o menor?",
    objective: "Comprender cómo utilizar if y else para elegir entre dos resultados.",
    statement: "Crea un programa que revise si un número es mayor o igual que 10. Si cumple la condición, debe mostrar 'Es mayor o igual que 10'. Si no, debe mostrar 'Es menor que 10'.",
    instructions: [
      "Crea una variable llamada numero y asígnale el valor 15.",
      "Utiliza una condición if para comprobar si numero es mayor o igual que 10.",
      "Dentro de if, muestra el mensaje 'Es mayor o igual que 10'.",
      "Agrega else para mostrar 'Es menor que 10' cuando la condición no se cumpla."
    ],
    hints: [
      "Recuerda que if permite comprobar una condición.",
      "El símbolo >= significa mayor o igual que.",
      "else permite indicar qué debe suceder cuando la condición es falsa."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Decisiones"],
    initialBlocks: null,
    expectedBehavior: "Con numero = 15, debe mostrar 'Es mayor o igual que 10'. Si cambias el valor a 5, debe mostrar 'Es menor que 10'."
  },

  {
    id: 2,
    topicId: 10,
    levelId: 1,
    number: 2,
    title: "Número positivo o negativo",
    objective: "Reconocer cómo una estructura if-else permite obtener uno de dos resultados.",
    statement: "Crea un programa que compruebe si un número es positivo. Si es positivo, muestra 'Número positivo'. En caso contrario, muestra 'Número cero o negativo'.",
    instructions: [
      "Crea una variable llamada numero con el valor 8.",
      "Comprueba si numero es mayor que 0.",
      "Si la condición se cumple, muestra 'Número positivo'.",
      "Utiliza else para mostrar 'Número cero o negativo'."
    ],
    hints: [
      "Un número positivo es mayor que cero.",
      "Utiliza el operador > para comparar el número con 0.",
      "La estructura else contiene el mensaje alternativo."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Decisiones"],
    initialBlocks: null,
    expectedBehavior: "Con numero = 8, muestra 'Número positivo'. Con numero = -3 o 0, muestra 'Número cero o negativo'."
  },

  {
    id: 3,
    topicId: 10,
    levelId: 2,
    number: 3,
    title: "¿Puede ingresar?",
    objective: "Aplicar if-else para comprobar una edad y tomar una decisión.",
    statement: "Un establecimiento permite el ingreso a personas de 18 años o más. Crea un programa que revise la edad y muestre si la persona puede ingresar.",
    instructions: [
      "Crea una variable llamada edad con el valor 20.",
      "Comprueba si edad es mayor o igual que 18.",
      "Si cumple la condición, muestra 'Puede ingresar'.",
      "Si no cumple, muestra 'No puede ingresar'."
    ],
    hints: [
      "La edad mínima es 18 años.",
      "Utiliza el operador >= para comprobar la edad.",
      "Recuerda incluir los dos resultados: if y else."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Decisiones"],
    initialBlocks: null,
    expectedBehavior: "Con edad = 20, muestra 'Puede ingresar'. Con edad = 15, muestra 'No puede ingresar'."
  },

  {
    id: 4,
    topicId: 10,
    levelId: 2,
    number: 4,
    title: "Aprobado o desaprobado",
    objective: "Utilizar una condición alternativa para clasificar una calificación.",
    statement: "Crea un programa que revise una nota. Si la nota es 11 o más, muestra 'Aprobado'. Si es menor que 11, muestra 'Desaprobado'.",
    instructions: [
      "Crea una variable llamada nota con el valor 15.",
      "Comprueba si nota es mayor o igual que 11.",
      "Si cumple la condición, muestra 'Aprobado'.",
      "Agrega else para mostrar 'Desaprobado'."
    ],
    hints: [
      "La nota mínima para aprobar en este ejercicio es 11.",
      "Utiliza >= para comprobar si la nota alcanza el mínimo.",
      "El mensaje alternativo debe estar dentro de else."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Decisiones"],
    initialBlocks: null,
    expectedBehavior: "Con nota = 15, muestra 'Aprobado'. Con nota = 8, muestra 'Desaprobado'."
  },

  {
    id: 5,
    topicId: 10,
    levelId: 3,
    number: 5,
    title: "Clasificador de temperaturas",
    objective: "Aplicar una condición alternativa para clasificar una temperatura.",
    statement: "Crea un programa que revise una temperatura. Si es menor que 20, muestra 'Hace frío'. En caso contrario, muestra 'Temperatura agradable'.",
    instructions: [
      "Crea una variable llamada temperatura con el valor 16.",
      "Comprueba si temperatura es menor que 20.",
      "Si se cumple, muestra 'Hace frío'.",
      "Si no se cumple, muestra 'Temperatura agradable'."
    ],
    hints: [
      "Una temperatura menor que 20 cumple la condición.",
      "Utiliza el operador <.",
      "Usa else para mostrar el segundo mensaje."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Decisiones"],
    initialBlocks: null,
    expectedBehavior: "Con temperatura = 16, muestra 'Hace frío'. Con temperatura = 25, muestra 'Temperatura agradable'."
  },

  {
    id: 6,
    topicId: 10,
    levelId: 3,
    number: 6,
    title: "Descuento por compra",
    objective: "Resolver una situación cotidiana mediante if-else.",
    statement: "Una tienda ofrece un descuento cuando la compra es de 100 soles o más. Crea un programa que indique si corresponde aplicar el descuento.",
    instructions: [
      "Crea una variable llamada compra con el valor 150.",
      "Comprueba si compra es mayor o igual que 100.",
      "Si cumple, muestra 'Tiene descuento'.",
      "Si no cumple, muestra 'No tiene descuento'."
    ],
    hints: [
      "El descuento comienza cuando la compra alcanza los 100 soles.",
      "Compara la variable compra con el número 100.",
      "Utiliza if para el descuento y else para el caso contrario."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Decisiones"],
    initialBlocks: null,
    expectedBehavior: "Con compra = 150, muestra 'Tiene descuento'. Con compra = 80, muestra 'No tiene descuento'."
  },

  {
    id: 7,
    topicId: 10,
    levelId: 4,
    number: 7,
    title: "Clasificación de calificaciones",
    objective: "Comprender cómo utilizar elif para evaluar varias posibilidades.",
    statement: "Crea un programa que clasifique una nota en tres resultados: si es 18 o más, muestra 'Excelente'; si es 11 o más, muestra 'Aprobado'; de lo contrario, muestra 'Desaprobado'.",
    instructions: [
      "Crea una variable llamada nota con el valor 17.",
      "Comprueba primero si nota es mayor o igual que 18.",
      "Utiliza elif para comprobar si nota es mayor o igual que 11.",
      "Utiliza else para mostrar el resultado cuando ninguna condición se cumpla."
    ],
    hints: [
      "elif permite comprobar otra condición cuando la anterior es falsa.",
      "Evalúa primero la nota más alta.",
      "La última alternativa puede resolverse con else."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Decisiones"],
    initialBlocks: null,
    expectedBehavior: "Con nota = 17, muestra 'Aprobado'. Con nota = 19, muestra 'Excelente'. Con nota = 9, muestra 'Desaprobado'."
  },

  {
    id: 8,
    topicId: 10,
    levelId: 4,
    number: 8,
    title: "Clasificador de edades",
    objective: "Construir una clasificación utilizando if, elif y else.",
    statement: "Crea un programa que clasifique una edad: menor de 12 años es 'Niño'; desde 12 hasta antes de 18 es 'Adolescente'; y desde 18 años es 'Adulto'.",
    instructions: [
      "Crea una variable llamada edad con el valor 14.",
      "Comprueba si edad es menor que 12.",
      "Utiliza elif para comprobar si edad es menor que 18.",
      "Utiliza else para clasificar las edades restantes.",
      "Muestra el mensaje correspondiente a cada resultado."
    ],
    hints: [
      "Primero comprueba si la edad es menor que 12.",
      "Si no es niño, comprueba si todavía es menor que 18.",
      "Las edades que no cumplen ninguna condición anterior llegan a else."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Decisiones"],
    initialBlocks: null,
    expectedBehavior: "Con edad = 14, muestra 'Adolescente'. Con edad = 8, muestra 'Niño'. Con edad = 20, muestra 'Adulto'."
  },

  {
    id: 9,
    topicId: 10,
    levelId: 5,
    number: 9,
    title: "Calculadora de niveles",
    objective: "Integrar varias condiciones alternativas para clasificar resultados.",
    statement: "Crea un programa que clasifique un puntaje: 90 o más es 'Nivel A'; 70 o más es 'Nivel B'; 50 o más es 'Nivel C'; y cualquier valor menor es 'Nivel D'.",
    instructions: [
      "Crea una variable llamada puntaje con el valor 75.",
      "Comprueba primero si puntaje es mayor o igual que 90.",
      "Agrega elif para comprobar si es mayor o igual que 70.",
      "Agrega otro elif para comprobar si es mayor o igual que 50.",
      "Utiliza else para los puntajes restantes."
    ],
    hints: [
      "Necesitas tres condiciones y una alternativa final.",
      "Comienza comprobando el puntaje más alto.",
      "Cada elif se evalúa cuando las condiciones anteriores son falsas."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Decisiones"],
    initialBlocks: null,
    expectedBehavior: "Con puntaje = 75, muestra 'Nivel B'. Los valores 95, 60 y 40 deben mostrar 'Nivel A', 'Nivel C' y 'Nivel D', respectivamente."
  },

  {
    id: 10,
    topicId: 10,
    levelId: 5,
    number: 10,
    title: "Sistema de clasificación escolar",
    objective: "Resolver un problema integrador utilizando condiciones alternativas.",
    statement: "Una institución clasifica los resultados de sus estudiantes: 18 a 20 es 'AD'; 14 a 17 es 'A'; 11 a 13 es 'B'; y de 0 a 10 es 'C'. Crea un programa que muestre la clasificación según una nota.",
    instructions: [
      "Crea una variable llamada nota con el valor 16.",
      "Comprueba si nota es mayor o igual que 18.",
      "Agrega elif para comprobar si nota es mayor o igual que 14.",
      "Agrega otro elif para comprobar si nota es mayor o igual que 11.",
      "Utiliza else para mostrar 'C'.",
      "Muestra la clasificación obtenida."
    ],
    hints: [
      "Organiza las condiciones desde la nota más alta hasta la más baja.",
      "No necesitas comprobar el límite superior de cada rango si ordenas correctamente las condiciones.",
      "La última alternativa debe cubrir todas las notas restantes."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Decisiones"],
    initialBlocks: null,
    expectedBehavior: "Con nota = 16, muestra 'A'. Las notas 19, 12 y 8 deben mostrar 'AD', 'B' y 'C', respectivamente."
  },

  // =========================================================================
  // TEMA 11: OPERADORES LÓGICOS (AND, OR, NOT)
  // RETOS 1 AL 10
  // =========================================================================

  {
    id: 1,
    topicId: 11,
    levelId: 1,
    number: 1,
    title: "Dos condiciones verdaderas",
    objective: "Comprender el funcionamiento del operador lógico and.",
    statement: "Crea un programa que compruebe si una persona tiene 18 años o más y, además, tiene permiso. Si ambas condiciones se cumplen, muestra 'Puede ingresar'.",
    instructions: [
      "Crea una variable edad con el valor 20.",
      "Crea una variable permiso con el valor True.",
      "Comprueba si edad es mayor o igual que 18.",
      "Utiliza and para comprobar también si permiso es True.",
      "Si ambas condiciones se cumplen, muestra 'Puede ingresar'."
    ],
    hints: [
      "and significa que las dos condiciones deben ser verdaderas.",
      "La primera condición revisa la edad.",
      "La segunda condición revisa el permiso."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Decisiones"],
    initialBlocks: null,
    expectedBehavior: "Con edad = 20 y permiso = True, muestra 'Puede ingresar'. Si cualquiera de las condiciones es falsa, no debe mostrar ese mensaje."
  },

  {
    id: 2,
    topicId: 11,
    levelId: 1,
    number: 2,
    title: "Una condición es suficiente",
    objective: "Comprender cómo funciona el operador lógico or.",
    statement: "Crea un programa que permita participar en un juego si una persona tiene una invitación o está registrada. Si cumple al menos una condición, muestra 'Puede participar'.",
    instructions: [
      "Crea una variable invitacion con el valor False.",
      "Crea una variable registrado con el valor True.",
      "Utiliza or para unir ambas condiciones.",
      "Si alguna condición es verdadera, muestra 'Puede participar'."
    ],
    hints: [
      "or significa que basta con una condición verdadera.",
      "Puedes utilizar valores True y False.",
      "Comprueba qué sucede cuando solo una variable es True."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Decisiones"],
    initialBlocks: null,
    expectedBehavior: "Con invitacion = False y registrado = True, muestra 'Puede participar'. También debe permitir participar cuando ambas condiciones son True."
  },

  {
    id: 3,
    topicId: 11,
    levelId: 2,
    number: 3,
    title: "Acceso con dos requisitos",
    objective: "Aplicar and para comprobar dos requisitos al mismo tiempo.",
    statement: "Un estudiante puede utilizar una computadora si tiene una cuenta institucional y autorización. Crea un programa que compruebe ambos requisitos.",
    instructions: [
      "Crea una variable cuenta con el valor True.",
      "Crea una variable autorizacion con el valor True.",
      "Utiliza and para comprobar los dos requisitos.",
      "Si ambos son verdaderos, muestra 'Acceso permitido'.",
      "En caso contrario, muestra 'Acceso denegado'."
    ],
    hints: [
      "Los dos requisitos son obligatorios.",
      "Utiliza and para unir las condiciones.",
      "Puedes utilizar else para mostrar el mensaje contrario."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Decisiones"],
    initialBlocks: null,
    expectedBehavior: "Con cuenta = True y autorizacion = True, muestra 'Acceso permitido'. Si uno de los dos valores es False, muestra 'Acceso denegado'."
  },

  {
    id: 4,
    topicId: 11,
    levelId: 2,
    number: 4,
    title: "Descuento especial",
    objective: "Aplicar or para comprobar condiciones alternativas.",
    statement: "Una tienda ofrece un descuento a los clientes que tienen una tarjeta especial o que realizan una compra de 200 soles o más. Crea un programa que compruebe si corresponde el descuento.",
    instructions: [
      "Crea una variable tarjeta con el valor False.",
      "Crea una variable compra con el valor 250.",
      "Comprueba si tarjeta es True o compra es mayor o igual que 200.",
      "Si alguna condición se cumple, muestra 'Descuento disponible'.",
      "Utiliza else para mostrar 'Sin descuento'."
    ],
    hints: [
      "El cliente solo necesita cumplir uno de los requisitos.",
      "Utiliza or para unir las dos condiciones.",
      "La compra debe compararse con 200."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Decisiones"],
    initialBlocks: null,
    expectedBehavior: "Con tarjeta = False y compra = 250, muestra 'Descuento disponible'. Si tarjeta = False y compra = 100, muestra 'Sin descuento'."
  },

  {
    id: 5,
    topicId: 11,
    levelId: 3,
    number: 5,
    title: "Comprobar lo contrario",
    objective: "Comprender el uso del operador lógico not.",
    statement: "Crea un programa que revise si una puerta no está cerrada. Si la variable cerrada es False, muestra 'La puerta está abierta'. En caso contrario, muestra 'La puerta está cerrada'.",
    instructions: [
      "Crea una variable llamada cerrada con el valor False.",
      "Utiliza not para comprobar que cerrada no es verdadera.",
      "Si se cumple, muestra 'La puerta está abierta'.",
      "Utiliza else para mostrar 'La puerta está cerrada'."
    ],
    hints: [
      "not cambia el resultado lógico al valor contrario.",
      "Si cerrada es False, not cerrada será True.",
      "Utiliza if y else para mostrar los dos mensajes."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Decisiones"],
    initialBlocks: null,
    expectedBehavior: "Con cerrada = False, muestra 'La puerta está abierta'. Con cerrada = True, muestra 'La puerta está cerrada'."
  },

  {
    id: 6,
    topicId: 11,
    levelId: 3,
    number: 6,
    title: "¿Está fuera del horario?",
    objective: "Combinar condiciones con operadores lógicos para resolver una situación.",
    statement: "Una biblioteca está abierta desde las 8 hasta antes de las 18 horas. Crea un programa que indique si está abierta. Debe estar cerrada cuando la hora sea menor que 8 o mayor o igual que 18.",
    instructions: [
      "Crea una variable llamada hora con el valor 10.",
      "Comprueba si hora es menor que 8.",
      "Comprueba también si hora es mayor o igual que 18.",
      "Utiliza or para unir las condiciones de cierre.",
      "Si alguna se cumple, muestra 'Biblioteca cerrada'. En caso contrario, muestra 'Biblioteca abierta'."
    ],
    hints: [
      "Hay dos situaciones en las que la biblioteca está cerrada.",
      "Utiliza or porque basta con cumplir una de ellas.",
      "Si ninguna condición de cierre se cumple, la biblioteca está abierta."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Decisiones"],
    initialBlocks: null,
    expectedBehavior: "Con hora = 10, muestra 'Biblioteca abierta'. Con hora = 7 o 18, muestra 'Biblioteca cerrada'."
  },

  {
    id: 7,
    topicId: 11,
    levelId: 4,
    number: 7,
    title: "Ingreso al concurso",
    objective: "Combinar and y or en una condición lógica.",
    statement: "Para ingresar a un concurso, un estudiante debe tener 12 años o más y contar con una autorización de su familia o de su docente. Crea un programa que compruebe estos requisitos.",
    instructions: [
      "Crea una variable edad con el valor 13.",
      "Crea una variable autorizacion_familia con el valor False.",
      "Crea una variable autorizacion_docente con el valor True.",
      "Comprueba si la edad es mayor o igual que 12.",
      "Utiliza or para comprobar si tiene alguna de las dos autorizaciones.",
      "Combina las condiciones con and para decidir si puede ingresar."
    ],
    hints: [
      "La edad mínima es un requisito obligatorio.",
      "La autorización puede provenir de la familia o del docente.",
      "La estructura general necesita una condición con and y otra con or."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Decisiones"],
    initialBlocks: null,
    expectedBehavior: "Con edad = 13 y autorización del docente, muestra 'Puede participar'. Si la edad es menor que 12 o no tiene ninguna autorización, muestra 'No puede participar'."
  },

  {
    id: 8,
    topicId: 11,
    levelId: 4,
    number: 8,
    title: "Alerta de temperatura",
    objective: "Utilizar operadores lógicos para detectar valores fuera de un rango.",
    statement: "Un sistema debe mostrar una alerta cuando la temperatura sea menor que 10 grados o mayor que 30 grados. Crea un programa que detecte esas situaciones.",
    instructions: [
      "Crea una variable llamada temperatura con el valor 35.",
      "Comprueba si temperatura es menor que 10.",
      "Comprueba si temperatura es mayor que 30.",
      "Utiliza or para unir las condiciones.",
      "Si alguna se cumple, muestra 'Alerta de temperatura'.",
      "En caso contrario, muestra 'Temperatura normal'."
    ],
    hints: [
      "La alerta aparece fuera del rango permitido.",
      "Existen dos formas de estar fuera del rango.",
      "Utiliza or para unir las dos comparaciones."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Decisiones"],
    initialBlocks: null,
    expectedBehavior: "Con temperatura = 35 o 5, muestra 'Alerta de temperatura'. Con temperatura = 20, muestra 'Temperatura normal'."
  },

  {
    id: 9,
    topicId: 11,
    levelId: 5,
    number: 9,
    title: "Verificador de acceso",
    objective: "Integrar and, or y not para comprobar distintas condiciones.",
    statement: "Un sistema permite el acceso cuando el usuario está registrado y no está bloqueado. Crea un programa que compruebe ambas condiciones.",
    instructions: [
      "Crea una variable registrado con el valor True.",
      "Crea una variable bloqueado con el valor False.",
      "Comprueba que registrado sea True.",
      "Utiliza not para comprobar que bloqueado sea False.",
      "Combina ambas comprobaciones con and.",
      "Muestra 'Acceso permitido' o 'Acceso denegado'."
    ],
    hints: [
      "El usuario debe estar registrado.",
      "Además, no debe estar bloqueado.",
      "La condición necesita and y not."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Decisiones"],
    initialBlocks: null,
    expectedBehavior: "Con registrado = True y bloqueado = False, muestra 'Acceso permitido'. Si no está registrado o está bloqueado, muestra 'Acceso denegado'."
  },

  {
    id: 10,
    topicId: 11,
    levelId: 5,
    number: 10,
    title: "Control de requisitos",
    objective: "Resolver un problema integrador utilizando operadores lógicos.",
    statement: "Un estudiante puede participar en una actividad si tiene una nota de 11 o más y, además, tiene autorización familiar o autorización docente. Construye un programa que compruebe todos los requisitos.",
    instructions: [
      "Crea una variable nota con el valor 15.",
      "Crea una variable autorizacion_familia con el valor False.",
      "Crea una variable autorizacion_docente con el valor True.",
      "Comprueba si nota es mayor o igual que 11.",
      "Utiliza or para comprobar las autorizaciones.",
      "Combina ambas partes con and.",
      "Muestra 'Puede participar' o 'No puede participar'."
    ],
    hints: [
      "La nota mínima debe cumplirse siempre.",
      "La autorización puede ser familiar o docente.",
      "Combina una comparación numérica con una condición lógica.",
      "Recuerda que and exige que las dos partes principales sean verdaderas."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Decisiones"],
    initialBlocks: null,
    expectedBehavior: "Con nota = 15 y autorización docente, muestra 'Puede participar'. Si la nota es menor que 11 o no tiene ninguna autorización, muestra 'No puede participar'."
  },

  // =========================================================================
  // TEMA 12: DECISIONES COMBINADAS
  // RETOS 1 AL 10
  // =========================================================================

  {
    id: 1,
    topicId: 12,
    levelId: 1,
    number: 1,
    title: "Dos decisiones seguidas",
    objective: "Comprender cómo utilizar más de una estructura condicional en un programa.",
    statement: "Crea un programa que revise una nota. Primero debe comprobar si el estudiante aprobó. Después, debe comprobar si obtuvo una nota de 18 o más para mostrar 'Excelente'.",
    instructions: [
      "Crea una variable llamada nota con el valor 19.",
      "Utiliza una primera condición para comprobar si nota es mayor o igual que 11.",
      "Si aprobó, muestra 'Aprobado'.",
      "Dentro de esa condición, agrega otra comprobación para saber si nota es mayor o igual que 18.",
      "Si cumple, muestra también 'Excelente'."
    ],
    hints: [
      "Una condición puede colocarse dentro de otra.",
      "Primero debes comprobar si aprobó.",
      "La segunda comprobación solo se realiza cuando la primera es verdadera."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Decisiones"],
    initialBlocks: null,
    expectedBehavior: "Con nota = 19, muestra 'Aprobado' y 'Excelente'. Con nota = 15, muestra solamente 'Aprobado'."
  },

  {
    id: 2,
    topicId: 12,
    levelId: 1,
    number: 2,
    title: "Número dentro de un rango",
    objective: "Comprender cómo combinar comparaciones para comprobar un rango.",
    statement: "Crea un programa que compruebe si un número está entre 10 y 20, incluyendo ambos límites. Si está dentro del rango, muestra 'Está dentro del rango'. Si no, muestra 'Está fuera del rango'.",
    instructions: [
      "Crea una variable llamada numero con el valor 15.",
      "Comprueba si numero es mayor o igual que 10.",
      "Comprueba también si numero es menor o igual que 20.",
      "Utiliza and para unir las dos comparaciones.",
      "Muestra el mensaje correspondiente utilizando if y else."
    ],
    hints: [
      "El número debe cumplir las dos condiciones.",
      "El primer límite es 10 y el segundo es 20.",
      "Utiliza and para comprobar que está dentro de ambos límites."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Decisiones"],
    initialBlocks: null,
    expectedBehavior: "Con numero = 15, muestra 'Está dentro del rango'. Con numero = 25 o 5, muestra 'Está fuera del rango'."
  },

  {
    id: 3,
    topicId: 12,
    levelId: 2,
    number: 3,
    title: "Clasificador de números",
    objective: "Combinar comparaciones y condiciones alternativas para clasificar números.",
    statement: "Crea un programa que indique si un número es positivo, negativo o igual a cero. Utiliza condiciones alternativas para mostrar el resultado correcto.",
    instructions: [
      "Crea una variable llamada numero con el valor -5.",
      "Comprueba si numero es mayor que cero.",
      "Si es mayor que cero, muestra 'Positivo'.",
      "Utiliza elif para comprobar si numero es menor que cero.",
      "Utiliza else para mostrar 'Es cero'."
    ],
    hints: [
      "Un número puede ser positivo, negativo o cero.",
      "Utiliza dos comparaciones diferentes.",
      "La última alternativa corresponde al número cero."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Decisiones"],
    initialBlocks: null,
    expectedBehavior: "Con numero = -5, muestra 'Negativo'. Con numero = 8 muestra 'Positivo'. Con numero = 0 muestra 'Es cero'."
  },

  {
    id: 4,
    topicId: 12,
    levelId: 2,
    number: 4,
    title: "Control de temperatura",
    objective: "Aplicar decisiones combinadas para clasificar diferentes rangos.",
    statement: "Crea un programa que clasifique una temperatura: menor que 15 es 'Frío'; desde 15 hasta antes de 25 es 'Templado'; y 25 o más es 'Caluroso'.",
    instructions: [
      "Crea una variable temperatura con el valor 22.",
      "Comprueba primero si temperatura es menor que 15.",
      "Utiliza elif para comprobar si temperatura es menor que 25.",
      "Utiliza else para clasificar las temperaturas restantes.",
      "Muestra el resultado correspondiente."
    ],
    hints: [
      "Necesitas tres resultados posibles.",
      "Ordena las condiciones desde el rango más bajo.",
      "Si no es menor que 15, comprueba si es menor que 25."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Decisiones"],
    initialBlocks: null,
    expectedBehavior: "Con temperatura = 22, muestra 'Templado'. Con 10 muestra 'Frío'. Con 30 muestra 'Caluroso'."
  },

  {
    id: 5,
    topicId: 12,
    levelId: 3,
    number: 5,
    title: "Acceso a una plataforma",
    objective: "Combinar condiciones anidadas para comprobar diferentes requisitos.",
    statement: "Crea un programa que primero compruebe si una persona tiene una cuenta. Si tiene una cuenta, debe revisar si está activa. Si está activa, muestra 'Bienvenido'. Si no, muestra 'Cuenta inactiva'. Si no tiene cuenta, muestra 'Debe registrarse'.",
    instructions: [
      "Crea una variable cuenta con el valor True.",
      "Crea una variable activa con el valor True.",
      "Comprueba primero si cuenta es True.",
      "Dentro de esa condición, comprueba si activa es True.",
      "Muestra 'Bienvenido' o 'Cuenta inactiva' según corresponda.",
      "Utiliza else en la primera condición para mostrar 'Debe registrarse'."
    ],
    hints: [
      "La segunda comprobación depende de la primera.",
      "Primero revisa si existe una cuenta.",
      "Solo si existe, revisa si está activa."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Decisiones"],
    initialBlocks: null,
    expectedBehavior: "Con cuenta = True y activa = True, muestra 'Bienvenido'. Con cuenta = True y activa = False, muestra 'Cuenta inactiva'. Con cuenta = False, muestra 'Debe registrarse'."
  },

  {
    id: 6,
    topicId: 12,
    levelId: 3,
    number: 6,
    title: "Calculadora de descuentos",
    objective: "Resolver una situación utilizando condiciones anidadas y comparaciones.",
    statement: "Una tienda ofrece un descuento del tipo especial cuando la compra es de 200 soles o más. Si la compra es menor, pero alcanza los 100 soles, ofrece un descuento básico. Si no llega a 100 soles, no ofrece descuento. Crea un programa que clasifique la compra.",
    instructions: [
      "Crea una variable compra con el valor 150.",
      "Comprueba si compra es mayor o igual que 200.",
      "Si cumple, muestra 'Descuento especial'.",
      "Utiliza elif para comprobar si compra es mayor o igual que 100.",
      "Si cumple, muestra 'Descuento básico'.",
      "Utiliza else para mostrar 'Sin descuento'."
    ],
    hints: [
      "Existen tres resultados posibles.",
      "Comprueba primero el monto más alto.",
      "El segundo resultado corresponde a compras de 100 soles o más."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Decisiones"],
    initialBlocks: null,
    expectedBehavior: "Con compra = 150, muestra 'Descuento básico'. Con 250 muestra 'Descuento especial'. Con 80 muestra 'Sin descuento'."
  },

  {
    id: 7,
    topicId: 12,
    levelId: 4,
    number: 7,
    title: "Sistema de becas",
    objective: "Construir decisiones combinadas utilizando varias condiciones y rangos.",
    statement: "Un estudiante puede obtener una beca si tiene una nota de 16 o más y no tiene inasistencias. Si cumple ambos requisitos, muestra 'Beca aprobada'. Si su nota alcanza 16 pero tiene inasistencias, muestra 'Revisar asistencia'. En los demás casos, muestra 'Beca no aprobada'.",
    instructions: [
      "Crea una variable nota con el valor 18.",
      "Crea una variable tiene_inasistencias con el valor False.",
      "Comprueba si nota es mayor o igual que 16.",
      "Dentro de esa condición, comprueba si tiene_inasistencias es False.",
      "Si ambas condiciones se cumplen, muestra 'Beca aprobada'.",
      "Si la nota alcanza 16 pero tiene inasistencias, muestra 'Revisar asistencia'.",
      "Si la nota es menor que 16, muestra 'Beca no aprobada'."
    ],
    hints: [
      "La nota mínima es 16.",
      "También es necesario no tener inasistencias.",
      "Puedes utilizar una condición dentro de otra para revisar ambos requisitos."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Decisiones"],
    initialBlocks: null,
    expectedBehavior: "Con nota = 18 y tiene_inasistencias = False, muestra 'Beca aprobada'. Si la nota es 18 y tiene_inasistencias = True, muestra 'Revisar asistencia'. Con nota = 12, muestra 'Beca no aprobada'."
  },

  {
    id: 8,
    topicId: 12,
    levelId: 4,
    number: 8,
    title: "Evaluador de resultados",
    objective: "Integrar rangos numéricos y condiciones alternativas.",
    statement: "Crea un programa que evalúe un puntaje de una competencia: desde 90 es 'Oro'; desde 75 es 'Plata'; desde 60 es 'Bronce'; y menos de 60 es 'Sin medalla'. Además, si el puntaje es 100, debe mostrar 'Puntaje perfecto'.",
    instructions: [
      "Crea una variable puntaje con el valor 100.",
      "Comprueba si puntaje es igual a 100 y muestra 'Puntaje perfecto' cuando corresponda.",
      "Después, clasifica el puntaje utilizando if, elif y else.",
      "Comprueba primero si es mayor o igual que 90.",
      "Continúa con los límites de 75 y 60.",
      "Utiliza else para los puntajes menores que 60."
    ],
    hints: [
      "Primero puedes comprobar el caso especial del puntaje perfecto.",
      "Luego utiliza condiciones alternativas para clasificar la medalla.",
      "Recuerda comprobar primero el rango más alto."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Decisiones"],
    initialBlocks: null,
    expectedBehavior: "Con puntaje = 100, muestra 'Puntaje perfecto' y 'Oro'. Con 80 muestra 'Plata'. Con 65 muestra 'Bronce'. Con 40 muestra 'Sin medalla'."
  },

  {
    id: 9,
    topicId: 12,
    levelId: 5,
    number: 9,
    title: "Sistema de seguridad",
    objective: "Integrar condiciones anidadas y operadores lógicos para resolver un problema.",
    statement: "Un sistema permite abrir una puerta si el código es correcto y la alarma no está activada. Si el código es incorrecto, muestra 'Código incorrecto'. Si el código es correcto, pero la alarma está activada, muestra 'Acceso bloqueado'. Solo cuando el código es correcto y la alarma está desactivada, muestra 'Puerta abierta'.",
    instructions: [
      "Crea una variable codigo_correcto con el valor True.",
      "Crea una variable alarma_activada con el valor False.",
      "Comprueba primero si codigo_correcto es True.",
      "Si es verdadero, comprueba si alarma_activada es False.",
      "Si ambas condiciones se cumplen, muestra 'Puerta abierta'.",
      "Si la alarma está activada, muestra 'Acceso bloqueado'.",
      "Si el código es incorrecto, muestra 'Código incorrecto'."
    ],
    hints: [
      "Primero debes comprobar el código.",
      "Solo si el código es correcto debes revisar la alarma.",
      "Utiliza una condición anidada y una alternativa else."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Decisiones"],
    initialBlocks: null,
    expectedBehavior: "Con codigo_correcto = True y alarma_activada = False, muestra 'Puerta abierta'. Si la alarma está activada, muestra 'Acceso bloqueado'. Si el código es incorrecto, muestra 'Código incorrecto'."
  },

  {
    id: 10,
    topicId: 12,
    levelId: 5,
    number: 10,
    title: "Sistema de evaluación integral",
    objective: "Resolver un problema completo integrando comparaciones, operadores lógicos y condiciones alternativas.",
    statement: "Crea un sistema que evalúe a un estudiante. Primero comprueba si su nota es menor que 11. Si es así, muestra 'Desaprobado'. Si aprobó, comprueba si su nota es 18 o más y tiene asistencia completa. Si cumple ambos requisitos, muestra 'Excelente desempeño'. Si su nota es 18 o más, pero no tiene asistencia completa, muestra 'Aprobado con observación'. Para los demás estudiantes aprobados, muestra 'Aprobado'.",
    instructions: [
      "Crea una variable nota con el valor 19.",
      "Crea una variable asistencia_completa con el valor True.",
      "Comprueba primero si nota es menor que 11.",
      "Si es menor que 11, muestra 'Desaprobado'.",
      "Si aprobó, comprueba si nota es mayor o igual que 18.",
      "Si alcanza esa nota, comprueba también si asistencia_completa es True.",
      "Si cumple ambas condiciones, muestra 'Excelente desempeño'.",
      "Si tiene 18 o más, pero no tiene asistencia completa, muestra 'Aprobado con observación'.",
      "Para las demás notas aprobadas, muestra 'Aprobado'."
    ],
    hints: [
      "Organiza el programa comenzando por la condición de desaprobación.",
      "Las condiciones para obtener 'Excelente desempeño' son dos.",
      "Utiliza una condición anidada para comprobar la asistencia.",
      "No olvides incluir los resultados alternativos para cada situación."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Decisiones"],
    initialBlocks: null,
    expectedBehavior: "Con nota = 19 y asistencia_completa = True, muestra 'Excelente desempeño'. Con nota = 19 y asistencia_completa = False, muestra 'Aprobado con observación'. Con nota = 15, muestra 'Aprobado'. Con nota = 9, muestra 'Desaprobado'."
  }

);
