
/* ==========================================================
   ACADEMIA PYTHON
   BANCO DE RETOS - ARCHIVO 3
   TEMAS 7, 8 Y 9
   RETOS 61 AL 90 DEL CURRÍCULO
   ========================================================== */

window.ACADEMIA = window.ACADEMIA || {};

window.ACADEMIA.CHALLENGES = window.ACADEMIA.CHALLENGES || [];

window.ACADEMIA.CHALLENGES.push(

  // ========================================================
  // TEMA 7: CONVERSIÓN DE DATOS
  // int() Y float()
  // ========================================================

  {
    id: 1,
    topicId: 7,
    levelId: 1,
    number: 1,

    title: "Convertir un número de texto",

    objective: "Comprender que un número escrito como texto puede convertirse en un dato numérico utilizando int().",

    statement: "Tienes el valor \"15\" guardado como texto. Tu programa debe convertirlo en un número entero y mostrar el resultado.",

    instructions: [
      "Identifica el valor que está escrito entre comillas.",
      "Reconoce que ese valor es un texto.",
      "Utiliza int() para convertirlo en un número entero.",
      "Muestra el resultado utilizando print()."
    ],

    hints: [
      "Observa que el valor \"15\" está escrito entre comillas.",
      "La función int() permite convertir un texto numérico en un número entero.",
      "Puedes utilizar print(int(\"15\")) para mostrar el resultado."
    ],

    allowedCategories: [
      "Inicio",
      "Datos"
    ],

    initialBlocks: null,

    expectedBehavior: "El programa debe mostrar el número entero 15."
  },

  {
    id: 2,
    topicId: 7,
    levelId: 1,
    number: 2,

    title: "Reconocer números decimales",

    objective: "Reconocer que float() permite trabajar con números que tienen parte decimal.",

    statement: "El valor \"8.5\" está guardado como texto. Conviértelo en un número decimal y muestra el resultado.",

    instructions: [
      "Observa el valor que debes convertir.",
      "Identifica que tiene una parte decimal.",
      "Utiliza la función float().",
      "Muestra el resultado en pantalla."
    ],

    hints: [
      "Los números decimales tienen una parte después del punto.",
      "La función float() permite convertir datos en números decimales.",
      "Prueba con print(float(\"8.5\"))."
    ],

    allowedCategories: [
      "Inicio",
      "Datos"
    ],

    initialBlocks: null,

    expectedBehavior: "El programa debe mostrar el valor numérico decimal 8.5."
  },

  {
    id: 3,
    topicId: 7,
    levelId: 2,
    number: 3,

    title: "Convertir y sumar",

    objective: "Aplicar int() para convertir valores de texto antes de realizar una suma.",

    statement: "Tienes dos valores escritos como texto: \"12\" y \"8\". Convierte ambos en números enteros y muestra su suma.",

    instructions: [
      "Identifica los dos valores de texto.",
      "Convierte el primer valor utilizando int().",
      "Convierte el segundo valor utilizando int().",
      "Realiza la suma de los dos números.",
      "Muestra el resultado."
    ],

    hints: [
      "Los valores están entre comillas, por eso son textos.",
      "Debes convertir cada valor antes de sumarlo.",
      "Puedes utilizar int(\"12\") + int(\"8\")."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Matemáticas"
    ],

    initialBlocks: null,

    expectedBehavior: "El programa debe mostrar el resultado 20."
  },

  {
    id: 4,
    topicId: 7,
    levelId: 2,
    number: 4,

    title: "Convertir y multiplicar",

    objective: "Utilizar int() para convertir un valor y realizar una multiplicación.",

    statement: "Una caja contiene 6 lápices. El número 6 está guardado como texto. Convierte el dato y calcula cuántos lápices hay en 4 cajas iguales.",

    instructions: [
      "Reconoce el número de lápices por caja.",
      "Convierte el texto \"6\" en un número entero.",
      "Multiplica el resultado por 4.",
      "Muestra la cantidad total de lápices."
    ],

    hints: [
      "Primero necesitas convertir el texto \"6\".",
      "Después debes multiplicar la cantidad por 4.",
      "La operación es int(\"6\") * 4."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Matemáticas"
    ],

    initialBlocks: null,

    expectedBehavior: "El programa debe mostrar que hay 24 lápices en total."
  },

  {
    id: 5,
    topicId: 7,
    levelId: 3,
    number: 5,

    title: "Calcular el precio total",

    objective: "Aplicar la conversión de texto a número entero para calcular un importe.",

    statement: "Una entrada cuesta 15 soles. El precio está guardado como texto. Calcula cuánto cuestan 3 entradas iguales.",

    instructions: [
      "Identifica el precio de una entrada.",
      "Convierte el texto \"15\" en un número entero.",
      "Multiplica el precio por la cantidad de entradas.",
      "Muestra el importe total."
    ],

    hints: [
      "El precio está escrito como texto.",
      "Utiliza int() para convertir el precio.",
      "Multiplica el precio convertido por 3."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Matemáticas"
    ],

    initialBlocks: null,

    expectedBehavior: "El programa debe mostrar el importe total de 45 soles."
  },

  {
    id: 6,
    topicId: 7,
    levelId: 3,
    number: 6,

    title: "Calcular un promedio decimal",

    objective: "Utilizar float() para convertir valores decimales y calcular un promedio.",

    statement: "Un estudiante obtuvo las calificaciones \"15.5\" y \"18.5\". Convierte ambas calificaciones en números decimales y calcula su promedio.",

    instructions: [
      "Identifica las dos calificaciones.",
      "Convierte cada valor utilizando float().",
      "Suma las dos calificaciones.",
      "Divide la suma entre 2.",
      "Muestra el promedio obtenido."
    ],

    hints: [
      "Las calificaciones tienen decimales.",
      "Utiliza float() para convertir cada valor.",
      "El promedio se obtiene sumando los valores y dividiendo entre 2."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Matemáticas"
    ],

    initialBlocks: null,

    expectedBehavior: "El programa debe mostrar un promedio de 17.0."
  },

  {
    id: 7,
    topicId: 7,
    levelId: 4,
    number: 7,

    title: "Calcular el total de una compra",

    objective: "Combinar conversiones y operaciones matemáticas para resolver una situación cotidiana.",

    statement: "Una tienda vende cuadernos a 8.50 soles cada uno. El precio está guardado como texto. Convierte el precio y calcula cuánto cuestan 5 cuadernos.",

    instructions: [
      "Identifica el precio de un cuaderno.",
      "Convierte el texto \"8.50\" en un número decimal.",
      "Multiplica el precio por 5.",
      "Muestra el total de la compra."
    ],

    hints: [
      "El precio tiene decimales, por eso necesitas float().",
      "Convierte primero el precio.",
      "Multiplica el resultado por la cantidad de cuadernos."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Matemáticas"
    ],

    initialBlocks: null,

    expectedBehavior: "El programa debe mostrar el total de 42.5 soles."
  },

  {
    id: 8,
    topicId: 7,
    levelId: 4,
    number: 8,

    title: "Combinar conversiones",

    objective: "Diferenciar int() y float() al convertir distintos tipos de valores numéricos.",

    statement: "Tienes dos valores: \"20\" y \"5.5\". Convierte el primero en un número entero y el segundo en un número decimal. Después, suma ambos resultados.",

    instructions: [
      "Identifica el valor entero y el valor decimal.",
      "Utiliza int() para convertir \"20\".",
      "Utiliza float() para convertir \"5.5\".",
      "Suma los dos resultados.",
      "Muestra la suma."
    ],

    hints: [
      "int() se utiliza para obtener un número entero.",
      "float() se utiliza para obtener un número decimal.",
      "Después de convertir ambos valores, puedes sumarlos."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Matemáticas"
    ],

    initialBlocks: null,

    expectedBehavior: "El programa debe mostrar el resultado numérico 25.5."
  },

  {
    id: 9,
    topicId: 7,
    levelId: 5,
    number: 9,

    title: "Calculadora de cantidades",

    objective: "Integrar conversiones y operaciones para resolver un problema con diferentes datos.",

    statement: "Una persona compra 3 productos de 12 soles y un producto de 7.50 soles. Los precios están guardados como textos. Convierte los valores y calcula cuánto debe pagar.",

    instructions: [
      "Identifica los dos precios.",
      "Convierte \"12\" utilizando int().",
      "Convierte \"7.50\" utilizando float().",
      "Multiplica el primer precio por 3.",
      "Suma el resultado con el segundo precio.",
      "Muestra el total que debe pagar."
    ],

    hints: [
      "Cada precio necesita una conversión adecuada.",
      "El precio 12 se puede convertir con int().",
      "El precio 7.50 se puede convertir con float().",
      "Primero calcula 12 por 3 y después suma 7.50."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Matemáticas"
    ],

    initialBlocks: null,

    expectedBehavior: "El programa debe mostrar un total de 43.5 soles."
  },

  {
    id: 10,
    topicId: 7,
    levelId: 5,
    number: 10,

    title: "Construir un programa de conversión",

    objective: "Demostrar el uso de int() y float() mediante diferentes conversiones y cálculos.",

    statement: "Crea un programa que convierta el texto \"25\" en un número entero y el texto \"4.5\" en un número decimal. Después, calcula la suma y la multiplicación de ambos valores y muestra los dos resultados.",

    instructions: [
      "Convierte \"25\" utilizando int().",
      "Convierte \"4.5\" utilizando float().",
      "Guarda los resultados en variables.",
      "Calcula la suma de ambos valores.",
      "Calcula la multiplicación de ambos valores.",
      "Muestra los dos resultados."
    ],

    hints: [
      "Necesitas dos conversiones diferentes.",
      "Puedes guardar cada conversión en una variable.",
      "Utiliza el operador + para sumar.",
      "Utiliza el operador * para multiplicar."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Variables",
      "Matemáticas"
    ],

    initialBlocks: null,

    expectedBehavior: "El programa debe mostrar la suma 29.5 y la multiplicación 112.5."
  },


  // ========================================================
  // TEMA 8: COMPARACIONES
  // COMPARAR VALORES
  // ========================================================

  {
    id: 1,
    topicId: 8,
    levelId: 1,
    number: 1,

    title: "Comparar dos números",

    objective: "Reconocer que el operador == permite comprobar si dos valores son iguales.",

    statement: "Compara los números 5 y 5. Tu programa debe mostrar el resultado de comprobar si ambos números son iguales.",

    instructions: [
      "Identifica los dos números.",
      "Busca el operador de igualdad ==.",
      "Compara los dos valores.",
      "Muestra el resultado con print()."
    ],

    hints: [
      "El operador == permite comprobar si dos valores son iguales.",
      "No confundas == con =.",
      "Compara 5 == 5."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Decisiones"
    ],

    initialBlocks: null,

    expectedBehavior: "El programa debe mostrar True porque ambos números son iguales."
  },

  {
    id: 2,
    topicId: 8,
    levelId: 1,
    number: 2,

    title: "Comparar números diferentes",

    objective: "Identificar el resultado de una comparación entre valores diferentes.",

    statement: "Compara los números 8 y 3 utilizando el operador de igualdad. Muestra el resultado.",

    instructions: [
      "Observa los dos números.",
      "Utiliza el operador ==.",
      "Comprueba si los valores son iguales.",
      "Muestra el resultado."
    ],

    hints: [
      "El operador == comprueba si dos valores son iguales.",
      "Piensa si 8 y 3 representan la misma cantidad.",
      "El resultado de la comparación será un valor lógico."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Decisiones"
    ],

    initialBlocks: null,

    expectedBehavior: "El programa debe mostrar False porque 8 y 3 son diferentes."
  },

  {
    id: 3,
    topicId: 8,
    levelId: 2,
    number: 3,

    title: "Identificar el número mayor",

    objective: "Utilizar el operador mayor que para comparar dos cantidades.",

    statement: "Compara los números 12 y 7. Tu programa debe comprobar si 12 es mayor que 7 y mostrar el resultado.",

    instructions: [
      "Identifica el primer número.",
      "Identifica el segundo número.",
      "Utiliza el operador mayor que >.",
      "Muestra el resultado de la comparación."
    ],

    hints: [
      "El operador > significa mayor que.",
      "Piensa cuál de los dos números representa una cantidad más grande.",
      "La comparación que necesitas es 12 > 7."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Decisiones"
    ],

    initialBlocks: null,

    expectedBehavior: "El programa debe mostrar True."
  },

  {
    id: 4,
    topicId: 8,
    levelId: 2,
    number: 4,

    title: "Identificar el número menor",

    objective: "Aplicar el operador menor que para comparar dos cantidades.",

    statement: "Compara los números 4 y 10. Comprueba si 4 es menor que 10 y muestra el resultado.",

    instructions: [
      "Reconoce los dos números.",
      "Utiliza el operador menor que <.",
      "Compara 4 con 10.",
      "Muestra el resultado."
    ],

    hints: [
      "El operador < significa menor que.",
      "Piensa cuál es el número más pequeño.",
      "La comparación es 4 < 10."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Decisiones"
    ],

    initialBlocks: null,

    expectedBehavior: "El programa debe mostrar True."
  },

  {
    id: 5,
    topicId: 8,
    levelId: 3,
    number: 5,

    title: "Comprobar si dos edades son iguales",

    objective: "Aplicar comparaciones de igualdad en una situación cotidiana.",

    statement: "Ana tiene 10 años y Luis tiene 12 años. Crea un programa que compruebe si ambos tienen la misma edad.",

    instructions: [
      "Guarda la edad de Ana en una variable.",
      "Guarda la edad de Luis en otra variable.",
      "Compara ambas edades utilizando ==.",
      "Muestra el resultado."
    ],

    hints: [
      "Puedes crear las variables edad_ana y edad_luis.",
      "Utiliza == para comparar sus valores.",
      "Muestra la comparación con print()."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Variables",
      "Decisiones"
    ],

    initialBlocks: null,

    expectedBehavior: "El programa debe mostrar False porque las edades son diferentes."
  },

  {
    id: 6,
    topicId: 8,
    levelId: 3,
    number: 6,

    title: "Comprobar una edad mínima",

    objective: "Utilizar operadores de comparación para verificar si una persona alcanza una edad determinada.",

    statement: "Una actividad permite participar a estudiantes que tienen 10 años o más. Comprueba si una persona de 12 años cumple esta condición.",

    instructions: [
      "Guarda la edad 12 en una variable.",
      "Identifica la edad mínima requerida.",
      "Utiliza el operador >=.",
      "Comprueba si la edad cumple la condición.",
      "Muestra el resultado."
    ],

    hints: [
      "El operador >= significa mayor o igual que.",
      "La edad mínima es 10.",
      "Comprueba si 12 >= 10."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Variables",
      "Decisiones"
    ],

    initialBlocks: null,

    expectedBehavior: "El programa debe mostrar True porque 12 es mayor que 10."
  },

  {
    id: 7,
    topicId: 8,
    levelId: 4,
    number: 7,

    title: "Comparar tres resultados",

    objective: "Resolver varias comparaciones utilizando diferentes operadores relacionales.",

    statement: "Crea tres comparaciones: comprueba si 15 es mayor que 10, si 8 es menor que 5 y si 6 es igual a 6. Muestra los tres resultados.",

    instructions: [
      "Realiza la primera comparación utilizando >.",
      "Realiza la segunda comparación utilizando <.",
      "Realiza la tercera comparación utilizando ==.",
      "Muestra cada resultado por separado."
    ],

    hints: [
      "Utiliza > para comprobar si un valor es mayor.",
      "Utiliza < para comprobar si un valor es menor.",
      "Utiliza == para comprobar si dos valores son iguales."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Decisiones"
    ],

    initialBlocks: null,

    expectedBehavior: "El programa debe mostrar True, False y True, respectivamente."
  },

  {
    id: 8,
    topicId: 8,
    levelId: 4,
    number: 8,

    title: "Comprobar un rango de edad",

    objective: "Combinar comparaciones para comprobar si una edad se encuentra dentro de un intervalo.",

    statement: "Una actividad está dirigida a personas que tienen entre 8 y 12 años, incluyendo ambas edades. Comprueba si una persona de 10 años pertenece a ese grupo.",

    instructions: [
      "Guarda la edad 10 en una variable.",
      "Comprueba si la edad es mayor o igual que 8.",
      "Comprueba si la edad es menor o igual que 12.",
      "Combina las dos comparaciones utilizando and.",
      "Muestra el resultado."
    ],

    hints: [
      "El rango comienza en 8 y termina en 12.",
      "Utiliza >= y <= para incluir los extremos.",
      "El operador and permite exigir que ambas condiciones sean verdaderas."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Variables",
      "Decisiones"
    ],

    initialBlocks: null,

    expectedBehavior: "El programa debe mostrar True porque 10 está dentro del rango de 8 a 12."
  },

  {
    id: 9,
    topicId: 8,
    levelId: 5,
    number: 9,

    title: "Analizar calificaciones",

    objective: "Integrar diferentes comparaciones para analizar una calificación.",

    statement: "Un estudiante obtuvo 16 puntos. Comprueba si su calificación es mayor o igual que 11, si es menor que 20 y si es exactamente igual a 16. Muestra los tres resultados.",

    instructions: [
      "Guarda la calificación 16 en una variable.",
      "Comprueba si es mayor o igual que 11.",
      "Comprueba si es menor que 20.",
      "Comprueba si es igual a 16.",
      "Muestra los resultados de las tres comparaciones."
    ],

    hints: [
      "Utiliza >= para comprobar si alcanza 11 puntos.",
      "Utiliza < para comprobar si es menor que 20.",
      "Utiliza == para comprobar si obtuvo exactamente 16."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Variables",
      "Decisiones"
    ],

    initialBlocks: null,

    expectedBehavior: "El programa debe mostrar True en las tres comparaciones."
  },

  {
    id: 10,
    topicId: 8,
    levelId: 5,
    number: 10,

    title: "Construir un comparador",

    objective: "Demostrar el dominio de los operadores de comparación mediante un pequeño programa.",

    statement: "Crea un programa que guarde los números 18 y 12 en variables. Después, comprueba si el primero es mayor, menor o igual que el segundo. Muestra los tres resultados.",

    instructions: [
      "Crea una variable para guardar el número 18.",
      "Crea otra variable para guardar el número 12.",
      "Compara ambos valores utilizando >.",
      "Realiza otra comparación utilizando <.",
      "Realiza una última comparación utilizando ==.",
      "Muestra los tres resultados."
    ],

    hints: [
      "Necesitas dos variables numéricas.",
      "Utiliza tres comparaciones diferentes.",
      "Los operadores que necesitas son >, < y ==.",
      "Cada comparación debe mostrarse con print()."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Variables",
      "Decisiones"
    ],

    initialBlocks: null,

    expectedBehavior: "El programa debe mostrar True para 18 > 12, False para 18 < 12 y False para 18 == 12."
  },


  // ========================================================
  // TEMA 9: CONDICIONES
  // LA INSTRUCCIÓN if
  // ========================================================

  {
    id: 1,
    topicId: 9,
    levelId: 1,
    number: 1,

    title: "Mi primera condición",

    objective: "Comprender que if permite ejecutar instrucciones cuando una condición es verdadera.",

    statement: "Crea un programa que compruebe si 10 es mayor que 5. Cuando la condición sea verdadera, debe mostrar el mensaje \"¡La condición se cumple!\".",

    instructions: [
      "Identifica la comparación que debes realizar.",
      "Utiliza la instrucción if.",
      "Escribe la condición 10 > 5.",
      "Coloca el mensaje dentro de la condición.",
      "Ejecuta el programa."
    ],

    hints: [
      "La instrucción if permite tomar decisiones.",
      "Después de if debes escribir una condición.",
      "El mensaje debe estar dentro del bloque de instrucciones de if."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Decisiones"
    ],

    initialBlocks: null,

    expectedBehavior: "El programa debe mostrar ¡La condición se cumple! porque 10 es mayor que 5."
  },

  {
    id: 2,
    topicId: 9,
    levelId: 1,
    number: 2,

    title: "Una condición verdadera",

    objective: "Identificar cuándo se ejecuta una instrucción dentro de un bloque if.",

    statement: "Comprueba si el número 8 es igual a 8. Si la condición se cumple, muestra el mensaje \"Los números son iguales\".",

    instructions: [
      "Identifica los dos valores que debes comparar.",
      "Utiliza el operador ==.",
      "Coloca la comparación dentro de if.",
      "Escribe el mensaje dentro del bloque de la condición.",
      "Ejecuta el programa."
    ],

    hints: [
      "Para comprobar igualdad debes utilizar ==.",
      "La condición que necesitas es 8 == 8.",
      "Si la condición es verdadera, se ejecutará el mensaje."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Decisiones"
    ],

    initialBlocks: null,

    expectedBehavior: "El programa debe mostrar Los números son iguales."
  },

  {
    id: 3,
    topicId: 9,
    levelId: 2,
    number: 3,

    title: "Comprobar una edad",

    objective: "Construir una condición utilizando una variable y un operador de comparación.",

    statement: "Una persona tiene 12 años. Crea un programa que compruebe si su edad es mayor o igual que 10. Si cumple la condición, muestra \"Puedes participar\".",

    instructions: [
      "Crea una variable llamada edad.",
      "Guarda el valor 12 en esa variable.",
      "Utiliza if para comprobar si edad >= 10.",
      "Escribe el mensaje dentro de la condición.",
      "Ejecuta el programa."
    ],

    hints: [
      "La variable edad debe guardar el número 12.",
      "Utiliza >= para comprobar si tiene 10 años o más.",
      "El mensaje debe estar dentro del bloque if."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Variables",
      "Decisiones"
    ],

    initialBlocks: null,

    expectedBehavior: "El programa debe mostrar Puedes participar."
  },

  {
    id: 4,
    topicId: 9,
    levelId: 2,
    number: 4,

    title: "Comprobar una calificación",

    objective: "Utilizar if para mostrar un mensaje cuando una calificación cumple una condición.",

    statement: "Un estudiante obtuvo 16 puntos. Crea una condición que compruebe si su calificación es mayor o igual que 11. Si cumple la condición, muestra \"¡Buen trabajo!\".",

    instructions: [
      "Crea una variable llamada nota.",
      "Guarda el valor 16.",
      "Utiliza if para comprobar si nota >= 11.",
      "Coloca el mensaje dentro del bloque if.",
      "Ejecuta el programa."
    ],

    hints: [
      "La variable nota debe guardar 16.",
      "Una calificación de 11 o más cumple la condición.",
      "Utiliza el operador >=."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Variables",
      "Decisiones"
    ],

    initialBlocks: null,

    expectedBehavior: "El programa debe mostrar ¡Buen trabajo!."
  },

  {
    id: 5,
    topicId: 9,
    levelId: 3,
    number: 5,

    title: "Verificar una compra",

    objective: "Aplicar una condición para comprobar si una cantidad de dinero alcanza para una compra.",

    statement: "Una persona tiene 30 soles y quiere comprar un producto que cuesta 25 soles. Si el dinero disponible es suficiente, muestra \"Puedes realizar la compra\".",

    instructions: [
      "Crea una variable llamada dinero.",
      "Guarda el valor 30.",
      "Crea una variable llamada precio.",
      "Guarda el valor 25.",
      "Utiliza if para comprobar si dinero >= precio.",
      "Muestra el mensaje cuando se cumpla la condición."
    ],

    hints: [
      "Necesitas dos variables: dinero y precio.",
      "Compara ambas cantidades utilizando >=.",
      "El mensaje debe ejecutarse solamente si la condición es verdadera."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Variables",
      "Matemáticas",
      "Decisiones"
    ],

    initialBlocks: null,

    expectedBehavior: "El programa debe mostrar Puedes realizar la compra."
  },

  {
    id: 6,
    topicId: 9,
    levelId: 3,
    number: 6,

    title: "Comprobar un número positivo",

    objective: "Utilizar if para identificar si un número cumple una condición matemática.",

    statement: "Crea una variable llamada numero y guarda el valor 7. Comprueba si el número es mayor que cero. Si se cumple la condición, muestra \"El número es positivo\".",

    instructions: [
      "Crea la variable numero.",
      "Guarda el valor 7.",
      "Utiliza if para comprobar si numero > 0.",
      "Escribe el mensaje dentro del bloque de la condición.",
      "Ejecuta el programa."
    ],

    hints: [
      "Un número positivo es mayor que cero.",
      "Utiliza el operador >.",
      "La condición debe comprobar numero > 0."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Variables",
      "Decisiones"
    ],

    initialBlocks: null,

    expectedBehavior: "El programa debe mostrar El número es positivo."
  },

  {
    id: 7,
    topicId: 9,
    levelId: 4,
    number: 7,

    title: "Verificar una edad para participar",

    objective: "Resolver un problema cotidiano utilizando variables, comparaciones y una condición.",

    statement: "Una competencia permite participar a estudiantes que tienen 12 años o más. Crea un programa que compruebe si una persona de 14 años puede participar. Si cumple la condición, muestra un mensaje de autorización.",

    instructions: [
      "Crea una variable llamada edad.",
      "Guarda el valor 14.",
      "Utiliza if para comprobar si edad >= 12.",
      "Escribe el mensaje \"Participación autorizada\" dentro de la condición.",
      "Ejecuta el programa."
    ],

    hints: [
      "La edad mínima para participar es 12.",
      "Utiliza el operador >=.",
      "La condición debe comprobar si la edad alcanza el mínimo solicitado."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Variables",
      "Decisiones"
    ],

    initialBlocks: null,

    expectedBehavior: "El programa debe mostrar Participación autorizada."
  },

  {
    id: 8,
    topicId: 9,
    levelId: 4,
    number: 8,

    title: "Comprobar dos condiciones",

    objective: "Combinar dos comparaciones utilizando and dentro de una condición if.",

    statement: "Para ingresar a un juego, una persona debe tener entre 8 y 12 años. Crea un programa que compruebe si una persona de 10 años cumple ambas condiciones. Si las cumple, muestra \"Puedes ingresar al juego\".",

    instructions: [
      "Crea una variable llamada edad.",
      "Guarda el valor 10.",
      "Comprueba si edad >= 8.",
      "Comprueba si edad <= 12.",
      "Combina las condiciones utilizando and.",
      "Utiliza if para mostrar el mensaje cuando ambas condiciones sean verdaderas."
    ],

    hints: [
      "La primera condición comprueba que tenga 8 años o más.",
      "La segunda condición comprueba que tenga 12 años o menos.",
      "Utiliza and para exigir que ambas condiciones se cumplan."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Variables",
      "Decisiones"
    ],

    initialBlocks: null,

    expectedBehavior: "El programa debe mostrar Puedes ingresar al juego."
  },

  {
    id: 9,
    topicId: 9,
    levelId: 5,
    number: 9,

    title: "Sistema de revisión de calificaciones",

    objective: "Integrar variables, comparaciones y condiciones para resolver una situación académica.",

    statement: "Crea un programa que guarde una calificación de 17 puntos. Si la nota es mayor o igual que 11, debe mostrar \"Resultado: aprobado\". Si no se cumple la condición, el programa no debe mostrar ese mensaje.",

    instructions: [
      "Crea una variable llamada nota.",
      "Guarda el valor 17.",
      "Utiliza if para comprobar si nota >= 11.",
      "Escribe el mensaje dentro de la condición.",
      "Ejecuta el programa."
    ],

    hints: [
      "La variable nota debe guardar 17.",
      "La condición debe comprobar si alcanza los 11 puntos.",
      "Utiliza if para ejecutar el mensaje solamente cuando la condición sea verdadera."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Variables",
      "Decisiones"
    ],

    initialBlocks: null,

    expectedBehavior: "El programa debe mostrar Resultado: aprobado."
  },

  {
    id: 10,
    topicId: 9,
    levelId: 5,
    number: 10,

    title: "Crear un programa de autorización",

    objective: "Demostrar el uso de condiciones mediante un programa que evalúa varias características.",

    statement: "Crea un programa que guarde la edad de una persona y la cantidad de puntos que obtuvo en una actividad. La persona podrá participar si tiene 10 años o más y obtuvo al menos 15 puntos. Cuando cumpla ambas condiciones, muestra \"¡Participación autorizada!\".",

    instructions: [
      "Crea una variable llamada edad y guarda el valor 12.",
      "Crea una variable llamada puntos y guarda el valor 18.",
      "Comprueba si la edad es mayor o igual que 10.",
      "Comprueba si los puntos son mayores o iguales que 15.",
      "Combina ambas condiciones utilizando and.",
      "Utiliza if para mostrar el mensaje cuando se cumplan las dos condiciones.",
      "Ejecuta y comprueba el resultado."
    ],

    hints: [
      "Necesitas dos variables: edad y puntos.",
      "La primera condición debe comprobar edad >= 10.",
      "La segunda condición debe comprobar puntos >= 15.",
      "Utiliza and para combinar ambas condiciones.",
      "Coloca el mensaje dentro del bloque if."
    ],

    allowedCategories: [
      "Inicio",
      "Datos",
      "Variables",
      "Decisiones"
    ],

    initialBlocks: null,

    expectedBehavior: "El programa debe mostrar ¡Participación autorizada! porque se cumplen las dos condiciones."
  }

);
