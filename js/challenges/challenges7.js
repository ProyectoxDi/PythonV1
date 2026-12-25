
window.ACADEMIA = window.ACADEMIA || {};
window.ACADEMIA.CHALLENGES = window.ACADEMIA.CHALLENGES || [];

window.ACADEMIA.CHALLENGES.push(

  // =========================================================================
  // TEMA 19: ÍNDICES Y POSICIONES (10 RETOS)
  // =========================================================================

  {
    id: 1,
    topicId: 19,
    levelId: 1,
    number: 1,
    title: "Reconocer las posiciones",
    objective: "Identificar que cada elemento de una lista tiene una posición.",
    statement: "Crea una lista con los nombres Ana, Luis y Pedro. Después, muestra el primer nombre utilizando su posición.",
    instructions: [
      "Crea una lista llamada nombres.",
      "Agrega los textos Ana, Luis y Pedro.",
      "Utiliza la posición 0 para acceder al primer elemento.",
      "Muestra el resultado con print()."
    ],
    hints: [
      "Una lista se crea utilizando corchetes: [].",
      "Los elementos se separan con comas.",
      "En Python, la primera posición es 0.",
      "Puedes utilizar nombres[0] para obtener el primer nombre."
    ],
    allowedCategories: ["datos", "listas"],
    initialBlocks: null,
    expectedBehavior: "La pantalla debe mostrar: Ana."
  },

  {
    id: 2,
    topicId: 19,
    levelId: 1,
    number: 2,
    title: "Encontrar el último elemento",
    objective: "Reconocer cómo acceder al último elemento de una lista.",
    statement: "Crea una lista con las frutas Manzana, Pera y Uva y muestra la última fruta utilizando su índice.",
    instructions: [
      "Crea una lista llamada frutas.",
      "Agrega Manzana, Pera y Uva.",
      "Utiliza el índice -1 para acceder al último elemento.",
      "Muestra la fruta encontrada."
    ],
    hints: [
      "Los índices negativos permiten contar desde el final.",
      "El índice -1 representa el último elemento.",
      "Escribe frutas[-1] dentro de print()."
    ],
    allowedCategories: ["datos", "listas"],
    initialBlocks: null,
    expectedBehavior: "La pantalla debe mostrar: Uva."
  },

  {
    id: 3,
    topicId: 19,
    levelId: 2,
    number: 3,
    title: "Obtener el segundo elemento",
    objective: "Utilizar correctamente el índice de un elemento.",
    statement: "Crea una lista con los números 10, 20, 30 y 40. Muestra solamente el segundo número.",
    instructions: [
      "Crea una lista llamada numeros.",
      "Agrega los valores 10, 20, 30 y 40.",
      "Recuerda que la primera posición es 0.",
      "Muestra el segundo elemento."
    ],
    hints: [
      "La posición 0 contiene el primer número.",
      "La posición 1 contiene el segundo número.",
      "Utiliza numeros[1]."
    ],
    allowedCategories: ["datos", "listas"],
    initialBlocks: null,
    expectedBehavior: "La pantalla debe mostrar: 20."
  },

  {
    id: 4,
    topicId: 19,
    levelId: 2,
    number: 4,
    title: "Mostrar varias posiciones",
    objective: "Acceder a diferentes elementos de una misma lista.",
    statement: "Crea una lista con los colores Rojo, Azul, Verde, Amarillo y Morado. Muestra el primer, tercer y quinto color.",
    instructions: [
      "Crea una lista llamada colores.",
      "Agrega Rojo, Azul, Verde, Amarillo y Morado.",
      "Accede a las posiciones 0, 2 y 4.",
      "Muestra cada color en una línea."
    ],
    hints: [
      "El primer elemento está en la posición 0.",
      "El tercer elemento está en la posición 2.",
      "El quinto elemento está en la posición 4.",
      "Puedes utilizar print() tres veces."
    ],
    allowedCategories: ["datos", "listas"],
    initialBlocks: null,
    expectedBehavior: "La pantalla debe mostrar, en líneas separadas: Rojo, Verde y Morado."
  },

  {
    id: 5,
    topicId: 19,
    levelId: 3,
    number: 5,
    title: "Cambiar un elemento",
    objective: "Modificar el valor de una posición de una lista.",
    statement: "Crea una lista con los números 5, 10 y 15. Cambia el segundo número por 99 y muestra la lista.",
    instructions: [
      "Crea una lista llamada numeros.",
      "Agrega los valores 5, 10 y 15.",
      "Selecciona la posición 1.",
      "Asigna el valor 99 a esa posición.",
      "Muestra la lista completa."
    ],
    hints: [
      "Puedes cambiar un elemento escribiendo su índice.",
      "La segunda posición es 1.",
      "Utiliza numeros[1] = 99."
    ],
    allowedCategories: ["datos", "listas"],
    initialBlocks: null,
    expectedBehavior: "La lista final debe ser: [5, 99, 15]."
  },

  {
    id: 6,
    topicId: 19,
    levelId: 3,
    number: 6,
    title: "Contar elementos",
    objective: "Utilizar len() para conocer la cantidad de elementos de una lista.",
    statement: "Crea una lista con cinco animales y muestra cuántos elementos contiene.",
    instructions: [
      "Crea una lista llamada animales.",
      "Agrega Perro, Gato, León, Tigre y Oso.",
      "Utiliza len() para contar los elementos.",
      "Muestra el resultado."
    ],
    hints: [
      "La función len() permite conocer la cantidad de elementos.",
      "Escribe len(animales).",
      "No necesitas contar los elementos manualmente."
    ],
    allowedCategories: ["datos", "listas"],
    initialBlocks: null,
    expectedBehavior: "La pantalla debe mostrar: 5."
  },

  {
    id: 7,
    topicId: 19,
    levelId: 4,
    number: 7,
    title: "Obtener posiciones desde el final",
    objective: "Combinar índices negativos para acceder a diferentes elementos.",
    statement: "Crea una lista con los números 10, 20, 30, 40 y 50. Muestra el último y el penúltimo número.",
    instructions: [
      "Crea una lista llamada numeros.",
      "Agrega los cinco números indicados.",
      "Utiliza el índice -1 para obtener el último.",
      "Utiliza el índice -2 para obtener el penúltimo.",
      "Muestra ambos resultados."
    ],
    hints: [
      "El índice -1 representa el último elemento.",
      "El índice -2 representa el elemento anterior.",
      "Utiliza numeros[-1] y numeros[-2]."
    ],
    allowedCategories: ["datos", "listas"],
    initialBlocks: null,
    expectedBehavior: "La pantalla debe mostrar: 50 y 40, en ese orden."
  },

  {
    id: 8,
    topicId: 19,
    levelId: 4,
    number: 8,
    title: "Extraer una parte de la lista",
    objective: "Utilizar los cortes de listas para obtener varios elementos.",
    statement: "Crea una lista con los números 2, 4, 6, 8 y 10. Muestra los tres primeros números utilizando un corte.",
    instructions: [
      "Crea una lista llamada numeros.",
      "Agrega los valores 2, 4, 6, 8 y 10.",
      "Utiliza un corte desde la posición 0 hasta la posición 3, sin incluirla.",
      "Muestra el resultado."
    ],
    hints: [
      "Los cortes de listas utilizan dos puntos: :",
      "La expresión numeros[0:3] obtiene las posiciones 0, 1 y 2.",
      "El límite final no se incluye."
    ],
    allowedCategories: ["datos", "listas"],
    initialBlocks: null,
    expectedBehavior: "La pantalla debe mostrar: [2, 4, 6]."
  },

  {
    id: 9,
    topicId: 19,
    levelId: 5,
    number: 9,
    title: "Buscar por posición",
    objective: "Combinar len() e índices para obtener elementos de una lista.",
    statement: "Crea una lista con las ciudades Lima, Cusco, Tacna y Piura. Muestra la primera ciudad, la última y la cantidad total de ciudades.",
    instructions: [
      "Crea una lista llamada ciudades.",
      "Agrega Lima, Cusco, Arequipa y Piura.",
      "Obtén el primer elemento.",
      "Obtén el último elemento utilizando un índice negativo.",
      "Calcula la cantidad de ciudades con len().",
      "Muestra los tres resultados."
    ],
    hints: [
      "El primer elemento está en la posición 0.",
      "El último elemento está en la posición -1.",
      "len(ciudades) cuenta los elementos.",
      "Puedes utilizar tres instrucciones print()."
    ],
    allowedCategories: ["datos", "listas"],
    initialBlocks: null,
    expectedBehavior: "La pantalla debe mostrar: Lima, Piura y 4."
  },

  {
    id: 10,
    topicId: 19,
    levelId: 5,
    number: 10,
    title: "Organizar posiciones",
    objective: "Aplicar índices, modificación y cortes en una misma actividad.",
    statement: "Crea una lista con los números 3, 6, 9, 12 y 15. Cambia el segundo elemento por 100, muestra el último elemento y presenta los tres primeros valores.",
    instructions: [
      "Crea una lista llamada valores.",
      "Agrega 3, 6, 9, 12 y 15.",
      "Cambia la posición 1 por el valor 100.",
      "Muestra el último elemento.",
      "Utiliza un corte para mostrar los tres primeros elementos.",
      "Muestra la lista completa."
    ],
    hints: [
      "La segunda posición corresponde al índice 1.",
      "Utiliza valores[1] = 100 para modificarla.",
      "Utiliza valores[-1] para obtener el último elemento.",
      "Utiliza valores[0:3] para obtener los tres primeros."
    ],
    allowedCategories: ["datos", "listas"],
    initialBlocks: null,
    expectedBehavior: "El último elemento debe ser 15. El corte debe mostrar [3, 100, 9]. La lista completa debe ser [3, 100, 9, 12, 15]."
  },


  // =========================================================================
  // TEMA 20: OPERACIONES CON LISTAS (10 RETOS)
  // =========================================================================

  {
    id: 1,
    topicId: 20,
    levelId: 1,
    number: 1,
    title: "Agregar un elemento",
    objective: "Utilizar append() para agregar un elemento al final de una lista.",
    statement: "Crea una lista con las frutas Manzana y Pera y agrega Uva al final. Muestra la lista.",
    instructions: [
      "Crea una lista llamada frutas.",
      "Agrega Manzana y Pera.",
      "Utiliza append() para agregar Uva.",
      "Muestra la lista."
    ],
    hints: [
      "append() agrega un elemento al final.",
      "Escribe frutas.append(\"Uva\").",
      "Después muestra la lista."
    ],
    allowedCategories: ["datos", "listas"],
    initialBlocks: null,
    expectedBehavior: "La lista debe mostrar: ['Manzana', 'Pera', 'Uva']."
  },

  {
    id: 2,
    topicId: 20,
    levelId: 1,
    number: 2,
    title: "Eliminar un elemento",
    objective: "Utilizar remove() para eliminar un valor de una lista.",
    statement: "Crea una lista con los animales Perro, Gato y Conejo y elimina Gato. Muestra la lista.",
    instructions: [
      "Crea una lista llamada animales.",
      "Agrega Perro, Gato y Conejo.",
      "Utiliza remove() para eliminar Gato.",
      "Muestra la lista final."
    ],
    hints: [
      "remove() elimina un elemento por su valor.",
      "Escribe animales.remove(\"Gato\").",
      "Muestra la lista después de eliminarlo."
    ],
    allowedCategories: ["datos", "listas"],
    initialBlocks: null,
    expectedBehavior: "La lista final debe ser: ['Perro', 'Conejo']."
  },

  {
    id: 3,
    topicId: 20,
    levelId: 2,
    number: 3,
    title: "Agregar varios números",
    objective: "Agregar diferentes elementos a una lista mediante append().",
    statement: "Crea una lista vacía y agrega los números 5, 10 y 15. Muestra el resultado.",
    instructions: [
      "Crea una lista vacía llamada numeros.",
      "Utiliza append() para agregar 5.",
      "Agrega también 10 y 15.",
      "Muestra la lista."
    ],
    hints: [
      "Una lista vacía se escribe: [].",
      "Puedes utilizar append() varias veces.",
      "Agrega cada número por separado."
    ],
    allowedCategories: ["datos", "listas"],
    initialBlocks: null,
    expectedBehavior: "La lista debe mostrar: [5, 10, 15]."
  },

  {
    id: 4,
    topicId: 20,
    levelId: 2,
    number: 4,
    title: "Insertar en una posición",
    objective: "Utilizar insert() para colocar un elemento en una posición determinada.",
    statement: "Crea una lista con los números 10 y 30. Inserta el número 20 en la posición 1.",
    instructions: [
      "Crea una lista llamada numeros.",
      "Agrega los valores 10 y 30.",
      "Utiliza insert() para colocar 20 en la posición 1.",
      "Muestra la lista."
    ],
    hints: [
      "insert() necesita una posición y un valor.",
      "La instrucción tiene esta forma: numeros.insert(posicion, valor).",
      "Utiliza numeros.insert(1, 20)."
    ],
    allowedCategories: ["datos", "listas"],
    initialBlocks: null,
    expectedBehavior: "La lista debe mostrar: [10, 20, 30]."
  },

  {
    id: 5,
    topicId: 20,
    levelId: 3,
    number: 5,
    title: "Ordenar números",
    objective: "Utilizar sort() para ordenar los elementos de una lista.",
    statement: "Crea una lista con los números 8, 3, 10, 1 y 5. Ordénalos de menor a mayor.",
    instructions: [
      "Crea una lista llamada numeros.",
      "Agrega 8, 3, 10, 1 y 5.",
      "Utiliza sort() para ordenar la lista.",
      "Muestra el resultado."
    ],
    hints: [
      "sort() organiza los elementos de menor a mayor.",
      "Escribe numeros.sort().",
      "Después muestra la lista."
    ],
    allowedCategories: ["datos", "listas"],
    initialBlocks: null,
    expectedBehavior: "La lista ordenada debe ser: [1, 3, 5, 8, 10]."
  },

  {
    id: 6,
    topicId: 20,
    levelId: 3,
    number: 6,
    title: "Invertir el orden",
    objective: "Utilizar reverse() para invertir el orden de una lista.",
    statement: "Crea una lista con los números 1, 2, 3, 4 y 5. Invierte su orden.",
    instructions: [
      "Crea una lista llamada numeros.",
      "Agrega los valores del 1 al 5.",
      "Utiliza reverse() para invertir el orden.",
      "Muestra la lista."
    ],
    hints: [
      "reverse() cambia el orden de los elementos.",
      "Escribe numeros.reverse().",
      "No necesitas crear otra lista."
    ],
    allowedCategories: ["datos", "listas"],
    initialBlocks: null,
    expectedBehavior: "La lista final debe ser: [5, 4, 3, 2, 1]."
  },

  {
    id: 7,
    topicId: 20,
    levelId: 4,
    number: 7,
    title: "Contar valores repetidos",
    objective: "Utilizar count() para conocer cuántas veces aparece un elemento.",
    statement: "Crea una lista con los números 2, 4, 2, 6, 2 y 8. Cuenta cuántas veces aparece el número 2.",
    instructions: [
      "Crea una lista llamada numeros.",
      "Agrega los valores 2, 4, 2, 6, 2 y 8.",
      "Utiliza count(2) para contar las apariciones.",
      "Muestra el resultado."
    ],
    hints: [
      "count() cuenta cuántas veces aparece un valor.",
      "Escribe numeros.count(2).",
      "El resultado debe ser la cantidad de veces que aparece el número 2."
    ],
    allowedCategories: ["datos", "listas"],
    initialBlocks: null,
    expectedBehavior: "La pantalla debe mostrar: 3."
  },

  {
    id: 8,
    topicId: 20,
    levelId: 4,
    number: 8,
    title: "Unir dos listas",
    objective: "Combinar los elementos de dos listas utilizando extend().",
    statement: "Crea dos listas: grupo1 con 1, 2 y 3, y grupo2 con 4, 5 y 6. Une la segunda lista al final de la primera.",
    instructions: [
      "Crea una lista llamada grupo1 con 1, 2 y 3.",
      "Crea una lista llamada grupo2 con 4, 5 y 6.",
      "Utiliza extend() para agregar los elementos de grupo2 a grupo1.",
      "Muestra grupo1."
    ],
    hints: [
      "extend() agrega los elementos de otra lista.",
      "Escribe grupo1.extend(grupo2).",
      "Después muestra grupo1."
    ],
    allowedCategories: ["datos", "listas"],
    initialBlocks: null,
    expectedBehavior: "La lista grupo1 debe mostrar: [1, 2, 3, 4, 5, 6]."
  },

  {
    id: 9,
    topicId: 20,
    levelId: 5,
    number: 9,
    title: "Administrar una lista de compras",
    objective: "Combinar operaciones para agregar, eliminar y ordenar elementos.",
    statement: "Crea una lista de compras. Agrega Pan, Leche y Arroz, elimina Leche, ordena los productos restantes alfabéticamente y muestra la lista.",
    instructions: [
      "Crea una lista llamada compras con Pan y Leche.",
      "Agrega Arroz utilizando append().",
      "Elimina Leche utilizando remove().",
      "Ordena la lista con sort().",
      "Muestra la lista final."
    ],
    hints: [
      "Primero crea la lista con dos productos.",
      "Utiliza append() para agregar Arroz.",
      "Utiliza remove() para quitar Leche.",
      "Utiliza sort() para ordenar alfabéticamente."
    ],
    allowedCategories: ["datos", "listas"],
    initialBlocks: null,
    expectedBehavior: "La lista final debe ser: ['Arroz', 'Pan']."
  },

  {
    id: 10,
    topicId: 20,
    levelId: 5,
    number: 10,
    title: "Transformar una lista",
    objective: "Integrar distintas operaciones para modificar y organizar una lista.",
    statement: "Crea una lista con los números 9, 3, 6 y 3. Agrega el número 12, elimina una aparición del número 3, ordena la lista y cuenta cuántas veces aparece el número 3.",
    instructions: [
      "Crea una lista llamada numeros con 9, 3, 6 y 3.",
      "Agrega 12 utilizando append().",
      "Elimina una aparición del número 3 utilizando remove().",
      "Ordena la lista utilizando sort().",
      "Cuenta las apariciones del número 3 utilizando count().",
      "Muestra la lista y el resultado del conteo."
    ],
    hints: [
      "append(12) agrega el número al final.",
      "remove(3) elimina solamente la primera aparición del número 3.",
      "sort() ordena los valores.",
      "count(3) cuenta cuántas apariciones quedan."
    ],
    allowedCategories: ["datos", "listas"],
    initialBlocks: null,
    expectedBehavior: "La lista final debe ser: [3, 6, 9, 12]. El conteo del número 3 debe ser: 1."
  },


  // =========================================================================
  // TEMA 21: RECORRIDOS DE LISTAS (10 RETOS)
  // =========================================================================

  {
    id: 1,
    topicId: 21,
    levelId: 1,
    number: 1,
    title: "Recorrer una lista",
    objective: "Comprender cómo utilizar for para visitar cada elemento de una lista.",
    statement: "Crea una lista con los animales Perro, Gato y Conejo y muestra cada animal utilizando un ciclo for.",
    instructions: [
      "Crea una lista llamada animales.",
      "Agrega Perro, Gato y Conejo.",
      "Escribe un ciclo for que recorra la lista.",
      "Muestra el animal en cada repetición."
    ],
    hints: [
      "Un ciclo for permite recorrer los elementos de una lista.",
      "Puedes utilizar: for animal in animales:",
      "Dentro del ciclo utiliza print(animal)."
    ],
    allowedCategories: ["datos", "listas", "repeticiones"],
    initialBlocks: null,
    expectedBehavior: "Deben mostrarse tres líneas: Perro, Gato y Conejo."
  },

  {
    id: 2,
    topicId: 21,
    levelId: 1,
    number: 2,
    title: "Mostrar números de una lista",
    objective: "Recorrer una lista de números utilizando for.",
    statement: "Crea una lista con los números 2, 4, 6 y 8. Muestra cada número por separado.",
    instructions: [
      "Crea una lista llamada numeros.",
      "Agrega 2, 4, 6 y 8.",
      "Utiliza un ciclo for para recorrer la lista.",
      "Muestra cada número."
    ],
    hints: [
      "La variable del ciclo recibe un número en cada repetición.",
      "Puedes escribir: for numero in numeros:",
      "Utiliza print(numero) dentro del ciclo."
    ],
    allowedCategories: ["datos", "listas", "repeticiones"],
    initialBlocks: null,
    expectedBehavior: "Deben mostrarse cuatro líneas: 2, 4, 6 y 8."
  },

  {
    id: 3,
    topicId: 21,
    levelId: 2,
    number: 3,
    title: "Sumar los elementos",
    objective: "Utilizar un acumulador para sumar todos los números de una lista.",
    statement: "Crea una lista con los números 5, 10 y 15. Recorre la lista y calcula la suma total.",
    instructions: [
      "Crea una lista llamada numeros.",
      "Agrega 5, 10 y 15.",
      "Crea una variable total con valor inicial 0.",
      "Recorre la lista utilizando for.",
      "Suma cada número a total.",
      "Muestra la suma final."
    ],
    hints: [
      "Un acumulador guarda un resultado que va creciendo.",
      "Antes del ciclo escribe total = 0.",
      "Dentro del ciclo utiliza total = total + numero.",
      "Muestra total después del ciclo."
    ],
    allowedCategories: ["datos", "listas", "repeticiones", "matematicas"],
    initialBlocks: null,
    expectedBehavior: "La suma final debe ser: 30."
  },

  {
    id: 4,
    topicId: 21,
    levelId: 2,
    number: 4,
    title: "Contar los elementos",
    objective: "Contar los elementos de una lista mediante un ciclo.",
    statement: "Crea una lista con cuatro frutas. Utiliza un contador para saber cuántas frutas tiene.",
    instructions: [
      "Crea una lista llamada frutas.",
      "Agrega Manzana, Pera, Uva y Mango.",
      "Crea una variable contador con valor inicial 0.",
      "Recorre la lista utilizando for.",
      "Aumenta el contador en 1 por cada fruta.",
      "Muestra el resultado."
    ],
    hints: [
      "El contador comienza en 0.",
      "Dentro del ciclo utiliza contador = contador + 1.",
      "Cada repetición representa una fruta.",
      "Muestra el contador después del ciclo."
    ],
    allowedCategories: ["datos", "listas", "repeticiones", "matematicas"],
    initialBlocks: null,
    expectedBehavior: "La cantidad total debe ser: 4."
  },

  {
    id: 5,
    topicId: 21,
    levelId: 3,
    number: 5,
    title: "Mostrar números mayores",
    objective: "Combinar recorridos de listas y condiciones.",
    statement: "Crea una lista con los números 3, 12, 5, 20 y 8. Muestra solamente los números mayores que 10.",
    instructions: [
      "Crea una lista llamada numeros.",
      "Agrega 3, 12, 5, 20 y 8.",
      "Recorre la lista utilizando for.",
      "Dentro del ciclo utiliza una condición if.",
      "Muestra solamente los números mayores que 10."
    ],
    hints: [
      "El ciclo for visita todos los números.",
      "La condición puede ser: if numero > 10:",
      "Coloca print(numero) dentro de la condición."
    ],
    allowedCategories: ["datos", "listas", "repeticiones", "decisiones"],
    initialBlocks: null,
    expectedBehavior: "Deben mostrarse solamente: 12 y 20."
  },

  {
    id: 6,
    topicId: 21,
    levelId: 3,
    number: 6,
    title: "Contar números pares",
    objective: "Utilizar el operador módulo y un contador durante un recorrido.",
    statement: "Crea una lista con los números 1, 2, 3, 4, 5 y 6. Cuenta cuántos números son pares.",
    instructions: [
      "Crea una lista llamada numeros.",
      "Agrega los números del 1 al 6.",
      "Crea una variable pares con valor inicial 0.",
      "Recorre la lista utilizando for.",
      "Comprueba si cada número es divisible entre 2.",
      "Aumenta el contador cuando sea par.",
      "Muestra el resultado."
    ],
    hints: [
      "El operador % obtiene el residuo de una división.",
      "Un número es par cuando numero % 2 == 0.",
      "Cuando la condición se cumpla, aumenta pares en 1.",
      "Muestra pares después del ciclo."
    ],
    allowedCategories: ["datos", "listas", "repeticiones", "decisiones", "matematicas"],
    initialBlocks: null,
    expectedBehavior: "La cantidad de números pares debe ser: 3."
  },

  {
    id: 7,
    topicId: 21,
    levelId: 4,
    number: 7,
    title: "Crear una nueva lista",
    objective: "Construir una lista nueva utilizando los elementos de otra lista.",
    statement: "Crea una lista con los números 1, 2, 3, 4 y 5. Recorre la lista y crea otra que contenga el doble de cada número.",
    instructions: [
      "Crea una lista llamada numeros con 1, 2, 3, 4 y 5.",
      "Crea una lista vacía llamada dobles.",
      "Recorre numeros utilizando for.",
      "Multiplica cada número por 2.",
      "Agrega cada resultado a dobles utilizando append().",
      "Muestra la nueva lista."
    ],
    hints: [
      "La lista dobles debe comenzar vacía.",
      "Dentro del ciclo calcula numero * 2.",
      "Utiliza dobles.append(numero * 2).",
      "Muestra dobles después del recorrido."
    ],
    allowedCategories: ["datos", "listas", "repeticiones", "matematicas"],
    initialBlocks: null,
    expectedBehavior: "La nueva lista debe ser: [2, 4, 6, 8, 10]."
  },

  {
    id: 8,
    topicId: 21,
    levelId: 4,
    number: 8,
    title: "Buscar un número",
    objective: "Recorrer una lista para comprobar si contiene un valor determinado.",
    statement: "Crea una lista con los números 4, 8, 12, 16 y 20. Recorre la lista y comprueba si aparece el número 12.",
    instructions: [
      "Crea una lista llamada numeros.",
      "Agrega 4, 8, 12, 16 y 20.",
      "Crea una variable encontrado con valor inicial False.",
      "Recorre la lista utilizando for.",
      "Comprueba si el número actual es igual a 12.",
      "Si lo encuentras, cambia encontrado a True.",
      "Muestra un mensaje según el resultado."
    ],
    hints: [
      "False representa que todavía no se encontró el número.",
      "Dentro del ciclo compara: numero == 12.",
      "Si se cumple, asigna encontrado = True.",
      "Después del ciclo utiliza if y else para mostrar el mensaje."
    ],
    allowedCategories: ["datos", "listas", "repeticiones", "decisiones"],
    initialBlocks: null,
    expectedBehavior: "La pantalla debe mostrar: Número encontrado."
  },

  {
    id: 9,
    topicId: 21,
    levelId: 5,
    number: 9,
    title: "Analizar una lista de notas",
    objective: "Combinar suma, conteo y condiciones para analizar datos.",
    statement: "Crea una lista con las notas 15, 18, 12, 20 y 10. Calcula la suma, el promedio y cuántas notas son mayores o iguales a 15.",
    instructions: [
      "Crea una lista llamada notas.",
      "Agrega los valores 15, 18, 12, 20 y 10.",
      "Crea las variables suma y aprobadas con valor inicial 0.",
      "Recorre la lista utilizando for.",
      "Acumula cada nota en suma.",
      "Si una nota es mayor o igual a 15, aumenta aprobadas en 1.",
      "Calcula el promedio dividiendo suma entre len(notas).",
      "Muestra la suma, el promedio y la cantidad de notas que cumplen la condición."
    ],
    hints: [
      "La suma comienza en 0.",
      "Dentro del ciclo utiliza suma = suma + nota.",
      "Para contar las notas, utiliza if nota >= 15.",
      "El promedio se calcula con suma / len(notas).",
      "Las cinco notas suman 75."
    ],
    allowedCategories: ["datos", "listas", "repeticiones", "decisiones", "matematicas"],
    initialBlocks: null,
    expectedBehavior: "La suma debe ser 75, el promedio debe ser 15.0 y la cantidad de notas mayores o iguales a 15 debe ser 3."
  },

  {
    id: 10,
    topicId: 21,
    levelId: 5,
    number: 10,
    title: "Sistema de análisis de números",
    objective: "Integrar recorridos, condiciones, contadores y acumuladores.",
    statement: "Crea una lista con los números 2, 5, 8, 11, 14 y 17. Recorre todos los elementos, calcula la suma total, cuenta los números pares y construye una nueva lista con los números mayores que 10.",
    instructions: [
      "Crea una lista llamada numeros con 2, 5, 8, 11, 14 y 17.",
      "Crea una variable suma con valor inicial 0.",
      "Crea una variable pares con valor inicial 0.",
      "Crea una lista vacía llamada mayores.",
      "Recorre numeros utilizando for.",
      "Suma cada elemento a suma.",
      "Si un número es par, aumenta pares en 1.",
      "Si un número es mayor que 10, agrégalo a mayores utilizando append().",
      "Muestra la suma, la cantidad de pares y la nueva lista."
    ],
    hints: [
      "Utiliza un solo ciclo for para recorrer la lista.",
      "Suma cada número con suma = suma + numero.",
      "Un número es par si numero % 2 == 0.",
      "Utiliza if numero > 10 para identificar los números mayores.",
      "Agrega los números encontrados con mayores.append(numero).",
      "Muestra los tres resultados después del ciclo."
    ],
    allowedCategories: ["datos", "listas", "repeticiones", "decisiones", "matematicas"],
    initialBlocks: null,
    expectedBehavior: "La suma total debe ser 57. La cantidad de números pares debe ser 3. La lista mayores debe ser [11, 14, 17]."
  }

);
