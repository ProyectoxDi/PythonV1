
window.ACADEMIA = window.ACADEMIA || {};
window.ACADEMIA.CHALLENGES = window.ACADEMIA.CHALLENGES || [];

window.ACADEMIA.CHALLENGES.push(

  // =========================================================================
  // TEMA 25: RETURN (10 RETOS)
  // =========================================================================

  {
    id: 1,
    topicId: 25,
    levelId: 1,
    number: 1,
    title: "Devolver un mensaje",
    objective: "Comprender que return permite devolver un resultado desde una función.",
    statement: "Crea una función llamada obtener_mensaje que devuelva el texto Hola, Python. Guarda el resultado en una variable y muéstralo.",
    instructions: [
      "Define una función llamada obtener_mensaje.",
      "Dentro de la función utiliza return para devolver el texto Hola, Python.",
      "Llama a la función y guarda el resultado en una variable llamada mensaje.",
      "Utiliza print() para mostrar mensaje."
    ],
    hints: [
      "Una función se define utilizando def.",
      "return permite devolver un resultado.",
      "Puedes escribir return \"Hola, Python\".",
      "Guarda el resultado con mensaje = obtener_mensaje()."
    ],
    allowedCategories: ["datos", "funciones"],
    initialBlocks: null,
    expectedBehavior: "La pantalla debe mostrar: Hola, Python."
  },

  {
    id: 2,
    topicId: 25,
    levelId: 1,
    number: 2,
    title: "Devolver un número",
    objective: "Devolver un valor numérico desde una función.",
    statement: "Crea una función llamada obtener_numero que devuelva el número 25. Guarda el resultado y muéstralo.",
    instructions: [
      "Define la función obtener_numero.",
      "Dentro de ella utiliza return 25.",
      "Llama a la función y guarda el resultado en una variable llamada numero.",
      "Muestra la variable numero."
    ],
    hints: [
      "La función debe devolver un número, no un texto.",
      "Escribe return 25 dentro de la función.",
      "Utiliza numero = obtener_numero() para guardar el resultado.",
      "Muestra numero con print()."
    ],
    allowedCategories: ["datos", "funciones"],
    initialBlocks: null,
    expectedBehavior: "La pantalla debe mostrar: 25."
  },

  {
    id: 3,
    topicId: 25,
    levelId: 2,
    number: 3,
    title: "Devolver una suma",
    objective: "Calcular una suma dentro de una función y devolver el resultado.",
    statement: "Crea una función llamada sumar que reciba dos números y devuelva su suma. Ejecuta la función con los valores 8 y 7.",
    instructions: [
      "Define la función sumar con los parámetros numero1 y numero2.",
      "Calcula la suma de ambos números.",
      "Utiliza return para devolver el resultado.",
      "Llama a sumar(8, 7) y guarda el resultado.",
      "Muestra el resultado."
    ],
    hints: [
      "Una función puede recibir dos parámetros.",
      "La suma se calcula con numero1 + numero2.",
      "Utiliza return para devolver esa operación.",
      "Guarda el resultado de sumar(8, 7) en una variable."
    ],
    allowedCategories: ["datos", "funciones", "matematicas"],
    initialBlocks: null,
    expectedBehavior: "La función debe devolver 15 y la pantalla debe mostrar: 15."
  },

  {
    id: 4,
    topicId: 25,
    levelId: 2,
    number: 4,
    title: "Devolver el doble",
    objective: "Utilizar un parámetro y return para obtener un resultado calculado.",
    statement: "Crea una función llamada calcular_doble que reciba un número y devuelva su doble. Ejecuta la función enviando 12.",
    instructions: [
      "Define la función calcular_doble con el parámetro numero.",
      "Multiplica numero por 2.",
      "Devuelve el resultado utilizando return.",
      "Llama a calcular_doble(12).",
      "Guarda y muestra el resultado."
    ],
    hints: [
      "El doble de un número se obtiene multiplicándolo por 2.",
      "Utiliza numero * 2.",
      "Coloca return delante de la operación.",
      "La llamada será calcular_doble(12)."
    ],
    allowedCategories: ["datos", "funciones", "matematicas"],
    initialBlocks: null,
    expectedBehavior: "La función debe devolver 24."
  },

  {
    id: 5,
    topicId: 25,
    levelId: 3,
    number: 5,
    title: "Devolver el número mayor",
    objective: "Combinar condiciones y return para devolver un resultado.",
    statement: "Crea una función llamada mayor que reciba dos números y devuelva el mayor de ellos. Ejecuta la función con 18 y 25.",
    instructions: [
      "Define la función mayor con los parámetros numero1 y numero2.",
      "Utiliza if para comprobar si numero1 es mayor que numero2.",
      "Si se cumple, devuelve numero1.",
      "En caso contrario, devuelve numero2.",
      "Ejecuta mayor(18, 25) y muestra el resultado."
    ],
    hints: [
      "Compara los dos parámetros con el operador >.",
      "Dentro del if utiliza return numero1.",
      "Después del if puedes utilizar return numero2.",
      "Recuerda que return termina la ejecución de la función."
    ],
    allowedCategories: ["datos", "funciones", "decisiones"],
    initialBlocks: null,
    expectedBehavior: "La función debe devolver 25."
  },

  {
    id: 6,
    topicId: 25,
    levelId: 3,
    number: 6,
    title: "Calcular el área",
    objective: "Devolver el resultado de una operación matemática con dos parámetros.",
    statement: "Crea una función llamada calcular_area que reciba la base y la altura de un rectángulo. Debe devolver el área. Ejecuta la función con base 9 y altura 4.",
    instructions: [
      "Define calcular_area con los parámetros base y altura.",
      "Multiplica base por altura.",
      "Utiliza return para devolver el resultado.",
      "Ejecuta calcular_area(9, 4).",
      "Muestra el resultado."
    ],
    hints: [
      "El área de un rectángulo se calcula multiplicando base por altura.",
      "La operación es base * altura.",
      "Utiliza return base * altura.",
      "Guarda el resultado de la llamada en una variable."
    ],
    allowedCategories: ["datos", "funciones", "matematicas"],
    initialBlocks: null,
    expectedBehavior: "La función debe devolver 36."
  },

  {
    id: 7,
    topicId: 25,
    levelId: 4,
    number: 7,
    title: "Devolver una clasificación",
    objective: "Devolver textos diferentes según una condición.",
    statement: "Crea una función llamada clasificar_nota que reciba una nota. Si es mayor o igual a 15, devuelve Aprobado. En caso contrario, devuelve Sigue practicando. Ejecuta la función con 17.",
    instructions: [
      "Define clasificar_nota con el parámetro nota.",
      "Comprueba si nota es mayor o igual a 15.",
      "Si se cumple, devuelve el texto Aprobado.",
      "En caso contrario, devuelve Sigue practicando.",
      "Ejecuta la función con 17.",
      "Muestra el resultado."
    ],
    hints: [
      "Utiliza if nota >= 15.",
      "Dentro del if escribe return \"Aprobado\".",
      "Utiliza return \"Sigue practicando\" en el caso contrario.",
      "Guarda el resultado de clasificar_nota(17)."
    ],
    allowedCategories: ["datos", "funciones", "decisiones"],
    initialBlocks: null,
    expectedBehavior: "La función debe devolver: Aprobado."
  },

  {
    id: 8,
    topicId: 25,
    levelId: 4,
    number: 8,
    title: "Devolver la suma de una lista",
    objective: "Recibir una lista y devolver la suma de sus elementos.",
    statement: "Crea una función llamada sumar_lista que reciba una lista de números y devuelva la suma. Ejecuta la función enviando [4, 6, 10, 20].",
    instructions: [
      "Define sumar_lista con el parámetro numeros.",
      "Dentro de la función utiliza sum() para sumar los elementos.",
      "Devuelve el resultado utilizando return.",
      "Ejecuta la función enviando la lista indicada.",
      "Muestra el resultado."
    ],
    hints: [
      "La lista llega a la función mediante el parámetro numeros.",
      "sum(numeros) calcula la suma.",
      "Utiliza return sum(numeros).",
      "La llamada debe enviar [4, 6, 10, 20]."
    ],
    allowedCategories: ["datos", "listas", "funciones", "matematicas"],
    initialBlocks: null,
    expectedBehavior: "La función debe devolver 40."
  },

  {
    id: 9,
    topicId: 25,
    levelId: 5,
    number: 9,
    title: "Devolver el promedio",
    objective: "Combinar parámetros, listas y operaciones para devolver un promedio.",
    statement: "Crea una función llamada calcular_promedio que reciba una lista de notas y devuelva su promedio. Ejecuta la función con [12, 16, 18, 14].",
    instructions: [
      "Define calcular_promedio con el parámetro notas.",
      "Calcula la suma utilizando sum().",
      "Calcula la cantidad de notas utilizando len().",
      "Divide la suma entre la cantidad.",
      "Devuelve el resultado con return.",
      "Ejecuta la función con la lista indicada.",
      "Muestra el promedio."
    ],
    hints: [
      "La suma se obtiene con sum(notas).",
      "La cantidad se obtiene con len(notas).",
      "El promedio es la suma dividida entre la cantidad.",
      "Puedes devolver directamente sum(notas) / len(notas)."
    ],
    allowedCategories: ["datos", "listas", "funciones", "matematicas"],
    initialBlocks: null,
    expectedBehavior: "La función debe devolver 15.0."
  },

  {
    id: 10,
    topicId: 25,
    levelId: 5,
    number: 10,
    title: "Crear una función calculadora",
    objective: "Integrar parámetros, condiciones y return en una función con varias operaciones.",
    statement: "Crea una función llamada calculadora que reciba dos números y una operación. Si la operación es suma, devuelve la suma. Si es resta, devuelve la resta. Si es multiplicación, devuelve el producto. Ejecuta la función para sumar 20 y 5.",
    instructions: [
      "Define calculadora con los parámetros numero1, numero2 y operacion.",
      "Comprueba si operacion es igual a suma.",
      "Si es suma, devuelve numero1 + numero2.",
      "Utiliza elif para comprobar si es resta y devuelve la diferencia.",
      "Utiliza otro elif para comprobar si es multiplicacion y devuelve el producto.",
      "Utiliza else para devolver el texto Operación no válida.",
      "Ejecuta calculadora(20, 5, \"suma\").",
      "Muestra el resultado."
    ],
    hints: [
      "La función necesita tres parámetros.",
      "Compara el texto operacion utilizando ==.",
      "Utiliza if y elif para revisar las opciones.",
      "Cada operación debe devolver su resultado con return.",
      "La llamada de prueba debe utilizar el texto \"suma\"."
    ],
    allowedCategories: ["datos", "funciones", "decisiones", "matematicas"],
    initialBlocks: null,
    expectedBehavior: "La llamada calculadora(20, 5, \"suma\") debe devolver 25."
  },


  // =========================================================================
  // TEMA 26: FUNCIONES COMBINADAS (10 RETOS)
  // =========================================================================

  {
    id: 1,
    topicId: 26,
    levelId: 1,
    number: 1,
    title: "Utilizar dos funciones",
    objective: "Reconocer que un programa puede utilizar varias funciones.",
    statement: "Crea una función llamada mostrar_titulo que muestre Academia Python y otra llamada mostrar_mensaje que muestre Estoy aprendiendo. Ejecuta ambas en orden.",
    instructions: [
      "Define la función mostrar_titulo.",
      "Dentro de ella muestra Academia Python.",
      "Define la función mostrar_mensaje.",
      "Dentro de ella muestra Estoy aprendiendo.",
      "Ejecuta primero mostrar_titulo().",
      "Ejecuta después mostrar_mensaje()."
    ],
    hints: [
      "Cada función tiene su propia definición.",
      "Utiliza def para crear cada función.",
      "Las llamadas se escriben después de las definiciones.",
      "Respeta el orden solicitado."
    ],
    allowedCategories: ["datos", "funciones"],
    initialBlocks: null,
    expectedBehavior: "Deben mostrarse dos líneas: Academia Python y Estoy aprendiendo."
  },

  {
    id: 2,
    topicId: 26,
    levelId: 1,
    number: 2,
    title: "Una función que llama a otra",
    objective: "Comprender cómo una función puede ejecutar otra función.",
    statement: "Crea una función llamada saludar que muestre Hola, estudiante. Crea otra función llamada iniciar que ejecute saludar. Ejecuta iniciar().",
    instructions: [
      "Define la función saludar.",
      "Dentro de saludar muestra Hola, estudiante.",
      "Define la función iniciar.",
      "Dentro de iniciar escribe la llamada saludar().",
      "Ejecuta iniciar()."
    ],
    hints: [
      "Primero define saludar.",
      "Después define iniciar.",
      "La función iniciar debe llamar a saludar.",
      "La última instrucción debe ser iniciar()."
    ],
    allowedCategories: ["datos", "funciones"],
    initialBlocks: null,
    expectedBehavior: "La pantalla debe mostrar: Hola, estudiante."
  },

  {
    id: 3,
    topicId: 26,
    levelId: 2,
    number: 3,
    title: "Combinar saludo y despedida",
    objective: "Organizar diferentes tareas en funciones independientes.",
    statement: "Crea una función saludar que muestre Buenos días y otra función despedir que muestre Hasta pronto. Crea una tercera función llamada iniciar que ejecute ambas en ese orden.",
    instructions: [
      "Define la función saludar.",
      "Dentro muestra Buenos días.",
      "Define la función despedir.",
      "Dentro muestra Hasta pronto.",
      "Define la función iniciar.",
      "Dentro de iniciar llama primero a saludar() y después a despedir().",
      "Ejecuta iniciar()."
    ],
    hints: [
      "Cada tarea debe tener su propia función.",
      "La función iniciar organiza el orden de ejecución.",
      "Llama a saludar antes de despedir.",
      "Ejecuta solamente iniciar() al final."
    ],
    allowedCategories: ["datos", "funciones"],
    initialBlocks: null,
    expectedBehavior: "Deben mostrarse Buenos días y después Hasta pronto."
  },

  {
    id: 4,
    topicId: 26,
    levelId: 2,
    number: 4,
    title: "Combinar funciones matemáticas",
    objective: "Utilizar el resultado devuelto por una función en otra operación.",
    statement: "Crea una función llamada obtener_suma que reciba dos números y devuelva su suma. Crea otra función llamada mostrar_resultado que reciba un número y lo muestre. Calcula la suma de 6 y 9 y envía el resultado a mostrar_resultado.",
    instructions: [
      "Define obtener_suma con dos parámetros.",
      "Utiliza return para devolver la suma.",
      "Define mostrar_resultado con un parámetro llamado resultado.",
      "Dentro de ella utiliza print(resultado).",
      "Llama a obtener_suma(6, 9) y guarda el resultado.",
      "Envía ese resultado a mostrar_resultado()."
    ],
    hints: [
      "obtener_suma debe devolver un valor.",
      "mostrar_resultado recibe el valor que se le envía.",
      "Primero calcula la suma y guárdala en una variable.",
      "Después llama a mostrar_resultado con esa variable."
    ],
    allowedCategories: ["datos", "funciones", "matematicas"],
    initialBlocks: null,
    expectedBehavior: "La pantalla debe mostrar: 15."
  },

  {
    id: 5,
    topicId: 26,
    levelId: 3,
    number: 5,
    title: "Calcular y clasificar una nota",
    objective: "Combinar funciones que calculan resultados con funciones que los clasifican.",
    statement: "Crea una función que reciba tres notas y devuelva su promedio. Crea otra función que reciba el promedio y muestre Aprobado si es mayor o igual a 15, o Sigue practicando si es menor. Utiliza las notas 16, 18 y 14.",
    instructions: [
      "Define calcular_promedio con tres parámetros.",
      "Devuelve la suma de las tres notas dividida entre 3.",
      "Define clasificar con un parámetro llamado promedio.",
      "Utiliza if para comprobar si el promedio es mayor o igual a 15.",
      "Muestra el mensaje correspondiente.",
      "Calcula el promedio de 16, 18 y 14.",
      "Envía el promedio a la función clasificar."
    ],
    hints: [
      "El promedio se calcula sumando las tres notas y dividiendo entre 3.",
      "La primera función debe devolver el promedio con return.",
      "La segunda función recibe ese resultado.",
      "Utiliza promedio >= 15 para decidir el mensaje."
    ],
    allowedCategories: ["datos", "funciones", "decisiones", "matematicas"],
    initialBlocks: null,
    expectedBehavior: "El promedio debe ser 16.0 y el mensaje debe ser: Aprobado."
  },

  {
    id: 6,
    topicId: 26,
    levelId: 3,
    number: 6,
    title: "Crear una secuencia de operaciones",
    objective: "Coordinar varias funciones para realizar un cálculo completo.",
    statement: "Crea una función que calcule el doble de un número y devuelva el resultado. Crea otra función que calcule el triple. Finalmente, crea una función principal que calcule ambos resultados para el número 4 y los muestre.",
    instructions: [
      "Define calcular_doble con el parámetro numero.",
      "Devuelve numero multiplicado por 2.",
      "Define calcular_triple con el parámetro numero.",
      "Devuelve numero multiplicado por 3.",
      "Define una función llamada iniciar.",
      "Dentro de iniciar calcula el doble y el triple de 4.",
      "Muestra ambos resultados.",
      "Ejecuta iniciar()."
    ],
    hints: [
      "Cada cálculo debe tener su propia función.",
      "El doble se obtiene con numero * 2.",
      "El triple se obtiene con numero * 3.",
      "La función iniciar llama a las otras dos funciones.",
      "Guarda cada resultado en una variable diferente."
    ],
    allowedCategories: ["datos", "funciones", "matematicas"],
    initialBlocks: null,
    expectedBehavior: "El doble de 4 debe ser 8 y el triple debe ser 12."
  },

  {
    id: 7,
    topicId: 26,
    levelId: 4,
    number: 7,
    title: "Analizar una lista mediante funciones",
    objective: "Separar el cálculo y la presentación de resultados en funciones diferentes.",
    statement: "Crea una función que reciba una lista y devuelva su suma. Crea otra que reciba la misma lista y devuelva su promedio. Finalmente, utiliza una función principal para mostrar ambos resultados. Trabaja con [10, 20, 30, 40].",
    instructions: [
      "Define calcular_suma con el parámetro numeros.",
      "Devuelve la suma de la lista utilizando sum().",
      "Define calcular_promedio con el parámetro numeros.",
      "Devuelve sum(numeros) dividido entre len(numeros).",
      "Define mostrar_informe con el parámetro numeros.",
      "Dentro de mostrar_informe llama a las dos funciones anteriores.",
      "Muestra la suma y el promedio.",
      "Ejecuta mostrar_informe([10, 20, 30, 40])."
    ],
    hints: [
      "La primera función devuelve sum(numeros).",
      "La segunda función devuelve sum(numeros) / len(numeros).",
      "La función mostrar_informe recibe la lista.",
      "Envía la misma lista a las dos funciones de cálculo.",
      "Muestra los resultados después de obtenerlos."
    ],
    allowedCategories: ["datos", "listas", "funciones", "matematicas"],
    initialBlocks: null,
    expectedBehavior: "La suma debe ser 100 y el promedio debe ser 25.0."
  },

  {
    id: 8,
    topicId: 26,
    levelId: 4,
    number: 8,
    title: "Buscar y presentar un número",
    objective: "Combinar una función de búsqueda con otra función de presentación.",
    statement: "Crea una función que reciba una lista y un número, y devuelva True si el número está en la lista o False si no está. Crea otra función que reciba ese resultado y muestre un mensaje. Comprueba si el número 7 está en [2, 4, 7, 9].",
    instructions: [
      "Define buscar_numero con los parámetros numeros y buscado.",
      "Utiliza una condición para comprobar si buscado está en numeros.",
      "Devuelve True si aparece.",
      "Devuelve False si no aparece.",
      "Define mostrar_resultado con un parámetro llamado encontrado.",
      "Si encontrado es True, muestra Número encontrado.",
      "En caso contrario, muestra Número no encontrado.",
      "Ejecuta la búsqueda con [2, 4, 7, 9] y el número 7.",
      "Envía el resultado a mostrar_resultado."
    ],
    hints: [
      "Puedes utilizar buscado in numeros para comprobar si aparece.",
      "La función buscar_numero debe devolver un valor booleano.",
      "La función mostrar_resultado recibe True o False.",
      "Utiliza if y else para elegir el mensaje."
    ],
    allowedCategories: ["datos", "listas", "funciones", "decisiones"],
    initialBlocks: null,
    expectedBehavior: "La pantalla debe mostrar: Número encontrado."
  },

  {
    id: 9,
    topicId: 26,
    levelId: 5,
    number: 9,
    title: "Sistema de análisis de notas",
    objective: "Integrar funciones para calcular y presentar información de una lista.",
    statement: "Crea funciones independientes para calcular la suma, el promedio y la cantidad de notas mayores o iguales a 15. Crea una función principal que utilice las tres y muestre un informe. Trabaja con [12, 18, 15, 10, 20].",
    instructions: [
      "Define calcular_suma para devolver la suma de las notas.",
      "Define calcular_promedio para devolver el promedio.",
      "Define contar_aprobadas para recorrer las notas y contar las que sean mayores o iguales a 15.",
      "Define mostrar_informe con el parámetro notas.",
      "Dentro de mostrar_informe llama a las tres funciones.",
      "Muestra la suma, el promedio y la cantidad de notas aprobatorias.",
      "Ejecuta mostrar_informe() enviando la lista indicada."
    ],
    hints: [
      "Utiliza sum(notas) para calcular la suma.",
      "Utiliza sum(notas) / len(notas) para el promedio.",
      "La función contar_aprobadas necesita un contador.",
      "Recorre la lista con for.",
      "Comprueba cada nota con nota >= 15.",
      "La función principal debe reunir los tres resultados."
    ],
    allowedCategories: ["datos", "listas", "funciones", "repeticiones", "decisiones", "matematicas"],
    initialBlocks: null,
    expectedBehavior: "La suma debe ser 75, el promedio 15.0 y la cantidad de notas mayores o iguales a 15 debe ser 3."
  },

  {
    id: 10,
    topicId: 26,
    levelId: 5,
    number: 10,
    title: "Construir un programa modular",
    objective: "Organizar un programa completo utilizando funciones que colaboran entre sí.",
    statement: "Crea una función que devuelva el doble de un número, otra que devuelva el triple y una función principal que reciba una lista de números. La función principal debe mostrar el doble y el triple de cada número. Utiliza [2, 4, 6].",
    instructions: [
      "Define calcular_doble con el parámetro numero y devuelve numero * 2.",
      "Define calcular_triple con el parámetro numero y devuelve numero * 3.",
      "Define procesar_lista con el parámetro numeros.",
      "Dentro de procesar_lista utiliza un ciclo for.",
      "Para cada número llama a calcular_doble().",
      "Para cada número llama a calcular_triple().",
      "Muestra el número original, su doble y su triple.",
      "Ejecuta procesar_lista([2, 4, 6])."
    ],
    hints: [
      "Las funciones calcular_doble y calcular_triple deben devolver resultados.",
      "La función principal recibe una lista.",
      "Utiliza for numero in numeros.",
      "Guarda los resultados en variables diferentes.",
      "Muestra los tres valores en cada repetición."
    ],
    allowedCategories: ["datos", "listas", "funciones", "repeticiones", "matematicas"],
    initialBlocks: null,
    expectedBehavior: "Deben mostrarse estos resultados: 2, doble 4, triple 6; 4, doble 8, triple 12; 6, doble 12, triple 18."
  },


  // =========================================================================
  // TEMA 27: DICCIONARIOS (10 RETOS)
  // =========================================================================

  {
    id: 1,
    topicId: 27,
    levelId: 1,
    number: 1,
    title: "Crear un diccionario",
    objective: "Reconocer que un diccionario almacena información mediante claves y valores.",
    statement: "Crea un diccionario llamado estudiante con dos datos: nombre Ana y edad 10. Muestra el diccionario completo.",
    instructions: [
      "Crea una variable llamada estudiante.",
      "Utiliza llaves para crear un diccionario.",
      "Agrega la clave nombre con el valor Ana.",
      "Agrega la clave edad con el valor 10.",
      "Muestra el diccionario."
    ],
    hints: [
      "Los diccionarios utilizan llaves: {}.",
      "Cada dato tiene una clave y un valor.",
      "Separa la clave y el valor utilizando dos puntos.",
      "Los elementos se separan con comas."
    ],
    allowedCategories: ["datos", "diccionarios"],
    initialBlocks: null,
    expectedBehavior: "El diccionario debe contener nombre: Ana y edad: 10."
  },

  {
    id: 2,
    topicId: 27,
    levelId: 1,
    number: 2,
    title: "Consultar un dato",
    objective: "Acceder al valor de un diccionario utilizando una clave.",
    statement: "Crea un diccionario llamado mascota con el animal Perro y el color Marrón. Muestra solamente el animal.",
    instructions: [
      "Crea un diccionario llamado mascota.",
      "Agrega la clave animal con el valor Perro.",
      "Agrega la clave color con el valor Marrón.",
      "Utiliza la clave animal para acceder a su valor.",
      "Muestra el resultado."
    ],
    hints: [
      "Los datos de un diccionario se consultan utilizando su clave.",
      "La clave debe escribirse entre comillas.",
      "Puedes utilizar mascota[\"animal\"]."
    ],
    allowedCategories: ["datos", "diccionarios"],
    initialBlocks: null,
    expectedBehavior: "La pantalla debe mostrar: Perro."
  },

  {
    id: 3,
    topicId: 27,
    levelId: 2,
    number: 3,
    title: "Consultar varios datos",
    objective: "Obtener diferentes valores de un mismo diccionario.",
    statement: "Crea un diccionario llamado estudiante con nombre Luis, edad 11 y ciudad Lima. Muestra el nombre y la ciudad.",
    instructions: [
      "Crea el diccionario estudiante.",
      "Agrega las claves nombre, edad y ciudad.",
      "Asigna Luis a nombre.",
      "Asigna 11 a edad.",
      "Asigna Lima a ciudad.",
      "Muestra estudiante[\"nombre\"].",
      "Muestra estudiante[\"ciudad\"]."
    ],
    hints: [
      "Cada dato tiene una clave diferente.",
      "Para consultar el nombre utiliza estudiante[\"nombre\"].",
      "Para consultar la ciudad utiliza estudiante[\"ciudad\"].",
      "Puedes utilizar dos instrucciones print()."
    ],
    allowedCategories: ["datos", "diccionarios"],
    initialBlocks: null,
    expectedBehavior: "Deben mostrarse Luis y Lima, en ese orden."
  },

  {
    id: 4,
    topicId: 27,
    levelId: 2,
    number: 4,
    title: "Modificar un dato",
    objective: "Cambiar el valor asociado a una clave existente.",
    statement: "Crea un diccionario llamado producto con nombre Cuaderno y precio 8. Cambia el precio a 10 y muestra el diccionario.",
    instructions: [
      "Crea un diccionario llamado producto.",
      "Agrega la clave nombre con el valor Cuaderno.",
      "Agrega la clave precio con el valor 8.",
      "Asigna el valor 10 a la clave precio.",
      "Muestra el diccionario."
    ],
    hints: [
      "Puedes modificar un dato utilizando su clave.",
      "Escribe producto[\"precio\"] = 10.",
      "La clave nombre debe conservar su valor.",
      "Muestra el diccionario después de modificarlo."
    ],
    allowedCategories: ["datos", "diccionarios"],
    initialBlocks: null,
    expectedBehavior: "El diccionario debe contener nombre: Cuaderno y precio: 10."
  },

  {
    id: 5,
    topicId: 27,
    levelId: 3,
    number: 5,
    title: "Agregar un nuevo dato",
    objective: "Agregar una nueva clave y un valor a un diccionario.",
    statement: "Crea un diccionario llamado estudiante con nombre Ana y edad 10. Agrega la clave curso con el valor Python y muestra el diccionario.",
    instructions: [
      "Crea el diccionario estudiante.",
      "Agrega nombre con el valor Ana.",
      "Agrega edad con el valor 10.",
      "Crea una nueva clave llamada curso.",
      "Asigna Python como valor de curso.",
      "Muestra el diccionario."
    ],
    hints: [
      "Puedes agregar una nueva clave utilizando una asignación.",
      "Escribe estudiante[\"curso\"] = \"Python\".",
      "No necesitas crear otro diccionario.",
      "Muestra el diccionario después de agregar el dato."
    ],
    allowedCategories: ["datos", "diccionarios"],
    initialBlocks: null,
    expectedBehavior: "El diccionario debe contener nombre: Ana, edad: 10 y curso: Python."
  },

  {
    id: 6,
    topicId: 27,
    levelId: 3,
    number: 6,
    title: "Eliminar un dato",
    objective: "Eliminar una clave y su valor utilizando pop().",
    statement: "Crea un diccionario llamado producto con nombre Lápiz, precio 2 y color Azul. Elimina el dato color utilizando pop() y muestra el diccionario.",
    instructions: [
      "Crea el diccionario producto.",
      "Agrega nombre, precio y color.",
      "Utiliza pop() para eliminar la clave color.",
      "Muestra el diccionario final."
    ],
    hints: [
      "pop() elimina una clave y su valor.",
      "Escribe producto.pop(\"color\").",
      "Los otros dos datos deben permanecer.",
      "Muestra el diccionario después de eliminar el dato."
    ],
    allowedCategories: ["datos", "diccionarios"],
    initialBlocks: null,
    expectedBehavior: "El diccionario final debe contener nombre: Lápiz y precio: 2."
  },

  {
    id: 7,
    topicId: 27,
    levelId: 4,
    number: 7,
    title: "Contar datos del diccionario",
    objective: "Utilizar len() para conocer cuántas claves contiene un diccionario.",
    statement: "Crea un diccionario llamado estudiante con nombre, edad, ciudad y curso. Muestra cuántos datos contiene.",
    instructions: [
      "Crea un diccionario llamado estudiante.",
      "Agrega cuatro claves: nombre, edad, ciudad y curso.",
      "Asigna un valor a cada clave.",
      "Utiliza len() para contar las claves.",
      "Muestra el resultado."
    ],
    hints: [
      "len() también funciona con diccionarios.",
      "La función cuenta las claves almacenadas.",
      "Utiliza len(estudiante)."
    ],
    allowedCategories: ["datos", "diccionarios"],
    initialBlocks: null,
    expectedBehavior: "La cantidad de claves debe ser: 4."
  },

  {
    id: 8,
    topicId: 27,
    levelId: 4,
    number: 8,
    title: "Recorrer un diccionario",
    objective: "Utilizar un ciclo for para recorrer las claves de un diccionario.",
    statement: "Crea un diccionario llamado colores con tres claves: primero Rojo, segundo Azul y tercero Verde. Recorre el diccionario y muestra cada clave.",
    instructions: [
      "Crea un diccionario llamado colores.",
      "Agrega las claves primero, segundo y tercero.",
      "Asigna un color a cada clave.",
      "Utiliza un ciclo for para recorrer el diccionario.",
      "Muestra cada clave."
    ],
    hints: [
      "Un ciclo for puede recorrer las claves de un diccionario.",
      "Puedes utilizar for clave in colores:.",
      "Dentro del ciclo utiliza print(clave).",
      "Los nombres de las claves deben aparecer en el orden de inserción."
    ],
    allowedCategories: ["datos", "diccionarios", "repeticiones"],
    initialBlocks: null,
    expectedBehavior: "Deben mostrarse las claves primero, segundo y tercero, en ese orden."
  },

  {
    id: 9,
    topicId: 27,
    levelId: 5,
    number: 9,
    title: "Crear una ficha de estudiante",
    objective: "Integrar creación, consulta y modificación de un diccionario.",
    statement: "Crea un diccionario con nombre Carlos, edad 12 y curso Python. Cambia la edad a 13, agrega la clave ciudad con el valor Cusco y muestra el nombre, la nueva edad y la ciudad.",
    instructions: [
      "Crea un diccionario llamado estudiante.",
      "Agrega nombre con el valor Carlos.",
      "Agrega edad con el valor 12.",
      "Agrega curso con el valor Python.",
      "Modifica edad para que tenga el valor 13.",
      "Agrega la clave ciudad con el valor Cusco.",
      "Muestra el nombre, la edad y la ciudad."
    ],
    hints: [
      "Primero crea las tres claves iniciales.",
      "Modifica la edad con estudiante[\"edad\"] = 13.",
      "Agrega la ciudad con estudiante[\"ciudad\"] = \"Cusco\".",
      "Consulta cada dato utilizando su clave."
    ],
    allowedCategories: ["datos", "diccionarios"],
    initialBlocks: null,
    expectedBehavior: "Deben mostrarse Carlos, 13 y Cusco, en ese orden."
  },

  {
    id: 10,
    topicId: 27,
    levelId: 5,
    number: 10,
    title: "Administrar una ficha de producto",
    objective: "Integrar operaciones de creación, consulta, modificación, eliminación y recorrido de diccionarios.",
    statement: "Crea un diccionario de un producto con nombre Mochila, precio 45 y stock 10. Cambia el precio a 50, agrega la clave color con el valor Negro, elimina la clave stock y muestra todas las claves y valores del diccionario.",
    instructions: [
      "Crea un diccionario llamado producto.",
      "Agrega nombre con el valor Mochila.",
      "Agrega precio con el valor 45.",
      "Agrega stock con el valor 10.",
      "Modifica el precio a 50.",
      "Agrega la clave color con el valor Negro.",
      "Elimina stock utilizando pop().",
      "Recorre el diccionario utilizando for.",
      "Muestra cada clave y su valor correspondiente."
    ],
    hints: [
      "Crea el diccionario utilizando llaves.",
      "Modifica el precio mediante producto[\"precio\"] = 50.",
      "Agrega el color mediante producto[\"color\"] = \"Negro\".",
      "Utiliza producto.pop(\"stock\") para eliminar stock.",
      "Puedes recorrer las claves con for clave in producto:.",
      "Dentro del ciclo muestra producto[clave] junto con la clave."
    ],
    allowedCategories: ["datos", "diccionarios", "repeticiones"],
    initialBlocks: null,
    expectedBehavior: "El diccionario final debe contener nombre: Mochila, precio: 50 y color: Negro. La clave stock ya no debe existir."
  }

);
