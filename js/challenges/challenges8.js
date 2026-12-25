
window.ACADEMIA = window.ACADEMIA || {};
window.ACADEMIA.CHALLENGES = window.ACADEMIA.CHALLENGES || [];

window.ACADEMIA.CHALLENGES.push(

  // =========================================================================
  // TEMA 22: ESTADÍSTICA CON LISTAS (10 RETOS)
  // =========================================================================

  {
    id: 1,
    topicId: 22,
    levelId: 1,
    number: 1,
    title: "Contar datos",
    objective: "Reconocer la cantidad de datos almacenados en una lista.",
    statement: "Crea una lista con cinco edades y muestra cuántos datos contiene.",
    instructions: [
      "Crea una lista llamada edades.",
      "Agrega los números 8, 9, 10, 11 y 12.",
      "Utiliza len() para contar los elementos.",
      "Muestra el resultado."
    ],
    hints: [
      "Una lista guarda varios datos.",
      "La función len() permite conocer cuántos elementos contiene una lista.",
      "Escribe len(edades) dentro de print()."
    ],
    allowedCategories: ["datos", "listas"],
    initialBlocks: null,
    expectedBehavior: "La pantalla debe mostrar: 5."
  },

  {
    id: 2,
    topicId: 22,
    levelId: 1,
    number: 2,
    title: "Sumar datos",
    objective: "Utilizar sum() para calcular la suma de los elementos de una lista.",
    statement: "Crea una lista con las cantidades 5, 10, 15 y 20. Muestra la suma total.",
    instructions: [
      "Crea una lista llamada cantidades.",
      "Agrega los números 5, 10, 15 y 20.",
      "Utiliza sum() para sumar los elementos.",
      "Muestra el resultado."
    ],
    hints: [
      "La función sum() suma los números de una lista.",
      "Escribe sum(cantidades).",
      "Puedes colocar la expresión dentro de print()."
    ],
    allowedCategories: ["datos", "listas", "matematicas"],
    initialBlocks: null,
    expectedBehavior: "La suma total debe ser: 50."
  },

  {
    id: 3,
    topicId: 22,
    levelId: 2,
    number: 3,
    title: "Calcular el promedio",
    objective: "Calcular el promedio de un conjunto de números.",
    statement: "Crea una lista con las notas 12, 16, 18 y 14. Calcula el promedio de las cuatro notas.",
    instructions: [
      "Crea una lista llamada notas.",
      "Agrega los números 12, 16, 18 y 14.",
      "Calcula la suma utilizando sum().",
      "Calcula la cantidad de notas utilizando len().",
      "Divide la suma entre la cantidad de notas.",
      "Muestra el promedio."
    ],
    hints: [
      "El promedio se obtiene sumando todos los datos y dividiendo entre la cantidad.",
      "Utiliza sum(notas) para obtener la suma.",
      "Utiliza len(notas) para contar las notas.",
      "La fórmula es sum(notas) / len(notas)."
    ],
    allowedCategories: ["datos", "listas", "matematicas"],
    initialBlocks: null,
    expectedBehavior: "La suma es 60 y el promedio debe ser 15.0."
  },

  {
    id: 4,
    topicId: 22,
    levelId: 2,
    number: 4,
    title: "Encontrar el mayor y el menor",
    objective: "Identificar el valor máximo y mínimo de una lista.",
    statement: "Crea una lista con los números 8, 3, 15, 6 y 10. Encuentra el número mayor y el número menor.",
    instructions: [
      "Crea una lista llamada numeros.",
      "Agrega 8, 3, 15, 6 y 10.",
      "Utiliza max() para encontrar el número mayor.",
      "Utiliza min() para encontrar el número menor.",
      "Muestra ambos resultados."
    ],
    hints: [
      "max() encuentra el valor más grande.",
      "min() encuentra el valor más pequeño.",
      "Utiliza max(numeros) y min(numeros)."
    ],
    allowedCategories: ["datos", "listas", "matematicas"],
    initialBlocks: null,
    expectedBehavior: "El número mayor debe ser 15 y el menor debe ser 3."
  },

  {
    id: 5,
    topicId: 22,
    levelId: 3,
    number: 5,
    title: "Contar notas aprobatorias",
    objective: "Analizar una lista utilizando condiciones y contadores.",
    statement: "Crea una lista con las notas 10, 15, 18, 12, 20 y 14. Cuenta cuántas notas son mayores o iguales a 15.",
    instructions: [
      "Crea una lista llamada notas.",
      "Agrega los valores 10, 15, 18, 12, 20 y 14.",
      "Crea una variable aprobadas con valor inicial 0.",
      "Recorre la lista utilizando for.",
      "Comprueba si cada nota es mayor o igual a 15.",
      "Aumenta el contador cuando se cumpla la condición.",
      "Muestra la cantidad de notas encontradas."
    ],
    hints: [
      "El contador comienza en 0.",
      "Utiliza for nota in notas para recorrer la lista.",
      "La condición es nota >= 15.",
      "Cuando se cumpla, utiliza aprobadas = aprobadas + 1.",
      "Muestra aprobadas después del ciclo."
    ],
    allowedCategories: ["datos", "listas", "repeticiones", "decisiones", "matematicas"],
    initialBlocks: null,
    expectedBehavior: "La cantidad de notas mayores o iguales a 15 debe ser: 3."
  },

  {
    id: 6,
    topicId: 22,
    levelId: 3,
    number: 6,
    title: "Calcular el promedio de edades",
    objective: "Aplicar sum() y len() para analizar datos de una lista.",
    statement: "Crea una lista con las edades 8, 10, 12, 14 y 16. Calcula y muestra el promedio de las edades.",
    instructions: [
      "Crea una lista llamada edades.",
      "Agrega 8, 10, 12, 14 y 16.",
      "Calcula la suma de las edades.",
      "Cuenta cuántas edades contiene la lista.",
      "Divide la suma entre la cantidad.",
      "Muestra el promedio."
    ],
    hints: [
      "La suma de las edades se obtiene con sum(edades).",
      "La cantidad se obtiene con len(edades).",
      "Divide la suma entre la cantidad.",
      "El resultado será un número decimal."
    ],
    allowedCategories: ["datos", "listas", "matematicas"],
    initialBlocks: null,
    expectedBehavior: "El promedio de las edades debe ser: 12.0."
  },

  {
    id: 7,
    topicId: 22,
    levelId: 4,
    number: 7,
    title: "Separar números pares e impares",
    objective: "Clasificar datos de una lista utilizando condiciones.",
    statement: "Crea una lista con los números del 1 al 8. Construye dos listas nuevas: una con los pares y otra con los impares.",
    instructions: [
      "Crea una lista llamada numeros con los valores del 1 al 8.",
      "Crea una lista vacía llamada pares.",
      "Crea una lista vacía llamada impares.",
      "Recorre numeros utilizando for.",
      "Comprueba si cada número es divisible entre 2.",
      "Agrega los números pares a pares.",
      "Agrega los números impares a impares.",
      "Muestra ambas listas."
    ],
    hints: [
      "El operador % obtiene el residuo de una división.",
      "Un número es par cuando numero % 2 == 0.",
      "Utiliza append() para agregar cada número a su lista.",
      "Los números impares no cumplen la condición de paridad."
    ],
    allowedCategories: ["datos", "listas", "repeticiones", "decisiones", "matematicas"],
    initialBlocks: null,
    expectedBehavior: "La lista pares debe ser [2, 4, 6, 8]. La lista impares debe ser [1, 3, 5, 7]."
  },

  {
    id: 8,
    topicId: 22,
    levelId: 4,
    number: 8,
    title: "Encontrar la mediana",
    objective: "Ordenar datos y localizar el valor central de una lista.",
    statement: "Crea una lista con los números 9, 3, 7, 1 y 5. Ordena los datos y encuentra el número que queda en el centro.",
    instructions: [
      "Crea una lista llamada numeros.",
      "Agrega 9, 3, 7, 1 y 5.",
      "Ordena la lista utilizando sort().",
      "Accede al elemento que está en la posición 2.",
      "Muestra el valor central."
    ],
    hints: [
      "Primero debes ordenar los números de menor a mayor.",
      "La lista ordenada será [1, 3, 5, 7, 9].",
      "La posición central es el índice 2.",
      "Utiliza numeros[2]."
    ],
    allowedCategories: ["datos", "listas", "matematicas"],
    initialBlocks: null,
    expectedBehavior: "La lista ordenada debe ser [1, 3, 5, 7, 9]. La mediana debe ser 5."
  },

  {
    id: 9,
    topicId: 22,
    levelId: 5,
    number: 9,
    title: "Informe de notas",
    objective: "Integrar operaciones estadísticas y condiciones para analizar notas.",
    statement: "Crea una lista con las notas 12, 15, 18, 10, 20 y 15. Calcula la suma, el promedio, la nota mayor, la nota menor y la cantidad de notas iguales o superiores a 15.",
    instructions: [
      "Crea una lista llamada notas.",
      "Agrega los valores 12, 15, 18, 10, 20 y 15.",
      "Calcula la suma utilizando sum().",
      "Calcula el promedio utilizando sum() y len().",
      "Encuentra la nota mayor con max().",
      "Encuentra la nota menor con min().",
      "Recorre la lista para contar las notas mayores o iguales a 15.",
      "Muestra todos los resultados."
    ],
    hints: [
      "La suma se obtiene con sum(notas).",
      "El promedio se calcula dividiendo la suma entre len(notas).",
      "Utiliza max() y min() para encontrar los extremos.",
      "Crea un contador antes del ciclo.",
      "Dentro del ciclo utiliza la condición nota >= 15."
    ],
    allowedCategories: ["datos", "listas", "repeticiones", "decisiones", "matematicas"],
    initialBlocks: null,
    expectedBehavior: "La suma debe ser 90, el promedio 15.0, la nota mayor 20, la menor 10 y la cantidad de notas mayores o iguales a 15 debe ser 4."
  },

  {
    id: 10,
    topicId: 22,
    levelId: 5,
    number: 10,
    title: "Analizar un conjunto de datos",
    objective: "Construir un pequeño análisis estadístico utilizando listas.",
    statement: "Crea una lista con los números 4, 8, 6, 10, 12, 8 y 16. Calcula la suma, el promedio, el mayor, el menor, cuenta cuántos números son pares y cuántas veces aparece el número 8.",
    instructions: [
      "Crea una lista llamada datos.",
      "Agrega los números 4, 8, 6, 10, 12, 8 y 16.",
      "Calcula la suma con sum().",
      "Calcula el promedio con sum() y len().",
      "Encuentra el valor mayor y el menor.",
      "Utiliza un ciclo for para contar los números pares.",
      "Utiliza count(8) para contar las apariciones del número 8.",
      "Muestra todos los resultados."
    ],
    hints: [
      "La suma se obtiene con sum(datos).",
      "El promedio se obtiene dividiendo la suma entre len(datos).",
      "Utiliza max(datos) y min(datos).",
      "Un número es par cuando numero % 2 == 0.",
      "Utiliza un contador para registrar los pares.",
      "datos.count(8) cuenta las apariciones del número 8."
    ],
    allowedCategories: ["datos", "listas", "repeticiones", "decisiones", "matematicas"],
    initialBlocks: null,
    expectedBehavior: "La suma debe ser 64, el promedio aproximadamente 9.142857, el mayor 16, el menor 4, la cantidad de pares 7 y las apariciones del número 8 deben ser 2."
  },


  // =========================================================================
  // TEMA 23: FUNCIONES (10 RETOS)
  // =========================================================================

  {
    id: 1,
    topicId: 23,
    levelId: 1,
    number: 1,
    title: "Crear una función",
    objective: "Reconocer cómo se define una función en Python.",
    statement: "Crea una función llamada saludar que muestre el mensaje Hola, estudiante. Después, ejecuta la función.",
    instructions: [
      "Escribe def para comenzar la definición de la función.",
      "Asigna el nombre saludar a la función.",
      "Coloca dos paréntesis y dos puntos al final de la definición.",
      "Dentro de la función utiliza print() para mostrar el mensaje.",
      "Escribe saludar() para ejecutar la función."
    ],
    hints: [
      "Una función comienza con la palabra def.",
      "La estructura es def saludar():",
      "Las instrucciones de la función deben tener sangría.",
      "Para ejecutarla escribe saludar()."
    ],
    allowedCategories: ["datos", "funciones"],
    initialBlocks: null,
    expectedBehavior: "La pantalla debe mostrar: Hola, estudiante."
  },

  {
    id: 2,
    topicId: 23,
    levelId: 1,
    number: 2,
    title: "Ejecutar una función",
    objective: "Comprender que una función puede ejecutarse cuando se realiza una llamada.",
    statement: "Crea una función llamada bienvenida que muestre Bienvenido a Academia Python. Ejecuta la función dos veces.",
    instructions: [
      "Define la función bienvenida.",
      "Dentro de la función muestra el mensaje indicado.",
      "Llama a bienvenida() una primera vez.",
      "Llama a bienvenida() una segunda vez."
    ],
    hints: [
      "Primero debes definir la función.",
      "La definición comienza con def bienvenida():",
      "Cada llamada a bienvenida() ejecuta sus instrucciones.",
      "No necesitas escribir dos funciones diferentes."
    ],
    allowedCategories: ["datos", "funciones"],
    initialBlocks: null,
    expectedBehavior: "El mensaje Bienvenido a Academia Python debe aparecer dos veces."
  },

  {
    id: 3,
    topicId: 23,
    levelId: 2,
    number: 3,
    title: "Mostrar una presentación",
    objective: "Crear una función que agrupe varias instrucciones.",
    statement: "Crea una función llamada presentacion que muestre tres mensajes: Mi nombre es Ana, Tengo 10 años y Me gusta programar. Después, ejecuta la función.",
    instructions: [
      "Define la función presentacion.",
      "Dentro de ella escribe tres instrucciones print().",
      "Muestra el primer mensaje con tu nombre de ejemplo.",
      "Muestra el segundo mensaje con la edad indicada.",
      "Muestra el tercer mensaje.",
      "Ejecuta la función."
    ],
    hints: [
      "Una función puede contener varias instrucciones.",
      "Todas las instrucciones deben tener sangría.",
      "Escribe presentacion() fuera de la función para ejecutarla."
    ],
    allowedCategories: ["datos", "funciones"],
    initialBlocks: null,
    expectedBehavior: "Deben aparecer tres líneas: Mi nombre es Ana, Tengo 10 años y Me gusta programar."
  },

  {
    id: 4,
    topicId: 23,
    levelId: 2,
    number: 4,
    title: "Crear un mensaje repetible",
    objective: "Utilizar una función para evitar repetir instrucciones.",
    statement: "Crea una función llamada mostrar_reglas que muestre tres reglas de programación. Ejecuta la función una vez.",
    instructions: [
      "Define la función mostrar_reglas.",
      "Dentro de la función muestra Respeta las instrucciones.",
      "Muestra Cuida tu trabajo.",
      "Muestra Guarda tus avances.",
      "Ejecuta la función."
    ],
    hints: [
      "Utiliza def mostrar_reglas():",
      "Coloca los tres print() dentro de la función.",
      "Escribe mostrar_reglas() para ejecutar las instrucciones."
    ],
    allowedCategories: ["datos", "funciones"],
    initialBlocks: null,
    expectedBehavior: "Deben aparecer las tres reglas en líneas separadas y en el orden indicado."
  },

  {
    id: 5,
    topicId: 23,
    levelId: 3,
    number: 5,
    title: "Función para mostrar números",
    objective: "Crear una función que realice varias operaciones sencillas.",
    statement: "Crea una función llamada mostrar_numeros que muestre los números 1, 2, 3, 4 y 5 utilizando un ciclo for. Ejecuta la función.",
    instructions: [
      "Define la función mostrar_numeros.",
      "Dentro de la función crea un ciclo for.",
      "Utiliza range(1, 6) para generar los números.",
      "Muestra cada número con print().",
      "Ejecuta la función."
    ],
    hints: [
      "La función comienza con def mostrar_numeros():",
      "El ciclo debe estar dentro de la función.",
      "Puedes utilizar for numero in range(1, 6):",
      "La llamada a la función es mostrar_numeros()."
    ],
    allowedCategories: ["datos", "funciones", "repeticiones"],
    initialBlocks: null,
    expectedBehavior: "Deben mostrarse los números 1, 2, 3, 4 y 5, cada uno en una línea."
  },

  {
    id: 6,
    topicId: 23,
    levelId: 3,
    number: 6,
    title: "Función con una condición",
    objective: "Incluir una condición dentro de una función.",
    statement: "Crea una función llamada revisar_edad que compruebe si una edad fija de 12 años es mayor o igual a 12. Muestra el mensaje correspondiente y ejecuta la función.",
    instructions: [
      "Define la función revisar_edad.",
      "Dentro de ella crea una variable edad con valor 12.",
      "Escribe una condición if para comprobar si edad >= 12.",
      "Si se cumple, muestra Eres mayor o igual a 12 años.",
      "Agrega un else que muestre Tienes menos de 12 años.",
      "Ejecuta la función."
    ],
    hints: [
      "La variable edad debe crearse dentro de la función.",
      "Utiliza if edad >= 12:",
      "El mensaje debe estar dentro del bloque if.",
      "La alternativa se escribe con else:."
    ],
    allowedCategories: ["datos", "funciones", "decisiones"],
    initialBlocks: null,
    expectedBehavior: "La pantalla debe mostrar: Eres mayor o igual a 12 años."
  },

  {
    id: 7,
    topicId: 23,
    levelId: 4,
    number: 7,
    title: "Ejecutar una función varias veces",
    objective: "Reutilizar una función mediante llamadas repetidas.",
    statement: "Crea una función llamada mostrar_mensaje que muestre Estoy aprendiendo Python. Ejecuta la función cuatro veces.",
    instructions: [
      "Define la función mostrar_mensaje.",
      "Dentro de ella coloca un print() con el mensaje indicado.",
      "Llama a la función cuatro veces.",
      "No repitas la definición de la función."
    ],
    hints: [
      "Define la función solamente una vez.",
      "Cada llamada debe escribirse como mostrar_mensaje().",
      "Escribe cuatro llamadas después de la definición."
    ],
    allowedCategories: ["datos", "funciones"],
    initialBlocks: null,
    expectedBehavior: "El mensaje Estoy aprendiendo Python debe aparecer cuatro veces."
  },

  {
    id: 8,
    topicId: 23,
    levelId: 4,
    number: 8,
    title: "Función con una lista",
    objective: "Utilizar una lista dentro de una función.",
    statement: "Crea una función llamada mostrar_frutas que tenga una lista con Manzana, Pera y Uva. Recorre la lista y muestra cada fruta.",
    instructions: [
      "Define la función mostrar_frutas.",
      "Dentro de ella crea una lista llamada frutas.",
      "Agrega Manzana, Pera y Uva.",
      "Utiliza un ciclo for para recorrer la lista.",
      "Muestra cada fruta.",
      "Ejecuta la función."
    ],
    hints: [
      "La lista debe crearse dentro de la función.",
      "Utiliza for fruta in frutas: para recorrerla.",
      "Coloca print(fruta) dentro del ciclo.",
      "Ejecuta la función con mostrar_frutas()."
    ],
    allowedCategories: ["datos", "listas", "funciones", "repeticiones"],
    initialBlocks: null,
    expectedBehavior: "Deben mostrarse tres líneas: Manzana, Pera y Uva."
  },

  {
    id: 9,
    topicId: 23,
    levelId: 5,
    number: 9,
    title: "Función para calcular una suma",
    objective: "Organizar un pequeño procedimiento matemático dentro de una función.",
    statement: "Crea una función llamada calcular_suma que sume los números del 1 al 5 utilizando un ciclo for y muestre el resultado. Ejecuta la función.",
    instructions: [
      "Define la función calcular_suma.",
      "Dentro de ella crea una variable total con valor 0.",
      "Utiliza un ciclo for con range(1, 6).",
      "Acumula cada número en total.",
      "Muestra el resultado después del ciclo.",
      "Ejecuta la función."
    ],
    hints: [
      "El acumulador debe comenzar en 0.",
      "Utiliza for numero in range(1, 6):",
      "Dentro del ciclo suma con total = total + numero.",
      "Muestra total después de terminar el ciclo."
    ],
    allowedCategories: ["datos", "funciones", "repeticiones", "matematicas"],
    initialBlocks: null,
    expectedBehavior: "La función debe mostrar: 15."
  },

  {
    id: 10,
    topicId: 23,
    levelId: 5,
    number: 10,
    title: "Crear un pequeño programa con funciones",
    objective: "Integrar varias funciones independientes en un mismo programa.",
    statement: "Crea dos funciones: una llamada mostrar_titulo que muestre Academia Python y otra llamada mostrar_consejo que muestre Practica todos los días. Ejecuta ambas funciones en ese orden.",
    instructions: [
      "Define la función mostrar_titulo.",
      "Dentro de ella muestra Academia Python.",
      "Define la función mostrar_consejo.",
      "Dentro de ella muestra Practica todos los días.",
      "Ejecuta primero mostrar_titulo().",
      "Ejecuta después mostrar_consejo()."
    ],
    hints: [
      "Cada función debe tener su propia definición con def.",
      "No coloques una función dentro de la otra.",
      "Cada función puede tener su propio print().",
      "Las llamadas se escriben después de las definiciones."
    ],
    allowedCategories: ["datos", "funciones"],
    initialBlocks: null,
    expectedBehavior: "Primero debe mostrarse Academia Python y después Practica todos los días."
  },


  // =========================================================================
  // TEMA 24: PARÁMETROS (10 RETOS)
  // =========================================================================

  {
    id: 1,
    topicId: 24,
    levelId: 1,
    number: 1,
    title: "Enviar un nombre",
    objective: "Comprender que una función puede recibir un dato mediante un parámetro.",
    statement: "Crea una función llamada saludar que reciba un nombre y muestre un saludo. Ejecuta la función enviando el nombre Ana.",
    instructions: [
      "Define una función llamada saludar.",
      "Coloca nombre dentro de los paréntesis de la función.",
      "Dentro de la función muestra Hola seguido del nombre recibido.",
      "Ejecuta saludar() enviando el texto Ana."
    ],
    hints: [
      "Un parámetro se escribe dentro de los paréntesis de la definición.",
      "La definición comienza con def saludar(nombre):",
      "Puedes mostrar el saludo con print(\"Hola\", nombre).",
      "La llamada es saludar(\"Ana\")."
    ],
    allowedCategories: ["datos", "funciones"],
    initialBlocks: null,
    expectedBehavior: "La pantalla debe mostrar: Hola Ana."
  },

  {
    id: 2,
    topicId: 24,
    levelId: 1,
    number: 2,
    title: "Enviar una edad",
    objective: "Enviar un número como argumento a una función.",
    statement: "Crea una función llamada mostrar_edad que reciba una edad y la muestre en pantalla. Ejecuta la función enviando el número 10.",
    instructions: [
      "Define la función mostrar_edad.",
      "Coloca edad como parámetro.",
      "Dentro de la función muestra el valor recibido.",
      "Ejecuta mostrar_edad(10)."
    ],
    hints: [
      "El parámetro se escribe en la definición.",
      "Utiliza def mostrar_edad(edad):",
      "Dentro de la función puedes escribir print(edad).",
      "Envía el número 10 al realizar la llamada."
    ],
    allowedCategories: ["datos", "funciones"],
    initialBlocks: null,
    expectedBehavior: "La pantalla debe mostrar: 10."
  },

  {
    id: 3,
    topicId: 24,
    levelId: 2,
    number: 3,
    title: "Personalizar un saludo",
    objective: "Utilizar un parámetro para personalizar el mensaje de una función.",
    statement: "Crea una función llamada bienvenida que reciba un nombre y muestre Bienvenido a Academia Python, seguido del nombre. Ejecuta la función con Luis.",
    instructions: [
      "Define la función bienvenida.",
      "Agrega nombre como parámetro.",
      "Dentro de la función muestra el mensaje y el nombre recibido.",
      "Ejecuta bienvenida(\"Luis\")."
    ],
    hints: [
      "El parámetro permite cambiar el nombre sin modificar la función.",
      "Puedes utilizar print(\"Bienvenido a Academia Python\", nombre).",
      "Recuerda enviar el texto entre comillas al llamar la función."
    ],
    allowedCategories: ["datos", "funciones"],
    initialBlocks: null,
    expectedBehavior: "La pantalla debe mostrar: Bienvenido a Academia Python Luis."
  },

  {
    id: 4,
    topicId: 24,
    levelId: 2,
    number: 4,
    title: "Multiplicar un número",
    objective: "Recibir un número como parámetro y realizar una operación matemática.",
    statement: "Crea una función llamada mostrar_doble que reciba un número y muestre su doble. Ejecuta la función enviando el número 7.",
    instructions: [
      "Define la función mostrar_doble.",
      "Coloca numero como parámetro.",
      "Dentro de la función calcula numero * 2.",
      "Muestra el resultado.",
      "Ejecuta mostrar_doble(7)."
    ],
    hints: [
      "El parámetro recibe el número enviado.",
      "El doble se calcula multiplicando por 2.",
      "Puedes escribir print(numero * 2).",
      "El número enviado será 7."
    ],
    allowedCategories: ["datos", "funciones", "matematicas"],
    initialBlocks: null,
    expectedBehavior: "La pantalla debe mostrar: 14."
  },

  {
    id: 5,
    topicId: 24,
    levelId: 3,
    number: 5,
    title: "Sumar dos números",
    objective: "Crear una función que reciba dos parámetros numéricos.",
    statement: "Crea una función llamada sumar que reciba dos números y muestre su suma. Ejecuta la función enviando 8 y 5.",
    instructions: [
      "Define la función sumar.",
      "Coloca numero1 y numero2 como parámetros.",
      "Dentro de la función suma ambos valores.",
      "Muestra el resultado.",
      "Ejecuta sumar(8, 5)."
    ],
    hints: [
      "Una función puede recibir más de un parámetro.",
      "Separa los parámetros utilizando una coma.",
      "La definición comienza con def sumar(numero1, numero2):",
      "La suma se calcula con numero1 + numero2."
    ],
    allowedCategories: ["datos", "funciones", "matematicas"],
    initialBlocks: null,
    expectedBehavior: "La pantalla debe mostrar: 13."
  },

  {
    id: 6,
    topicId: 24,
    levelId: 3,
    number: 6,
    title: "Calcular el área de un rectángulo",
    objective: "Utilizar dos parámetros para realizar un cálculo geométrico.",
    statement: "Crea una función llamada calcular_area que reciba la base y la altura de un rectángulo. Calcula y muestra su área. Ejecuta la función con base 8 y altura 4.",
    instructions: [
      "Define la función calcular_area.",
      "Agrega base y altura como parámetros.",
      "Multiplica ambos valores.",
      "Muestra el resultado.",
      "Ejecuta calcular_area(8, 4)."
    ],
    hints: [
      "El área de un rectángulo se calcula multiplicando base por altura.",
      "Utiliza dos parámetros separados por una coma.",
      "La operación es base * altura.",
      "Envía 8 como base y 4 como altura."
    ],
    allowedCategories: ["datos", "funciones", "matematicas"],
    initialBlocks: null,
    expectedBehavior: "El área del rectángulo debe ser: 32."
  },

  {
    id: 7,
    topicId: 24,
    levelId: 4,
    number: 7,
    title: "Comparar dos números",
    objective: "Combinar parámetros y condiciones dentro de una función.",
    statement: "Crea una función llamada comparar que reciba dos números y muestre cuál es mayor. Si son iguales, debe mostrar Son iguales. Ejecuta la función enviando 15 y 9.",
    instructions: [
      "Define la función comparar con los parámetros numero1 y numero2.",
      "Utiliza if para comprobar si numero1 es mayor que numero2.",
      "Muestra el primer número si es mayor.",
      "Utiliza elif para comprobar si numero2 es mayor.",
      "Muestra el segundo número si es mayor.",
      "Utiliza else para mostrar Son iguales.",
      "Ejecuta comparar(15, 9)."
    ],
    hints: [
      "La función debe recibir dos valores.",
      "La primera condición puede ser numero1 > numero2.",
      "La segunda condición puede ser numero2 > numero1.",
      "Si ninguna condición se cumple, los números son iguales."
    ],
    allowedCategories: ["datos", "funciones", "decisiones"],
    initialBlocks: null,
    expectedBehavior: "La pantalla debe indicar que el número mayor es 15."
  },

  {
    id: 8,
    topicId: 24,
    levelId: 4,
    number: 8,
    title: "Clasificar una nota",
    objective: "Utilizar un parámetro numérico para tomar una decisión.",
    statement: "Crea una función llamada revisar_nota que reciba una nota. Si es mayor o igual a 15, muestra Aprobado. En caso contrario, muestra Sigue practicando. Ejecuta la función con la nota 18.",
    instructions: [
      "Define la función revisar_nota con el parámetro nota.",
      "Utiliza una condición if para comprobar si nota >= 15.",
      "Si se cumple, muestra Aprobado.",
      "Utiliza else para mostrar Sigue practicando.",
      "Ejecuta revisar_nota(18)."
    ],
    hints: [
      "El parámetro nota recibe el valor enviado.",
      "La condición es nota >= 15.",
      "El mensaje Aprobado debe estar dentro del if.",
      "El otro mensaje debe estar dentro del else."
    ],
    allowedCategories: ["datos", "funciones", "decisiones"],
    initialBlocks: null,
    expectedBehavior: "La pantalla debe mostrar: Aprobado."
  },

  {
    id: 9,
    topicId: 24,
    levelId: 5,
    number: 9,
    title: "Analizar una lista recibida",
    objective: "Enviar una lista como parámetro y analizar sus elementos.",
    statement: "Crea una función llamada analizar_numeros que reciba una lista. Dentro de la función calcula la suma y el promedio de sus elementos. Ejecuta la función enviando la lista [10, 20, 30, 40].",
    instructions: [
      "Define la función analizar_numeros con el parámetro numeros.",
      "Dentro de la función calcula la suma utilizando sum().",
      "Calcula la cantidad de elementos utilizando len().",
      "Calcula el promedio dividiendo la suma entre la cantidad.",
      "Muestra la suma y el promedio.",
      "Ejecuta la función enviando [10, 20, 30, 40]."
    ],
    hints: [
      "Una lista también puede enviarse como argumento.",
      "La función debe comenzar con def analizar_numeros(numeros):",
      "Utiliza sum(numeros) para sumar los datos.",
      "Utiliza len(numeros) para conocer la cantidad.",
      "Calcula el promedio dividiendo la suma entre la cantidad."
    ],
    allowedCategories: ["datos", "listas", "funciones", "matematicas"],
    initialBlocks: null,
    expectedBehavior: "La suma debe ser 100 y el promedio debe ser 25.0."
  },

  {
    id: 10,
    topicId: 24,
    levelId: 5,
    number: 10,
    title: "Crear un analizador de notas",
    objective: "Integrar parámetros, listas, ciclos y condiciones dentro de una función.",
    statement: "Crea una función llamada analizar_notas que reciba una lista de notas. La función debe calcular el promedio y contar cuántas notas son mayores o iguales a 15. Ejecuta la función enviando [12, 18, 15, 10, 20].",
    instructions: [
      "Define la función analizar_notas con el parámetro notas.",
      "Calcula la suma utilizando sum().",
      "Calcula el promedio utilizando len().",
      "Crea un contador aprobadas con valor inicial 0.",
      "Recorre las notas utilizando for.",
      "Comprueba si cada nota es mayor o igual a 15.",
      "Aumenta el contador cuando se cumpla la condición.",
      "Muestra el promedio y la cantidad de notas aprobatorias.",
      "Ejecuta la función enviando [12, 18, 15, 10, 20]."
    ],
    hints: [
      "La lista se recibe mediante el parámetro notas.",
      "El promedio se calcula con sum(notas) / len(notas).",
      "El contador debe comenzar en 0.",
      "Utiliza for nota in notas para recorrer los elementos.",
      "La condición es nota >= 15.",
      "Si se cumple, aumenta aprobadas en 1.",
      "Muestra los resultados después del recorrido."
    ],
    allowedCategories: ["datos", "listas", "funciones", "repeticiones", "decisiones", "matematicas"],
    initialBlocks: null,
    expectedBehavior: "El promedio debe ser 15.0 y la cantidad de notas mayores o iguales a 15 debe ser 3."
  }

);
