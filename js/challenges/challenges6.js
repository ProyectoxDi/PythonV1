window.ACADEMIA = window.ACADEMIA || {};
window.ACADEMIA.CHALLENGES = window.ACADEMIA.CHALLENGES || [];

window.ACADEMIA.CHALLENGES.push(

  // =========================================================================
  // TEMA 16: BREAK Y CONTINUE
  // RETOS 1 AL 10
  // =========================================================================

  {
    id: 1,
    topicId: 16,
    levelId: 1,
    number: 1,
    title: "Detener una repetición",
    objective: "Comprender cómo break permite detener un ciclo antes de que termine normalmente.",
    statement: "Crea un programa que muestre los números del 1 al 10, pero que detenga el ciclo cuando llegue al número 5.",
    instructions: [
      "Crea un ciclo for para recorrer los números del 1 al 10.",
      "Comprueba si el número actual es igual a 5.",
      "Si es 5, utiliza break para detener el ciclo.",
      "Si no es 5, muestra el número."
    ],
    hints: [
      "break permite salir inmediatamente de un ciclo.",
      "Utiliza una condición para reconocer el número 5.",
      "Coloca break dentro de la condición."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Decisiones", "Repeticiones"],
    initialBlocks: null,
    expectedBehavior: "Debe mostrar 1, 2, 3 y 4. Al llegar a 5, el ciclo debe detenerse."
  },

  {
    id: 2,
    topicId: 16,
    levelId: 1,
    number: 2,
    title: "Saltar una repetición",
    objective: "Comprender cómo continue permite saltar una vuelta del ciclo.",
    statement: "Crea un programa que muestre los números del 1 al 5, pero que no muestre el número 3. Utiliza continue.",
    instructions: [
      "Crea un ciclo for para recorrer los números del 1 al 5.",
      "Comprueba si el número actual es igual a 3.",
      "Si es 3, utiliza continue.",
      "Si no es 3, muestra el número."
    ],
    hints: [
      "continue no termina todo el ciclo.",
      "Solamente salta las instrucciones restantes de la vuelta actual.",
      "Coloca continue cuando el número sea 3."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Decisiones", "Repeticiones"],
    initialBlocks: null,
    expectedBehavior: "Debe mostrar 1, 2, 4 y 5. El número 3 no debe aparecer."
  },

  {
    id: 3,
    topicId: 16,
    levelId: 2,
    number: 3,
    title: "Detenerse en un número",
    objective: "Aplicar break para detener una secuencia cuando se cumple una condición.",
    statement: "Crea un programa que recorra los números del 1 al 10 y se detenga cuando encuentre el número 7. Muestra todos los números anteriores al 7.",
    instructions: [
      "Utiliza un ciclo for para recorrer los números del 1 al 10.",
      "Comprueba si el número actual es igual a 7.",
      "Si es 7, utiliza break.",
      "Antes de llegar a 7, muestra cada número."
    ],
    hints: [
      "El ciclo debe recorrer una secuencia del 1 al 10.",
      "La condición debe detectar el número 7.",
      "Utiliza break para detener el recorrido."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Decisiones", "Repeticiones"],
    initialBlocks: null,
    expectedBehavior: "Debe mostrar 1, 2, 3, 4, 5 y 6. El ciclo termina al encontrar 7."
  },

  {
    id: 4,
    topicId: 16,
    levelId: 2,
    number: 4,
    title: "Saltar los números pares",
    objective: "Aplicar continue para omitir valores que cumplen una condición.",
    statement: "Crea un programa que recorra los números del 1 al 10 y muestre solamente los números impares. Utiliza continue para saltar los pares.",
    instructions: [
      "Utiliza un ciclo for para recorrer los números del 1 al 10.",
      "Comprueba si el número es divisible entre 2.",
      "Si es par, utiliza continue.",
      "Muestra los números que no fueron omitidos."
    ],
    hints: [
      "Los números pares dejan residuo cero al dividirse entre 2.",
      "Utiliza numero % 2 == 0.",
      "Cuando la condición sea verdadera, utiliza continue."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Decisiones", "Repeticiones"],
    initialBlocks: null,
    expectedBehavior: "Debe mostrar 1, 3, 5, 7 y 9."
  },

  {
    id: 5,
    topicId: 16,
    levelId: 3,
    number: 5,
    title: "Contar hasta encontrar un límite",
    objective: "Combinar un contador y break para detener un ciclo.",
    statement: "Crea un programa que cuente desde 1 y se detenga cuando el contador llegue a 8. Muestra cada número contado antes de detener el ciclo.",
    instructions: [
      "Crea una variable contador con el valor 1.",
      "Utiliza un ciclo while.",
      "Comprueba si contador es igual a 8.",
      "Si es 8, utiliza break.",
      "Si no es 8, muestra contador.",
      "Aumenta contador en 1."
    ],
    hints: [
      "El ciclo while puede repetirse mientras True.",
      "Necesitas comprobar cuándo el contador llega a 8.",
      "break detendrá el ciclo cuando se cumpla la condición."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Decisiones", "Repeticiones"],
    initialBlocks: null,
    expectedBehavior: "Debe mostrar los números del 1 al 7 y detenerse cuando contador llegue a 8."
  },

  {
    id: 6,
    topicId: 16,
    levelId: 3,
    number: 6,
    title: "Sumar sin incluir el número cinco",
    objective: "Combinar continue con un acumulador para omitir un valor.",
    statement: "Crea un programa que sume los números del 1 al 10, pero que no incluya el número 5 en la suma. Utiliza continue.",
    instructions: [
      "Crea una variable suma con el valor 0.",
      "Utiliza un ciclo for para recorrer los números del 1 al 10.",
      "Comprueba si el número actual es igual a 5.",
      "Si es 5, utiliza continue.",
      "Si no es 5, agrega el número al acumulador.",
      "Muestra el resultado final."
    ],
    hints: [
      "El acumulador comienza en cero.",
      "continue permite saltar el número 5.",
      "Solamente debes sumar los números que no sean 5."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Decisiones", "Repeticiones"],
    initialBlocks: null,
    expectedBehavior: "Debe sumar 1 + 2 + 3 + 4 + 6 + 7 + 8 + 9 + 10 y mostrar 50."
  },

  {
    id: 7,
    topicId: 16,
    levelId: 4,
    number: 7,
    title: "Buscar el primer número par",
    objective: "Resolver una búsqueda sencilla utilizando un ciclo y break.",
    statement: "Crea un programa que recorra los números del 1 al 20 y se detenga cuando encuentre el primer número divisible entre 6.",
    instructions: [
      "Utiliza un ciclo for para recorrer los números del 1 al 20.",
      "Comprueba si el número actual es divisible entre 6.",
      "Si el residuo es cero, muestra el número encontrado.",
      "Utiliza break para detener el ciclo después de encontrarlo."
    ],
    hints: [
      "Utiliza el operador % para comprobar la divisibilidad.",
      "La condición es numero % 6 == 0.",
      "break debe ejecutarse después de encontrar el número."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Decisiones", "Repeticiones"],
    initialBlocks: null,
    expectedBehavior: "Debe encontrar y mostrar el número 6 y detener el ciclo."
  },

  {
    id: 8,
    topicId: 16,
    levelId: 4,
    number: 8,
    title: "Sumar números permitidos",
    objective: "Combinar continue, break y acumuladores en un mismo programa.",
    statement: "Crea un programa que recorra los números del 1 al 15. Debe saltar los números pares y detenerse cuando encuentre el número 11. Suma solamente los números impares anteriores al 11.",
    instructions: [
      "Crea una variable suma con el valor 0.",
      "Utiliza un ciclo for para recorrer los números del 1 al 15.",
      "Si el número es igual a 11, utiliza break.",
      "Si el número es par, utiliza continue.",
      "Suma los números que no fueron omitidos.",
      "Muestra el resultado final."
    ],
    hints: [
      "Primero debes comprobar si llegaste al número 11.",
      "Después comprueba si el número es par.",
      "Solo debes acumular los números impares anteriores al 11."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Decisiones", "Repeticiones"],
    initialBlocks: null,
    expectedBehavior: "Debe sumar 1 + 3 + 5 + 7 + 9 y mostrar 25. El ciclo debe detenerse al llegar a 11."
  },

  {
    id: 9,
    topicId: 16,
    levelId: 5,
    number: 9,
    title: "Buscar un resultado",
    objective: "Integrar condiciones, contadores, continue y break para realizar una búsqueda.",
    statement: "Crea un programa que recorra los números del 1 al 30. Debe ignorar los números divisibles entre 4 y detenerse cuando encuentre el primer número divisible entre 7. Muestra el número encontrado y cuántos números fueron ignorados.",
    instructions: [
      "Crea una variable ignorados con el valor 0.",
      "Utiliza un ciclo for para recorrer los números del 1 al 30.",
      "Si el número es divisible entre 7, muestra el número y utiliza break.",
      "Si el número es divisible entre 4, aumenta ignorados en 1 y utiliza continue.",
      "Muestra la cantidad de números ignorados al finalizar."
    ],
    hints: [
      "Comprueba primero si el número es divisible entre 7.",
      "Si no es el número buscado, comprueba si es divisible entre 4.",
      "Aumenta el contador de ignorados antes de utilizar continue.",
      "El primer número divisible entre 7 es 7."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Decisiones", "Repeticiones"],
    initialBlocks: null,
    expectedBehavior: "Debe encontrar el número 7. Antes de encontrarlo, debe ignorar el número 4, por lo que ignorados debe ser 1."
  },

  {
    id: 10,
    topicId: 16,
    levelId: 5,
    number: 10,
    title: "Sistema de búsqueda y selección",
    objective: "Resolver un problema integrador utilizando break, continue, contadores y acumuladores.",
    statement: "Crea un programa que recorra los números del 1 al 20. Debe detenerse al llegar al 15, ignorar los números pares y sumar solamente los números impares anteriores al 15. También debe contar cuántos números fueron sumados.",
    instructions: [
      "Crea una variable suma con el valor 0.",
      "Crea una variable contador con el valor 0.",
      "Utiliza un ciclo for para recorrer los números del 1 al 20.",
      "Si el número es igual a 15, utiliza break.",
      "Si el número es par, utiliza continue.",
      "Suma el número cuando sea impar.",
      "Aumenta contador cuando agregues un número a suma.",
      "Muestra el total acumulado y la cantidad de números sumados."
    ],
    hints: [
      "El ciclo debe detenerse antes de procesar el número 15.",
      "Utiliza continue para omitir los números pares.",
      "El acumulador recibe solamente números impares.",
      "El contador aumenta únicamente cuando un número se suma."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Decisiones", "Repeticiones"],
    initialBlocks: null,
    expectedBehavior: "Debe sumar 1 + 3 + 5 + 7 + 9 + 11 + 13 y mostrar 49. Debe contar 7 números."
  },

  // =========================================================================
  // TEMA 17: CADENAS DE TEXTO
  // RETOS 1 AL 10
  // =========================================================================

  {
    id: 1,
    topicId: 17,
    levelId: 1,
    number: 1,
    title: "Crear un mensaje",
    objective: "Reconocer cómo almacenar una cadena de texto en una variable.",
    statement: "Crea una variable llamada mensaje, guarda en ella el texto 'Hola, estoy aprendiendo Python' y muestra su contenido.",
    instructions: [
      "Crea una variable llamada mensaje.",
      "Asigna el texto 'Hola, estoy aprendiendo Python'.",
      "Utiliza print para mostrar el contenido de la variable."
    ],
    hints: [
      "Una cadena de texto contiene caracteres.",
      "El texto debe escribirse entre comillas.",
      "Utiliza print(mensaje) para mostrarlo."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Texto"],
    initialBlocks: null,
    expectedBehavior: "Debe mostrar: Hola, estoy aprendiendo Python."
  },

  {
    id: 2,
    topicId: 17,
    levelId: 1,
    number: 2,
    title: "Unir dos palabras",
    objective: "Comprender cómo unir cadenas de texto utilizando el operador +.",
    statement: "Crea dos variables: una con la palabra 'Hola' y otra con la palabra 'mundo'. Únelas para mostrar el mensaje 'Hola mundo'.",
    instructions: [
      "Crea una variable llamada palabra1 con el texto 'Hola'.",
      "Crea una variable llamada palabra2 con el texto 'mundo'.",
      "Utiliza el operador + para unir ambas palabras.",
      "Incluye un espacio entre ellas.",
      "Muestra el resultado."
    ],
    hints: [
      "El operador + puede unir cadenas de texto.",
      "Puedes agregar un espacio utilizando ' '.",
      "La unión debe producir 'Hola mundo'."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Texto"],
    initialBlocks: null,
    expectedBehavior: "Debe mostrar: Hola mundo."
  },

  {
    id: 3,
    topicId: 17,
    levelId: 2,
    number: 3,
    title: "Contar caracteres",
    objective: "Aplicar la función len para conocer la longitud de una cadena.",
    statement: "Crea una variable llamada palabra con el texto 'Python'. Utiliza len para conocer cuántos caracteres tiene.",
    instructions: [
      "Crea una variable palabra con el texto 'Python'.",
      "Utiliza la función len para contar sus caracteres.",
      "Guarda el resultado en una variable llamada cantidad.",
      "Muestra la cantidad."
    ],
    hints: [
      "len permite conocer la longitud de un texto.",
      "Puedes utilizar len(palabra).",
      "Recuerda que cada letra cuenta como un carácter."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Texto"],
    initialBlocks: null,
    expectedBehavior: "Debe mostrar 6."
  },

  {
    id: 4,
    topicId: 17,
    levelId: 2,
    number: 4,
    title: "Cambiar a mayúsculas",
    objective: "Utilizar upper para transformar una cadena de texto.",
    statement: "Crea una variable con el texto 'academia python'. Utiliza upper para convertirlo completamente a mayúsculas.",
    instructions: [
      "Crea una variable llamada mensaje.",
      "Asigna el texto 'academia python'.",
      "Utiliza el método upper().",
      "Muestra el resultado."
    ],
    hints: [
      "upper() transforma las letras a mayúsculas.",
      "Utiliza mensaje.upper().",
      "El resultado debe contener solamente letras mayúsculas."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Texto"],
    initialBlocks: null,
    expectedBehavior: "Debe mostrar: ACADEMIA PYTHON."
  },

  {
    id: 5,
    topicId: 17,
    levelId: 3,
    number: 5,
    title: "Cambiar a minúsculas",
    objective: "Aplicar lower para transformar una cadena de texto.",
    statement: "Crea una variable con el texto 'HOLA MUNDO'. Utiliza lower para convertir todas las letras a minúsculas.",
    instructions: [
      "Crea una variable llamada mensaje.",
      "Asigna el texto 'HOLA MUNDO'.",
      "Utiliza el método lower().",
      "Muestra el resultado."
    ],
    hints: [
      "lower() convierte las letras a minúsculas.",
      "Utiliza mensaje.lower().",
      "El resultado debe ser 'hola mundo'."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Texto"],
    initialBlocks: null,
    expectedBehavior: "Debe mostrar: hola mundo."
  },

  {
    id: 6,
    topicId: 17,
    levelId: 3,
    number: 6,
    title: "Reemplazar una palabra",
    objective: "Utilizar replace para modificar una parte de una cadena.",
    statement: "Crea una variable con el texto 'Me gusta Java'. Utiliza replace para cambiar la palabra 'Java' por 'Python'.",
    instructions: [
      "Crea una variable llamada mensaje con el texto 'Me gusta Java'.",
      "Utiliza el método replace().",
      "Reemplaza 'Java' por 'Python'.",
      "Guarda el resultado en una variable llamada nuevo_mensaje.",
      "Muestra el nuevo mensaje."
    ],
    hints: [
      "replace permite reemplazar una parte del texto.",
      "Utiliza mensaje.replace('Java', 'Python').",
      "El texto original no necesita modificarse."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Texto"],
    initialBlocks: null,
    expectedBehavior: "Debe mostrar: Me gusta Python."
  },

  {
    id: 7,
    topicId: 17,
    levelId: 4,
    number: 7,
    title: "Separar palabras",
    objective: "Aplicar split para dividir una cadena en partes.",
    statement: "Crea una variable con el texto 'rojo azul verde'. Utiliza split para separar las tres palabras y muestra la lista obtenida.",
    instructions: [
      "Crea una variable llamada colores con el texto 'rojo azul verde'.",
      "Utiliza el método split().",
      "Guarda el resultado en una variable llamada lista_colores.",
      "Muestra la lista."
    ],
    hints: [
      "split() permite separar un texto en partes.",
      "Por defecto, separa utilizando los espacios en blanco.",
      "El resultado será una lista con tres elementos."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Texto", "Listas"],
    initialBlocks: null,
    expectedBehavior: "Debe mostrar una lista equivalente a ['rojo', 'azul', 'verde']."
  },

  {
    id: 8,
    topicId: 17,
    levelId: 4,
    number: 8,
    title: "Buscar una palabra",
    objective: "Utilizar in para comprobar si una palabra aparece dentro de un texto.",
    statement: "Crea un programa que revise si la palabra 'Python' aparece dentro del texto 'Estoy aprendiendo Python'. Si aparece, muestra 'Palabra encontrada'. En caso contrario, muestra 'Palabra no encontrada'.",
    instructions: [
      "Crea una variable llamada mensaje con el texto 'Estoy aprendiendo Python'.",
      "Comprueba si 'Python' está dentro de mensaje utilizando in.",
      "Utiliza if para mostrar 'Palabra encontrada'.",
      "Utiliza else para mostrar 'Palabra no encontrada'."
    ],
    hints: [
      "in permite comprobar si un texto está contenido en otro.",
      "La expresión 'Python' in mensaje devuelve True si aparece.",
      "Utiliza una condición if-else."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Texto", "Decisiones"],
    initialBlocks: null,
    expectedBehavior: "Debe mostrar: Palabra encontrada."
  },

  {
    id: 9,
    topicId: 17,
    levelId: 5,
    number: 9,
    title: "Analizar un mensaje",
    objective: "Integrar métodos de cadenas, variables y condiciones.",
    statement: "Crea un programa que analice el texto 'Academia Python'. Debe mostrar el texto en mayúsculas, indicar cuántos caracteres tiene y comprobar si contiene la palabra 'Python'.",
    instructions: [
      "Crea una variable llamada mensaje con el texto 'Academia Python'.",
      "Utiliza upper() para mostrar el mensaje en mayúsculas.",
      "Utiliza len() para contar los caracteres.",
      "Comprueba si 'Python' está dentro del mensaje utilizando in.",
      "Muestra un mensaje indicando si la palabra fue encontrada."
    ],
    hints: [
      "Puedes utilizar más de un método sobre la misma variable.",
      "len cuenta también los espacios.",
      "El operador in permite buscar una palabra dentro del texto."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Texto", "Matemáticas", "Decisiones"],
    initialBlocks: null,
    expectedBehavior: "Debe mostrar ACADEMIA PYTHON, indicar que el texto tiene 15 caracteres y mostrar que la palabra Python fue encontrada."
  },

  {
    id: 10,
    topicId: 17,
    levelId: 5,
    number: 10,
    title: "Constructor de mensajes",
    objective: "Resolver un problema integrador utilizando concatenación y métodos de cadenas.",
    statement: "Crea un programa que construya un mensaje de presentación. Debe utilizar las variables nombre (con Ana) y curso (con Python), unir sus contenidos y mostrar el mensaje en mayúsculas junto con la cantidad de caracteres.",
    instructions: [
      "Crea una variable nombre con el texto 'Ana'.",
      "Crea una variable curso con el texto 'Python'.",
      "Construye un mensaje que diga 'Hola, soy Ana y estudio Python'.",
      "Utiliza concatenación para unir los textos.",
      "Convierte el mensaje a mayúsculas.",
      "Cuenta los caracteres del mensaje original.",
      "Muestra el mensaje en mayúsculas y la cantidad de caracteres."
    ],
    hints: [
      "Puedes unir varias cadenas utilizando +.",
      "Agrega los espacios y signos de puntuación necesarios.",
      "Utiliza upper() para transformar el mensaje.",
      "Utiliza len() para contar los caracteres del mensaje."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Texto", "Matemáticas"],
    initialBlocks: null,
    expectedBehavior: "Debe mostrar HOLA, SOY ANA Y ESTUDIO PYTHON y una longitud de 30 caracteres."
  },

  // =========================================================================
  // TEMA 18: LISTAS
  // RETOS 1 AL 10
  // =========================================================================

  {
    id: 1,
    topicId: 18,
    levelId: 1,
    number: 1,
    title: "Crear una lista",
    objective: "Comprender cómo almacenar varios elementos dentro de una lista.",
    statement: "Crea una lista llamada frutas que contenga las palabras 'manzana', 'pera' y 'uva'. Después, muestra la lista completa.",
    instructions: [
      "Crea una lista llamada frutas.",
      "Agrega los textos 'manzana', 'pera' y 'uva'.",
      "Utiliza print para mostrar la lista."
    ],
    hints: [
      "Una lista se escribe utilizando corchetes.",
      "Separa los elementos con comas.",
      "Los textos deben escribirse entre comillas."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Listas"],
    initialBlocks: null,
    expectedBehavior: "Debe mostrar ['manzana', 'pera', 'uva']."
  },

  {
    id: 2,
    topicId: 18,
    levelId: 1,
    number: 2,
    title: "Crear una lista de números",
    objective: "Reconocer cómo almacenar diferentes números en una lista.",
    statement: "Crea una lista llamada numeros que contenga los valores 10, 20, 30, 40 y 50. Después, muestra la lista.",
    instructions: [
      "Crea una variable llamada numeros.",
      "Asigna una lista con los valores 10, 20, 30, 40 y 50.",
      "Muestra la lista completa."
    ],
    hints: [
      "Las listas pueden almacenar números.",
      "Utiliza corchetes para crear la lista.",
      "Separa los números con comas."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Listas"],
    initialBlocks: null,
    expectedBehavior: "Debe mostrar [10, 20, 30, 40, 50]."
  },

  {
    id: 3,
    topicId: 18,
    levelId: 2,
    number: 3,
    title: "Acceder al primer elemento",
    objective: "Comprender cómo utilizar índices para acceder a los elementos de una lista.",
    statement: "Crea una lista llamada animales con los elementos 'perro', 'gato' y 'conejo'. Muestra solamente el primer elemento.",
    instructions: [
      "Crea la lista animales con tres elementos.",
      "Utiliza el índice 0 para acceder al primer elemento.",
      "Muestra el elemento obtenido."
    ],
    hints: [
      "Las posiciones de una lista comienzan en cero.",
      "El primer elemento se encuentra en el índice 0.",
      "Puedes utilizar animales[0]."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Listas"],
    initialBlocks: null,
    expectedBehavior: "Debe mostrar: perro."
  },

  {
    id: 4,
    topicId: 18,
    levelId: 2,
    number: 4,
    title: "Conocer el tamaño de una lista",
    objective: "Utilizar len para conocer la cantidad de elementos de una lista.",
    statement: "Crea una lista llamada colores con cinco colores. Utiliza len para conocer cuántos elementos contiene.",
    instructions: [
      "Crea una lista con los colores rojo, azul, verde, amarillo y negro.",
      "Utiliza len para contar los elementos.",
      "Guarda el resultado en una variable llamada cantidad.",
      "Muestra la cantidad."
    ],
    hints: [
      "len permite conocer el tamaño de una lista.",
      "Utiliza len(colores).",
      "Cada color representa un elemento."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Listas"],
    initialBlocks: null,
    expectedBehavior: "Debe mostrar 5."
  },

  {
    id: 5,
    topicId: 18,
    levelId: 3,
    number: 5,
    title: "Agregar un elemento",
    objective: "Aplicar append para agregar elementos al final de una lista.",
    statement: "Crea una lista con las frutas 'manzana' y 'pera'. Después, agrega 'naranja' utilizando append y muestra la lista.",
    instructions: [
      "Crea una lista llamada frutas con 'manzana' y 'pera'.",
      "Utiliza append para agregar 'naranja'.",
      "Muestra la lista actualizada."
    ],
    hints: [
      "append agrega un elemento al final de una lista.",
      "Utiliza frutas.append('naranja').",
      "La lista debe terminar con tres frutas."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Listas"],
    initialBlocks: null,
    expectedBehavior: "Debe mostrar ['manzana', 'pera', 'naranja']."
  },

  {
    id: 6,
    topicId: 18,
    levelId: 3,
    number: 6,
    title: "Eliminar un elemento",
    objective: "Utilizar remove para eliminar un elemento de una lista.",
    statement: "Crea una lista de cuatro animales: 'perro', 'gato', 'conejo' y 'pez'. Elimina 'conejo' utilizando remove y muestra la lista actualizada.",
    instructions: [
      "Crea la lista animales con cuatro elementos.",
      "Utiliza remove para eliminar 'conejo'.",
      "Muestra la lista después de eliminarlo."
    ],
    hints: [
      "remove elimina un elemento indicando su valor.",
      "Utiliza animales.remove('conejo').",
      "La lista debe conservar los otros tres animales."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Listas"],
    initialBlocks: null,
    expectedBehavior: "Debe mostrar ['perro', 'gato', 'pez']."
  },

  {
    id: 7,
    topicId: 18,
    levelId: 4,
    number: 7,
    title: "Modificar un elemento",
    objective: "Aplicar índices para cambiar el contenido de una posición de la lista.",
    statement: "Crea una lista llamada colores con 'rojo', 'azul' y 'verde'. Cambia el segundo elemento por 'amarillo' y muestra la lista.",
    instructions: [
      "Crea la lista colores con tres elementos.",
      "Recuerda que el segundo elemento tiene el índice 1.",
      "Asigna 'amarillo' a colores[1].",
      "Muestra la lista actualizada."
    ],
    hints: [
      "Los índices comienzan en cero.",
      "La segunda posición corresponde al índice 1.",
      "Puedes modificar un elemento mediante una asignación."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Listas"],
    initialBlocks: null,
    expectedBehavior: "Debe mostrar ['rojo', 'amarillo', 'verde']."
  },

  {
    id: 8,
    topicId: 18,
    levelId: 4,
    number: 8,
    title: "Recorrer una lista",
    objective: "Utilizar for para recorrer y mostrar los elementos de una lista.",
    statement: "Crea una lista llamada animales con los elementos 'perro', 'gato', 'conejo' y 'pez'. Utiliza un ciclo for para mostrar cada animal en una línea diferente.",
    instructions: [
      "Crea la lista animales con cuatro elementos.",
      "Utiliza un ciclo for para recorrer la lista.",
      "En cada repetición, muestra el animal actual."
    ],
    hints: [
      "for permite recorrer los elementos de una lista.",
      "Puedes utilizar for animal in animales.",
      "La instrucción print debe estar dentro del ciclo."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Listas", "Repeticiones"],
    initialBlocks: null,
    expectedBehavior: "Debe mostrar perro, gato, conejo y pez, cada uno en una línea diferente."
  },

  {
    id: 9,
    topicId: 18,
    levelId: 5,
    number: 9,
    title: "Sumar elementos de una lista",
    objective: "Integrar listas, ciclos y acumuladores para calcular una suma.",
    statement: "Crea una lista llamada notas con los valores 12, 15, 18 y 10. Utiliza un ciclo for y un acumulador para sumar todas las notas.",
    instructions: [
      "Crea la lista notas con los valores 12, 15, 18 y 10.",
      "Crea una variable suma con el valor 0.",
      "Utiliza un ciclo for para recorrer la lista.",
      "Agrega cada nota al acumulador.",
      "Muestra la suma total."
    ],
    hints: [
      "El acumulador debe comenzar en cero.",
      "Cada vuelta del ciclo agrega una nota.",
      "Puedes utilizar suma = suma + nota."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Listas", "Matemáticas", "Repeticiones"],
    initialBlocks: null,
    expectedBehavior: "Debe sumar 12 + 15 + 18 + 10 y mostrar 55."
  },

  {
    id: 10,
    topicId: 18,
    levelId: 5,
    number: 10,
    title: "Administrador de una lista",
    objective: "Resolver un problema integrador utilizando creación, modificación, eliminación y recorrido de listas.",
    statement: "Crea una lista de tres tareas: 'estudiar', 'leer' y 'dibujar'. Agrega una nueva tarea llamada 'programar', cambia 'leer' por 'practicar' y elimina 'dibujar'. Finalmente, muestra la lista y su cantidad de elementos.",
    instructions: [
      "Crea una lista llamada tareas con 'estudiar', 'leer' y 'dibujar'.",
      "Utiliza append para agregar 'programar'.",
      "Modifica el segundo elemento para que sea 'practicar'.",
      "Utiliza remove para eliminar 'dibujar'.",
      "Muestra la lista actualizada.",
      "Utiliza len para contar los elementos.",
      "Muestra la cantidad final."
    ],
    hints: [
      "Primero crea la lista original.",
      "append agrega una nueva tarea al final.",
      "El segundo elemento tiene el índice 1.",
      "remove elimina la tarea indicando su texto.",
      "len permite conocer cuántas tareas quedan."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Listas", "Matemáticas"],
    initialBlocks: null,
    expectedBehavior: "Debe mostrar ['estudiar', 'practicar', 'programar'] y una cantidad de 3 tareas."
  }

);