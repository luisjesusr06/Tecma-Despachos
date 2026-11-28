# Verificación de Tecma Despachos 4.1.0

Pruebas ejecutadas sobre los archivos entregados con Node.js, JSDOM, Dexie, IndexedDB de prueba, openpyxl y PyMuPDF. No se conectaron ni modificaron los datos del teléfono o de la laptop.

## Escanear y Productos

- Escanear abre con el visor de cámara visible como primer elemento del área de escaneo, seguido por el lector Bluetooth y la entrada manual. No contiene foco, Elegir varias, tarjeta de obra, Ver productos, buscador, filtro ni lista de productos.
- Encabezado con obra, OFI/OR enfocada y fecha en una línea. Los nombres largos se abrevian visualmente; el texto completo queda en el título del elemento.
- Manejadores reales de entrada manual y Enter del lector Bluetooth, y callback de cámara con un adaptador de hardware simulado: carga verde, recarga celeste, producto fuera del foco, contador y últimas tres lecturas. Cerrar la cámara mantiene contador, marco, últimas lecturas y foco del lector.
- Producto desconocido: se agrega cargado, el formulario sigue siendo opcional y cerrar devuelve el foco al lector.
- Comparación de la pantalla Detalle de productos contra 4.0.0 con exactamente los mismos registros: HTML idéntico. Se ejercitaron foco, búsqueda, filtro y franjas de estado.
- styles.css permanece idéntico a 4.0.0. No se añadieron reglas CSS ni librerías de diseño. La única regla local del encabezado de Escanear evita que el contexto ocupe varias líneas.

## Excel

- Exportación por fecha, una obra y dos obras seleccionadas en una sola hoja. Fechas inclusivas, rango opcional, solo límite inicial/final, historial completo y rango vacío.
- Solo productos con scannedAt en un despacho: excluye catálogo pendiente, marcas de despacho manual, accesorios y MIT. Una lectura escrita en la entrada del escáner sí cuenta; una marca manual del catálogo no. Se conservan los escaneos del mismo número en viajes distintos.
- Orden por obra, OFI natural (2, 10, 101-0, 101-1, Sin OFI) y fecha en la exportación por obras. Se conserva el orden por fecha de la exportación por fechas.
- Cinco archivos de prueba leídos también con openpyxl, independientemente de SheetJS: una sola hoja, ocho columnas exactas, celdas de Numero como texto con formato @, Cantidad numérica, encabezados en negrita, panel congelado A2 y anchos de columna.
- Número de 21 dígitos con ceros iniciales conservado sin notación científica. Acentos y ñ correctos. Texto que empieza por = permanece como texto, no fórmula.
- Descripción BARANDA GYPSE LARGO 17660MM (3 perfiles: THBE2101 largo 4987, DE 4 MODULOS. y 3 rieles con CR/LF internos: completa en una celda, con espacios en lugar de los saltos. Comas, punto y coma y comillas literales no cambian de columna. Limpieza verificada en todas las columnas de texto.
- ZIP interno válido, sin entradas repetidas y sin errores de CRC. Las exportaciones no escriben ni normalizan la base de datos.
- SheetJS se solicita una sola vez y desde lib/xlsx.full.min.js local al exportar; no se carga en el inicio, en escaneo ni al generar PDF. Selección de dos obras y apertura del diálogo de compartir probadas con Web Share simulado, nombre .xlsx y MIME oficial de Excel.

## Datos y PDF

- Apertura de una base poblada con 4.0.0 y comparación completa: obras, catálogo, cargas, productos, accesorios, eventos, puntos de restauración y Control intactos. No hay cambio de esquema en 4.1.0.
- Se volvieron a ejecutar las regresiones de 3.1: importación/reconciliación, actualización, fusión, deshacer, eliminar/restaurar, respaldo, repetición del Registro_Tecma y errores transaccionales. También las de cambios concurrentes y vencimiento de puntos de restauración.
- core.js, control.js, control-ui.js, reports.js y sus librerías existentes permanecen idénticos a 4.0.0. CSV y normalización del código no cambiaron.
- Ambos PDF se generaron y sus páginas se compararon píxel a píxel con las salidas anteriores de la misma prueba: sin diferencias. No se modificaron formato, fuentes, agrupación ni generadores.

## Offline y límites

- Service worker ejecutado con Cache API y red simuladas: los 38 recursos se precargan y se entregan sin red, incluidos excel.js, SheetJS y su licencia. Navegación recupera index.html; la activación elimina solo la caché anterior del mismo ámbito, conservando cachés ajenas y todas las bases de datos.
- Código de procesamiento, cola, avisos/destellos, sonidos/vibraciones y linterna comparado con 4.0.0: sin cambios. El inicio/cierre de cámara solo adapta la visibilidad de sus controles y conserva el visor. Sintaxis JavaScript comprobada.
- Estas pruebas de interfaz son de DOM/eventos. No se ejecutó Excel de escritorio ni se probó una cámara física, lector Bluetooth real, vibración/sonido del teléfono o selector real de WhatsApp. El selector depende del dispositivo y sus aplicaciones instaladas.

Después de actualizar, comprueba Versión 4.1.0 y Lista para usar sin conexión. Prueba una lectura y un Excel en el teléfono habitual, y abrir la app en modo avión. No borres los datos ni reinstales para actualizar.
