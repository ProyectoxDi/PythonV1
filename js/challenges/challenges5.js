window.ACADEMIA = window.ACADEMIA || {};
window.ACADEMIA.CHALLENGES = window.ACADEMIA.CHALLENGES || [];

window.ACADEMIA.CHALLENGES.push(

  // =========================================================================
  // TEMA 13: CONTADORES, ACUMULADORES Y SUMATORIAS
  // RETOS 1 AL 10
  // =========================================================================

  {
    id: 1,
    topicId: 13,
    levelId: 1,
    number: 1,
    title: "Contar de uno en uno",
    objective: "Comprender cómo una variable puede aumentar su valor para contar.",
    statement: "Crea un programa que utilice una variable contador para contar desde 1 hasta 5. Al final, muestra el resultado del contador.",
    instructions: [
      "Crea una variable llamada contador con el valor 0.",
      "Aumenta su valor en 1.",
      "Repite la instrucción hasta que contador llegue a 5.",
      "Muestra el valor de contador."
    ],
    hints: [
      "Un contador guarda una cantidad.",
      "Para aumentar su valor, puedes sumar 1.",
      "La instrucción contador = contador + 1 permite aumentar el contador."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas"],
    initialBlocks: null,
    expectedBehavior: "El contador debe terminar con el valor 5."
  },

  {
    id: 2,
    topicId: 13,
    levelId: 1,
    number: 2,
    title: "Contar objetos",
    objective: "Aplicar un contador para registrar una cantidad.",
    statement: "Imagina que tienes 4 lápices y encuentras 3 más. Crea un programa que utilice una variable contador para registrar los 7 lápices.",
    instructions: [
      "Crea una variable llamada contador con el valor 4.",
      "Aumenta el contador en 1.",
      "Vuelve a aumentar el contador en 1.",
      "Aumenta el contador una tercera vez.",
      "Muestra el resultado."
    ],
    hints: [
      "Comienza con los 4 lápices que ya tienes.",
      "Cada nuevo lápiz aumenta el contador en 1.",
      "Al terminar, debes tener 7."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas"],
    initialBlocks: null,
    expectedBehavior: "El programa debe mostrar 7."
  },

  {
    id: 3,
    topicId: 13,
    levelId: 2,
    number: 3,
    title: "Sumar tres cantidades",
    objective: "Comprender cómo un acumulador guarda el resultado de varias sumas.",
    statement: "Crea una variable acumulador que comience en 0. Suma los valores 5, 3 y 2. Al finalizar, muestra el total.",
    instructions: [
      "Crea una variable llamada acumulador con el valor 0.",
      "Suma 5 al acumulador.",
      "Suma 3 al acumulador.",
      "Suma 2 al acumulador.",
      "Muestra el resultado final."
    ],
    hints: [
      "Un acumulador guarda una suma que va creciendo.",
      "Utiliza acumulador = acumulador + cantidad.",
      "El resultado final debe ser 10."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas"],
    initialBlocks: null,
    expectedBehavior: "El acumulador debe terminar con el valor 10."
  },

  {
    id: 4,
    topicId: 13,
    levelId: 2,
    number: 4,
    title: "Sumar monedas",
    objective: "Utilizar un acumulador para reunir diferentes cantidades.",
    statement: "Tienes monedas de 2, 5 y 3 soles. Crea un programa que utilice un acumulador para calcular cuánto dinero tienes en total.",
    instructions: [
      "Crea una variable llamada total con el valor 0.",
      "Suma 2 al total.",
      "Suma 5 al total.",
      "Suma 3 al total.",
      "Muestra el dinero acumulado."
    ],
    hints: [
      "Comienza con un total de 0.",
      "Agrega cada moneda al acumulador.",
      "Al finalizar, suma todas las cantidades."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas"],
    initialBlocks: null,
    expectedBehavior: "El programa debe mostrar 10 soles."
  },

  {
    id: 5,
    topicId: 13,
    levelId: 3,
    number: 5,
    title: "Contar cinco pasos",
    objective: "Aplicar un contador para representar una secuencia de cantidades.",
    statement: "Crea un programa que cuente cinco pasos utilizando una variable llamada pasos. Cada vez que avances, el contador debe aumentar en uno.",
    instructions: [
      "Crea la variable pasos con el valor 0.",
      "Aumenta pasos en 1.",
      "Repite el aumento hasta completar cinco pasos.",
      "Muestra la cantidad final."
    ],
    hints: [
      "El contador comienza en cero.",
      "Cada paso representa un aumento de una unidad.",
      "El resultado final debe ser 5."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas"],
    initialBlocks: null,
    expectedBehavior: "La variable pasos debe terminar con el valor 5."
  },

  {
    id: 6,
    topicId: 13,
    levelId: 3,
    number: 6,
    title: "Sumar números pequeños",
    objective: "Aplicar un acumulador para calcular la suma de varios números.",
    statement: "Crea un programa que sume los números 1, 2, 3, 4 y 5 utilizando una variable acumulador.",
    instructions: [
      "Crea una variable acumulador con el valor 0.",
      "Suma el número 1.",
      "Suma el número 2.",
      "Suma el número 3.",
      "Suma el número 4.",
      "Suma el número 5.",
      "Muestra el resultado final."
    ],
    hints: [
      "El acumulador comienza en cero.",
      "Cada número debe agregarse al resultado anterior.",
      "La suma final es 15."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas"],
    initialBlocks: null,
    expectedBehavior: "El acumulador debe terminar con el valor 15."
  },

  {
    id: 7,
    topicId: 13,
    levelId: 4,
    number: 7,
    title: "Contar y sumar",
    objective: "Combinar un contador y un acumulador para resolver un problema.",
    statement: "Crea un programa que registre cinco productos. Cada producto cuesta 2 soles. Utiliza un contador para registrar los productos y un acumulador para calcular el costo total.",
    instructions: [
      "Crea una variable contador con el valor 0.",
      "Crea una variable total con el valor 0.",
      "Aumenta contador en 1 por cada producto.",
      "Suma 2 al total por cada producto.",
      "Realiza estas operaciones cinco veces.",
      "Muestra la cantidad de productos y el costo total."
    ],
    hints: [
      "El contador registra cuántos productos tienes.",
      "El acumulador registra cuánto cuestan.",
      "Al terminar, el contador debe ser 5 y el total debe ser 10."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas"],
    initialBlocks: null,
    expectedBehavior: "Debe mostrar 5 productos y un costo total de 10 soles."
  },

  {
    id: 8,
    topicId: 13,
    levelId: 4,
    number: 8,
    title: "Ahorro semanal",
    objective: "Resolver un problema cotidiano utilizando acumuladores.",
    statement: "Una estudiante ahorra 5 soles cada día durante 7 días. Crea un programa que calcule cuánto dinero habrá ahorrado al finalizar la semana.",
    instructions: [
      "Crea una variable ahorro_total con el valor 0.",
      "Agrega 5 soles al acumulador por cada día.",
      "Realiza la operación para los 7 días.",
      "Muestra el ahorro total."
    ],
    hints: [
      "Cada día se agregan 5 soles.",
      "El acumulador conserva el dinero de los días anteriores.",
      "Puedes calcular el resultado sumando 5 siete veces."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas"],
    initialBlocks: null,
    expectedBehavior: "El ahorro total debe ser 35 soles."
  },

  {
    id: 9,
    topicId: 13,
    levelId: 5,
    number: 9,
    title: "Sumatoria de diez números",
    objective: "Integrar un contador y un acumulador para calcular una sumatoria.",
    statement: "Crea un programa que calcule la suma de todos los números desde 1 hasta 10. Utiliza una variable para contar y otra para acumular la suma.",
    instructions: [
      "Crea una variable contador con el valor 1.",
      "Crea una variable suma con el valor 0.",
      "Agrega el valor de contador a suma.",
      "Aumenta contador en 1.",
      "Continúa hasta sumar el número 10.",
      "Muestra la suma final."
    ],
    hints: [
      "El contador representa el número que vas a sumar.",
      "El acumulador guarda el resultado de las sumas anteriores.",
      "Debes sumar todos los valores desde 1 hasta 10."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Repeticiones"],
    initialBlocks: null,
    expectedBehavior: "El programa debe calcular 1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 + 10 y mostrar 55."
  },

  {
    id: 10,
    topicId: 13,
    levelId: 5,
    number: 10,
    title: "Registro de ventas",
    objective: "Resolver un problema integrador utilizando contadores y acumuladores.",
    statement: "Una tienda registra cinco ventas con los siguientes importes: 10, 15, 20, 5 y 10 soles. Crea un programa que utilice un contador para registrar las ventas y un acumulador para calcular el dinero recaudado.",
    instructions: [
      "Crea una variable contador con el valor 0.",
      "Crea una variable total con el valor 0.",
      "Aumenta el contador en 1 y agrega 10 al total.",
      "Aumenta el contador en 1 y agrega 15 al total.",
      "Aumenta el contador en 1 y agrega 20 al total.",
      "Aumenta el contador en 1 y agrega 5 al total.",
      "Aumenta el contador en 1 y agrega 10 al total.",
      "Muestra la cantidad de ventas y el dinero recaudado."
    ],
    hints: [
      "El contador debe aumentar una vez por cada venta.",
      "El acumulador debe sumar el importe de cada venta.",
      "Al finalizar, debes registrar cinco ventas.",
      "Comprueba que la suma de los cinco importes sea correcta."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas"],
    initialBlocks: null,
    expectedBehavior: "Debe mostrar 5 ventas y un total recaudado de 60 soles."
  },

  // =========================================================================
  // TEMA 14: CICLO FOR
  // RETOS 1 AL 10
  // =========================================================================

  {
    id: 1,
    topicId: 14,
    levelId: 1,
    number: 1,
    title: "Repetir un saludo",
    objective: "Comprender cómo utilizar un ciclo for para repetir una instrucción.",
    statement: "Crea un programa que muestre el mensaje 'Hola, Python' cinco veces utilizando un ciclo for.",
    instructions: [
      "Utiliza un ciclo for.",
      "Haz que el ciclo se repita cinco veces.",
      "Dentro del ciclo, muestra 'Hola, Python'.",
      "Ejecuta el programa."
    ],
    hints: [
      "for permite repetir instrucciones.",
      "Puedes utilizar range(5) para repetir cinco veces.",
      "La instrucción print debe estar dentro del ciclo."
    ],
    allowedCategories: ["Inicio", "Datos", "Repeticiones"],
    initialBlocks: null,
    expectedBehavior: "Debe mostrar 'Hola, Python' cinco veces."
  },

  {
    id: 2,
    topicId: 14,
    levelId: 1,
    number: 2,
    title: "Contar hasta cinco",
    objective: "Reconocer cómo for permite recorrer una secuencia de números.",
    statement: "Crea un programa que muestre los números del 1 al 5 utilizando un ciclo for.",
    instructions: [
      "Crea un ciclo for utilizando range.",
      "Haz que el ciclo recorra los números desde 1 hasta 5.",
      "Muestra cada número dentro del ciclo."
    ],
    hints: [
      "range permite generar una secuencia de números.",
      "Recuerda que el límite final de range no se incluye.",
      "Para mostrar del 1 al 5, utiliza range(1, 6)."
    ],
    allowedCategories: ["Inicio", "Datos", "Repeticiones"],
    initialBlocks: null,
    expectedBehavior: "Debe mostrar los números 1, 2, 3, 4 y 5, en ese orden."
  },

  {
    id: 3,
    topicId: 14,
    levelId: 2,
    number: 3,
    title: "Contar hasta diez",
    objective: "Construir un ciclo for para recorrer una secuencia más amplia.",
    statement: "Crea un programa que muestre los números del 1 al 10 utilizando un ciclo for.",
    instructions: [
      "Utiliza un ciclo for.",
      "Configura range para generar los números del 1 al 10.",
      "Muestra cada número dentro del ciclo.",
      "Comprueba que el último número mostrado sea 10."
    ],
    hints: [
      "El primer número debe ser 1.",
      "Recuerda que el límite final de range no se incluye.",
      "Puedes utilizar range(1, 11)."
    ],
    allowedCategories: ["Inicio", "Datos", "Repeticiones"],
    initialBlocks: null,
    expectedBehavior: "Debe mostrar los números del 1 al 10, en orden."
  },

  {
    id: 4,
    topicId: 14,
    levelId: 2,
    number: 4,
    title: "Tabla del dos",
    objective: "Aplicar el ciclo for para generar resultados mediante operaciones matemáticas.",
    statement: "Crea un programa que muestre la tabla de multiplicar del número 2, desde 2 × 1 hasta 2 × 5.",
    instructions: [
      "Utiliza un ciclo for para recorrer los números del 1 al 5.",
      "Dentro del ciclo, multiplica cada número por 2.",
      "Muestra el resultado de cada multiplicación.",
      "Comprueba que aparezcan los cinco resultados."
    ],
    hints: [
      "El ciclo debe recorrer cinco números.",
      "Crea una variable que represente el número de la tabla.",
      "Multiplica el número del ciclo por 2."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Repeticiones"],
    initialBlocks: null,
    expectedBehavior: "Debe mostrar los resultados 2, 4, 6, 8 y 10."
  },

  {
    id: 5,
    topicId: 14,
    levelId: 3,
    number: 5,
    title: "Números pares",
    objective: "Aplicar un ciclo for y el operador módulo para identificar números pares.",
    statement: "Crea un programa que recorra los números del 1 al 10 y muestre solamente los números pares.",
    instructions: [
      "Utiliza un ciclo for para recorrer los números del 1 al 10.",
      "Dentro del ciclo, comprueba si el número es divisible entre 2.",
      "Utiliza el operador módulo %.",
      "Si el residuo es 0, muestra el número."
    ],
    hints: [
      "Un número par se puede dividir entre 2 sin dejar residuo.",
      "El operador % obtiene el residuo de una división.",
      "La condición para identificar un número par es numero % 2 == 0."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Decisiones", "Repeticiones"],
    initialBlocks: null,
    expectedBehavior: "Debe mostrar 2, 4, 6, 8 y 10."
  },

  {
    id: 6,
    topicId: 14,
    levelId: 3,
    number: 6,
    title: "Sumar con for",
    objective: "Combinar un ciclo for con un acumulador.",
    statement: "Crea un programa que sume los números del 1 al 5 utilizando un ciclo for y una variable acumulador.",
    instructions: [
      "Crea una variable suma con el valor 0.",
      "Utiliza un ciclo for para recorrer los números del 1 al 5.",
      "Agrega cada número al acumulador.",
      "Muestra el resultado al terminar el ciclo."
    ],
    hints: [
      "El acumulador debe comenzar en cero.",
      "Cada vuelta del ciclo agrega un número.",
      "Utiliza suma = suma + numero."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Repeticiones"],
    initialBlocks: null,
    expectedBehavior: "El programa debe sumar 1 + 2 + 3 + 4 + 5 y mostrar 15."
  },

  {
    id: 7,
    topicId: 14,
    levelId: 4,
    number: 7,
    title: "Tabla de multiplicar",
    objective: "Resolver un problema matemático mediante un ciclo for.",
    statement: "Crea un programa que muestre la tabla de multiplicar del número 7, desde 7 × 1 hasta 7 × 10.",
    instructions: [
      "Crea una variable llamada numero con el valor 7.",
      "Utiliza un ciclo for para recorrer los números del 1 al 10.",
      "Multiplica numero por cada valor del ciclo.",
      "Muestra cada operación y su resultado."
    ],
    hints: [
      "El número fijo de la tabla es 7.",
      "El ciclo debe recorrer diez valores.",
      "Puedes utilizar una variable para guardar el resultado de cada multiplicación."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Repeticiones"],
    initialBlocks: null,
    expectedBehavior: "Debe mostrar la tabla del 7 desde 7 × 1 = 7 hasta 7 × 10 = 70."
  },

  {
    id: 8,
    topicId: 14,
    levelId: 4,
    number: 8,
    title: "Sumar números pares",
    objective: "Integrar ciclos, condiciones y acumuladores.",
    statement: "Crea un programa que recorra los números del 1 al 10 y sume solamente los números pares.",
    instructions: [
      "Crea una variable suma con el valor 0.",
      "Utiliza un ciclo for para recorrer los números del 1 al 10.",
      "Comprueba si cada número es par.",
      "Si es par, agrégalo a suma.",
      "Muestra el resultado al terminar el ciclo."
    ],
    hints: [
      "Utiliza el operador % para comprobar si un número es par.",
      "La condición es numero % 2 == 0.",
      "El acumulador solo debe recibir los números que cumplen la condición."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Decisiones", "Repeticiones"],
    initialBlocks: null,
    expectedBehavior: "Debe sumar 2 + 4 + 6 + 8 + 10 y mostrar 30."
  },

  {
    id: 9,
    topicId: 14,
    levelId: 5,
    number: 9,
    title: "Contar números divisibles",
    objective: "Resolver un problema combinando for, condiciones y contadores.",
    statement: "Crea un programa que recorra los números del 1 al 20 y cuente cuántos son divisibles entre 3.",
    instructions: [
      "Crea una variable contador con el valor 0.",
      "Utiliza un ciclo for para recorrer los números del 1 al 20.",
      "Comprueba si cada número es divisible entre 3.",
      "Si lo es, aumenta contador en 1.",
      "Muestra la cantidad encontrada."
    ],
    hints: [
      "Un número es divisible entre 3 si el residuo de su división entre 3 es cero.",
      "Utiliza numero % 3 == 0.",
      "Aumenta el contador solamente cuando se cumpla la condición."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Decisiones", "Repeticiones"],
    initialBlocks: null,
    expectedBehavior: "Debe contar 3, 6, 9, 12, 15 y 18. El resultado final debe ser 6."
  },

  {
    id: 10,
    topicId: 14,
    levelId: 5,
    number: 10,
    title: "Estadísticas de una secuencia",
    objective: "Integrar contadores, acumuladores, ciclos y condiciones.",
    statement: "Crea un programa que recorra los números del 1 al 10. Debe calcular la suma de todos los números y contar cuántos son mayores que 5.",
    instructions: [
      "Crea una variable suma con el valor 0.",
      "Crea una variable contador con el valor 0.",
      "Utiliza un ciclo for para recorrer los números del 1 al 10.",
      "Agrega cada número a suma.",
      "Comprueba si el número es mayor que 5.",
      "Si es mayor que 5, aumenta contador en 1.",
      "Al finalizar, muestra la suma y la cantidad de números mayores que 5."
    ],
    hints: [
      "El acumulador suma todos los números.",
      "El contador solo aumenta cuando el número es mayor que 5.",
      "Los números mayores que 5 son 6, 7, 8, 9 y 10."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Decisiones", "Repeticiones"],
    initialBlocks: null,
    expectedBehavior: "La suma debe ser 55 y la cantidad de números mayores que 5 debe ser 5."
  },

  // =========================================================================
  // TEMA 15: CICLO WHILE
  // RETOS 1 AL 10
  // =========================================================================

  {
    id: 1,
    topicId: 15,
    levelId: 1,
    number: 1,
    title: "Repetir cinco veces",
    objective: "Comprender cómo while repite instrucciones mientras una condición sea verdadera.",
    statement: "Crea un programa que muestre 'Estoy aprendiendo Python' cinco veces utilizando un ciclo while.",
    instructions: [
      "Crea una variable contador con el valor 0.",
      "Utiliza while para repetir mientras contador sea menor que 5.",
      "Dentro del ciclo, muestra 'Estoy aprendiendo Python'.",
      "Aumenta contador en 1 en cada repetición."
    ],
    hints: [
      "while repite instrucciones mientras una condición sea verdadera.",
      "La condición puede ser contador < 5.",
      "No olvides aumentar contador para que el ciclo pueda terminar."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Decisiones", "Repeticiones"],
    initialBlocks: null,
    expectedBehavior: "Debe mostrar el mensaje cinco veces y terminar cuando contador llegue a 5."
  },

  {
    id: 2,
    topicId: 15,
    levelId: 1,
    number: 2,
    title: "Contar hasta cinco",
    objective: "Reconocer cómo una variable de control permite detener un ciclo while.",
    statement: "Crea un programa que muestre los números del 1 al 5 utilizando un ciclo while.",
    instructions: [
      "Crea una variable numero con el valor 1.",
      "Utiliza while para repetir mientras numero sea menor o igual que 5.",
      "Muestra el valor de numero.",
      "Aumenta numero en 1 en cada repetición."
    ],
    hints: [
      "El número inicial debe ser 1.",
      "La condición debe permitir llegar hasta 5.",
      "Aumenta el número para avanzar en la secuencia."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Decisiones", "Repeticiones"],
    initialBlocks: null,
    expectedBehavior: "Debe mostrar 1, 2, 3, 4 y 5, y finalizar el ciclo."
  },

  {
    id: 3,
    topicId: 15,
    levelId: 2,
    number: 3,
    title: "Contar de dos en dos",
    objective: "Aplicar while para generar una secuencia numérica.",
    statement: "Crea un programa que muestre los números 2, 4, 6, 8 y 10 utilizando un ciclo while.",
    instructions: [
      "Crea una variable numero con el valor 2.",
      "Utiliza while para repetir mientras numero sea menor o igual que 10.",
      "Muestra el valor de numero.",
      "Aumenta numero en 2 en cada repetición."
    ],
    hints: [
      "Comienza con el número 2.",
      "La secuencia avanza de dos en dos.",
      "El ciclo debe terminar cuando el número sea mayor que 10."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Decisiones", "Repeticiones"],
    initialBlocks: null,
    expectedBehavior: "Debe mostrar 2, 4, 6, 8 y 10."
  },

  {
    id: 4,
    topicId: 15,
    levelId: 2,
    number: 4,
    title: "Cuenta regresiva",
    objective: "Construir un ciclo while que disminuya una variable hasta cumplir una condición.",
    statement: "Crea un programa que realice una cuenta regresiva desde 5 hasta 1 y luego muestre '¡Despegue!'.",
    instructions: [
      "Crea una variable contador con el valor 5.",
      "Utiliza while para repetir mientras contador sea mayor que 0.",
      "Muestra el valor de contador.",
      "Disminuye contador en 1 en cada repetición.",
      "Cuando termine el ciclo, muestra '¡Despegue!'."
    ],
    hints: [
      "El contador comienza en 5.",
      "En cada repetición debes restar 1.",
      "El ciclo termina cuando contador llega a 0."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Decisiones", "Repeticiones"],
    initialBlocks: null,
    expectedBehavior: "Debe mostrar 5, 4, 3, 2, 1 y finalmente '¡Despegue!'."
  },

  {
    id: 5,
    topicId: 15,
    levelId: 3,
    number: 5,
    title: "Sumar hasta diez",
    objective: "Combinar while con un acumulador para calcular una sumatoria.",
    statement: "Crea un programa que sume los números del 1 al 10 utilizando un ciclo while y muestre el resultado final.",
    instructions: [
      "Crea una variable numero con el valor 1.",
      "Crea una variable suma con el valor 0.",
      "Utiliza while para repetir mientras numero sea menor o igual que 10.",
      "Agrega numero a suma.",
      "Aumenta numero en 1.",
      "Muestra el resultado al terminar el ciclo."
    ],
    hints: [
      "El acumulador comienza en cero.",
      "Cada repetición agrega el número actual.",
      "El número debe aumentar para que el ciclo avance."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Decisiones", "Repeticiones"],
    initialBlocks: null,
    expectedBehavior: "Debe sumar los números del 1 al 10 y mostrar 55."
  },

  {
    id: 6,
    topicId: 15,
    levelId: 3,
    number: 6,
    title: "Contar números pares",
    objective: "Combinar un ciclo while con condiciones para identificar números pares.",
    statement: "Crea un programa que recorra los números del 1 al 10 y cuente cuántos son pares.",
    instructions: [
      "Crea una variable numero con el valor 1.",
      "Crea una variable contador con el valor 0.",
      "Utiliza while para recorrer los números hasta 10.",
      "Comprueba si numero es divisible entre 2.",
      "Si es par, aumenta contador en 1.",
      "Aumenta numero en 1 en cada repetición.",
      "Muestra el resultado final."
    ],
    hints: [
      "Un número par deja residuo cero al dividirse entre 2.",
      "Utiliza numero % 2 == 0.",
      "El contador aumenta solamente cuando encuentras un número par."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Decisiones", "Repeticiones"],
    initialBlocks: null,
    expectedBehavior: "Debe contar los números 2, 4, 6, 8 y 10. El resultado debe ser 5."
  },

  {
    id: 7,
    topicId: 15,
    levelId: 4,
    number: 7,
    title: "Ahorro hasta alcanzar una meta",
    objective: "Resolver un problema utilizando un ciclo while y un acumulador.",
    statement: "Una estudiante tiene 10 soles ahorrados y agrega 5 soles cada semana. Crea un programa que calcule cuántas semanas necesita para alcanzar o superar los 30 soles.",
    instructions: [
      "Crea una variable ahorro con el valor 10.",
      "Crea una variable semanas con el valor 0.",
      "Utiliza while para repetir mientras ahorro sea menor que 30.",
      "Agrega 5 soles al ahorro en cada repetición.",
      "Aumenta semanas en 1.",
      "Muestra el ahorro final y la cantidad de semanas."
    ],
    hints: [
      "El ahorro inicial es 10 soles.",
      "Cada semana se agregan 5 soles.",
      "El ciclo termina cuando el ahorro llega a 30 o más."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Decisiones", "Repeticiones"],
    initialBlocks: null,
    expectedBehavior: "Debe alcanzar 30 soles después de 4 semanas."
  },

  {
    id: 8,
    topicId: 15,
    levelId: 4,
    number: 8,
    title: "Buscar un número divisible",
    objective: "Utilizar while y condiciones para encontrar un número que cumpla un requisito.",
    statement: "Crea un programa que comience en el número 1 y encuentre el primer número divisible entre 7. Debe mostrar el número encontrado.",
    instructions: [
      "Crea una variable numero con el valor 1.",
      "Utiliza while mientras numero no sea divisible entre 7.",
      "Aumenta numero en 1 en cada repetición.",
      "Cuando el ciclo termine, muestra el número encontrado."
    ],
    hints: [
      "Un número es divisible entre 7 cuando numero % 7 es igual a 0.",
      "Puedes utilizar while numero % 7 != 0.",
      "Aumenta el número para probar el siguiente valor."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Decisiones", "Repeticiones"],
    initialBlocks: null,
    expectedBehavior: "El programa debe encontrar y mostrar el número 7."
  },

  {
    id: 9,
    topicId: 15,
    levelId: 5,
    number: 9,
    title: "Sumar hasta superar una meta",
    objective: "Integrar while, acumuladores y condiciones para resolver un problema.",
    statement: "Crea un programa que sume los números comenzando desde 1 hasta que la suma sea mayor que 50. Al finalizar, muestra la cantidad de números utilizados y el total acumulado.",
    instructions: [
      "Crea una variable numero con el valor 1.",
      "Crea una variable suma con el valor 0.",
      "Crea una variable contador con el valor 0.",
      "Utiliza while mientras suma sea menor o igual que 50.",
      "Agrega numero al acumulador suma.",
      "Aumenta contador en 1.",
      "Aumenta numero en 1.",
      "Al terminar, muestra suma y contador."
    ],
    hints: [
      "La condición debe revisar el valor acumulado.",
      "Cada repetición agrega el número actual.",
      "El ciclo termina cuando suma supera 50.",
      "No olvides aumentar el número y el contador."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Decisiones", "Repeticiones"],
    initialBlocks: null,
    expectedBehavior: "Debe sumar desde 1 hasta 10, obtener 55 y contar 10 números."
  },

  {
    id: 10,
    topicId: 15,
    levelId: 5,
    number: 10,
    title: "Sistema de ahorro y progreso",
    objective: "Resolver un problema integrador utilizando while, contadores, acumuladores y decisiones.",
    statement: "Una persona comienza con 20 soles y ahorra 8 soles cada semana. Desea alcanzar una meta de 60 soles. Crea un programa que calcule cuántas semanas necesita y muestre el progreso de cada semana.",
    instructions: [
      "Crea una variable ahorro con el valor 20.",
      "Crea una variable meta con el valor 60.",
      "Crea una variable semanas con el valor 0.",
      "Utiliza while para repetir mientras ahorro sea menor que meta.",
      "Agrega 8 soles al ahorro en cada repetición.",
      "Aumenta semanas en 1.",
      "Muestra el ahorro alcanzado en cada semana.",
      "Cuando alcance la meta, muestra el total ahorrado y las semanas necesarias."
    ],
    hints: [
      "El ahorro comienza con 20 soles.",
      "Cada repetición representa una semana.",
      "La condición del ciclo compara ahorro con meta.",
      "El contador semanas debe aumentar una vez por cada semana.",
      "El ciclo termina cuando el ahorro alcanza o supera 60."
    ],
    allowedCategories: ["Inicio", "Datos", "Variables", "Matemáticas", "Decisiones", "Repeticiones"],
    initialBlocks: null,
    expectedBehavior: "Debe comenzar con 20 soles, ahorrar 8 por semana y alcanzar o superar los 60 soles después de 5 semanas. El total final será 60 soles."
  }

);