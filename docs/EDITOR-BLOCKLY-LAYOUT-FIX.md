# Corrección del editor Blockly y distribución visual

## Alcance

Cambios realizados en la rama `security/phase-4i-runtime-watchdog`, sin modificar `main`, la rama funcional ni producción.

## Cambios

- Se fija explícitamente el toolbox de Blockly en orientación lateral (`toolboxPosition: "start"`, `horizontalLayout: false`). La captura mostraba la categoría «Inicio» como una franja horizontal, por lo que esta configuración corrige la orientación implícita que estaba usando el editor.
- Se añade `ResizeObserver` al contenedor Blockly. El SVG se recalcula cuando cambia el tamaño real del panel, no solamente cuando cambia el tamaño de la ventana.
- Se desconecta el observador al destruir el editor para evitar listeners/observadores residuales entre retos.
- Se consolidan las dimensiones finales de los paneles: altura compartida y limitada en escritorio, paneles apilados en tablet y móvil, y desplazamiento interno del código Python.
- Se evita imponer varias alturas mínimas acumulativas sobre el mismo espacio de trabajo.

## Límites de validación

La actualización estática quedó registrada en GitHub. No se ha ejecutado un navegador ni se ha inspeccionado un despliegue Preview de esta rama. Por ello, todavía no se declara resuelto el flyout de «Inicio» ni se certifica la distribución visual.

## Pruebas requeridas en Preview

1. Abrir un reto y comprobar que las categorías aparecen en una columna lateral.
2. Seleccionar «Inicio» y comprobar que aparece el bloque `imprimir texto` con «Hola, Python».
3. Arrastrar el bloque al workspace y comprobar que el panel Python muestra `print("Hola, Python")` (o su representación equivalente).
4. Redimensionar la ventana y comprobar que Blockly ocupa el panel completo y que el toolbox/flyout no queda recortado.
5. Comprobar que bloques y Python tienen altura equilibrada en escritorio.
6. Comprobar tablet/móvil: paneles apilados, sin solapamiento horizontal.
7. Ejecutar el programa y confirmar salida correcta en consola.

La prueba debe realizarse en un Preview de esta rama, no en producción. No usar datos reales ni credenciales/tokens compartidos.

## Validación funcional aportada por el usuario

El usuario confirmó como correctos los puntos 1–4: categorías del reto, aparición de bloques, arrastre al espacio de trabajo y generación del código Python.

El punto 5 (equilibrio de márgenes izquierdo/derecho) fue reportado con errores. Para corregir la cascada, se añadió al final de `css/editor.css` una regla de mayor especificidad para `.main-content.editor-page`: el `main` ocupa el 100% del ancho y el gutter se aplica como padding interno simétrico. Se conserva el gutter adaptable `--page-gutter`.

La simetría exacta debe confirmarse visualmente en el Preview actualizado; no se declara verificada por inspección estática.

## Validación final del usuario

El usuario confirmó visualmente que las tres comprobaciones de márgenes y alineación son perfectas:
1. Distancia del borde izquierdo al contenido.
2. Distancia del borde derecho al contenido.
3. Alineación de los paneles con la cabecera.

Combinado con las validaciones funcionales anteriores (categorías del reto, aparición de bloques, arrastre y generación de Python), quedan confirmados los cinco criterios de aceptación de esta corrección.

Estado: **validado por el usuario en Preview**. Esta validación cubre el editor y la distribución descritos; no equivale a una auditoría integral de todos los tamaños de pantalla ni a una prueba de seguridad completa.
