# Tecma Despachos 4.1.0

Actualización de los archivos de la versión 3.1.0. Conserva la aplicación existente, sus datos, estilos, lector y composición de los PDF. No requiere cuenta, servidor ni conexión durante el trabajo.

## Instalar esta actualización

1. Guarda un respaldo completo en el teléfono y otro en la laptop.
2. Extrae Tecma_Despachos_4.1.0.zip. Sube TODO el contenido de tecma-despachos a la misma carpeta del mismo repositorio que publicaba index.html. Incluye admin-ui.js y las carpetas lib e icons. No subas la carpeta exterior ni cambies la dirección.
3. Espera la publicación de GitHub Pages. Con internet, abre Tecma y pulsa Buscar actualización. Cierra todas sus pestañas y ventanas, incluida la aplicación instalada; vuelve a abrirla.
4. Comprueba Versión 4.1.0 al final del inicio y Lista para usar sin conexión arriba. Repite en ambos dispositivos, usando el perfil de navegador habitual.

No borres el almacenamiento ni desinstales para actualizar. No restaures un respaldo como paso de actualización: la restauración agrega copias. No publiques una versión anterior sobre estas bases. ACTUALIZAR.html contiene la guía completa.

## Obras, OP y Zebra

Una obra contiene varias OP. Cada etiqueta conserva su propia OP, tipo, descripción, orden y cantidad. El encabezado muestra las OP asociadas; la guía usa la OP del producto en cada fila.

Importar desde el inicio permite crear una obra nueva o agregar el archivo a una existente. Una coincidencia de nombre se sugiere sin fusionar automáticamente. Actualizar desde Zebra acepta nombres u OP distintos y permite elegir entre agregar a esa obra o crear otra. Las órdenes OR se tratan como cualquier OFI.

Antes de Aplicar se muestran las filas del archivo, etiquetas nuevas, existentes, cambios de texto/OP/cantidad y etiquetas ausentes. Los cambios pueden desplegarse por número. Cancelar no escribe ningún dato ni crea un punto de restauración. Las filas inválidas y las repeticiones se informan; para una etiqueta repetida dentro del archivo prevalece la última fila.

La reconciliación usa exclusivamente el número normalizado de la etiqueta dentro de la obra. Actualiza OP, tipo, descripción, OFI y cantidad; conserva estado, escaneo, devolución, notas e historial. También corrige esos campos en los registros de sus despachos, conservando los movimientos anteriores. Los nuevos quedan pendientes y los ausentes se conservan con la señal Ya no está en el Zebra. Un archivo parcial puede producir esa señal: no es una eliminación.

CSV: UTF-8/UTF-16 con BOM, UTF-8 estricto sin BOM y Windows-1252 cuando corresponde; separadores coma y punto y coma. Cantidad ausente o vacía equivale a 1. Una cantidad inválida se informa y se toma como 1.

## Recuperación durante 30 días

- Importar, actualizar, fusionar, eliminar una obra o eliminar un despacho guarda un punto completo en la misma transacción que los cambios.
- Dentro de la obra aparecen Deshacer última actualización, Deshacer fusión y Puntos de restauración cuando corresponden.
- Obras muestra Restaurar obra eliminada o Restaurar despacho eliminado solo si hay puntos disponibles. Si deshacer dejó una obra ausente, también permite recuperar ese estado desde Puntos de restauración.
- Antes de deshacer se indica si desaparecerán despachos nuevos o se revertirán cambios en despachos existentes. Se guarda un punto del estado actual para poder deshacer la restauración.
- Los puntos caducan 30 días después de su creación y viajan en el respaldo completo. Deshacer no amplía la vigencia del punto original; la copia inversa tiene su propia fecha.
- Fusionar y eliminar una obra generan y descargan además un respaldo completo ANTES de aplicar. La oferta para compartirlo permanece disponible. El navegador inicia la descarga; revisa Descargas o la ubicación elegida.

Fusionar mueve todos los viajes, material suelto e historial a la obra destino. Un número repetido queda una sola vez en el catálogo: se elige el despachado y, si ambos lo están, el que tiene el despacho más antiguo. Los movimientos del otro se mantienen en el historial sin cambiar el saldo del elegido por efecto de la fusión. Nuevos movimientos posteriores sí cambian el saldo normalmente.

Eliminar un despacho muestra el número de etiquetas escaneadas y líneas manuales. Si está vacío lo indica. Sus etiquetas vuelven a pendientes salvo que exista un envío posterior. Restaurarlo recupera relaciones, escaneos, notas, material suelto y devoluciones. No modifica archivos PDF que ya se hayan enviado.

En Control también hay puntos de restauración para sus operaciones. Esos puntos recuperan el registro completo de Control, sin tocar las obras del teléfono; el diálogo explica que se revertirán cambios posteriores. Antes de restaurar se guarda el estado actual.

## Escaneo y catálogo

Nuevo despacho mantiene fecha, chofer, RUT y patente opcionales. Elegir una o varias OFI/OR solo filtra la vista: todo el catálogo de la obra sigue disponible para escanear.

La pestaña Escanear empieza con el visor de cámara y el lector Bluetooth; conserva entrada manual, contador, avisos, últimas tres lecturas y deshacer. Su encabezado resume obra, foco y fecha en una línea. El visor y el contador permanecen visibles al cerrar la cámara.

El foco, Elegir varias, búsqueda, filtro y lista están en Detalle de productos, sin cambios de estilo ni funcionamiento. Muestran el catálogo completo de ese foco: verde cargado en este viaje, celeste despachado antes y sin franja pendiente. Ocultar ya despachados oculta los celestes, sin ocultar lo cargado en el viaje actual. La búsqueda incluye número, tipo, descripción y orden, sin distinguir mayúsculas ni tildes.

Un producto fuera del foco carga con la señal verde normal; se añade la línea fuera del foco. Uno despachado antes se carga inmediatamente con la señal celeste. Los desconocidos conservan Agregar como accesorio y Agregar como producto; el producto se carga antes del formulario opcional. Cerrar devuelve el foco al lector.

Cantidad mayor a 1 se muestra en el aviso y las listas. La guía suma unidades; el avance sigue contando etiquetas. El generador de PDF conserva su composición y no depende de búsquedas, puntos de restauración ni confirmaciones.

El catálogo permite seleccionar etiquetas y marcarlas como Despacho manual con fecha opcional. Esas marcas cuentan en el avance, pueden revertirse y no crean productos de ningún viaje ni filas en la guía. Un escaneo real posterior sí pertenece al despacho que lo registró. Tocar una barra OFI/OR de la vista general abre el catálogo filtrado.

## Buscar y exportar

Obras tiene búsqueda por nombre u OP y una X para limpiar. Buscar material suelto y MIT busca el texto de líneas manuales en todas las obras; muestra obra, viaje, fecha y cantidad. Identifica los viajes todavía en curso. La vista Material suelto de cada obra mantiene el historial de viajes cerrados por descripción y unidad.

Exportar despachos por fecha genera Despachos_desde_a_hasta.xlsx. Usa la fecha local del escaneo, con ambos extremos incluidos. Incluye etiquetas escaneadas de viajes abiertos o cerrados, ordenadas por fecha y obra; excluye accesorios y marcas de despacho manual. Una etiqueta escaneada en dos viajes aparece una vez por cada envío.

Exportar despachos por obra permite marcar una o varias obras y, opcionalmente, indicar desde/hasta. Sin fechas exporta todo su historial de escaneos; una sola fecha limita únicamente ese extremo. Usa una sola hoja, ordenada por obra, OFI/OR natural y fecha del escaneo; Sin OFI queda al final de cada obra. Nombre: Despachos_OBRA_AAAA-MM-DD.xlsx o Despachos_varias_obras_AAAA-MM-DD.xlsx.

Ambas exportaciones son libros Excel reales de SheetJS, con las columnas Numero, OP, Obra, Orden, Tipo, Detalle, Cantidad, Fecha despacho. Numero es texto, Cantidad es numérica y las fechas son texto AAAA-MM-DD. Encabezados en negrita, primera fila congelada y anchos de columna definidos. Cada salto de línea interno se sustituye por un espacio solo en la celda exportada: el registro original permanece intacto. Las comillas que formen parte de la descripción se conservan; no se agregan comillas de CSV. El archivo vacío conserva sus encabezados.

SheetJS está dentro de lib/xlsx.full.min.js, con licencia y huella en lib/DEPENDENCIAS.json. Se carga localmente solo al exportar Excel; no es necesario para iniciar la app, escanear ni generar PDF. Su contenedor ZIP integrado guarda los estilos y paneles congelados en el archivo. Los .xlsx usan application/vnd.openxmlformats-officedocument.spreadsheetml.sheet y el mismo diálogo de compartir/descargar que los demás documentos.

Exportar todo lo enviado conserva Registro_Tecma_AAAA-MM-DD.txt, JSON con MIME text/plain. Incluye obras, catálogo, viajes, estados, devoluciones, notas, material suelto y marcas manuales. Control acepta versiones 1 y 2 del registro y cierres antiguos .txt/.json. Reimportar no duplica movimientos; reconoce identidades estables incluso después de fusiones y restauraciones. Las eliminaciones de despachos se reflejan en el registro posterior, y restaurarlos vuelve a incorporarlos. Control solo incorpora viajes cerrados como envíos; conserva sus funciones de consulta, devoluciones, renombrar y pegar números.

No hay sincronización automática ni envíos a terceros. Compartir abre el selector del sistema: las aplicaciones disponibles dependen del dispositivo. Si no es posible compartir, se inicia la descarga y se indica dónde buscar el archivo.

## Datos, compatibilidad y offline

Se mantienen los nombres TecmaDespachos_v1 y TecmaControl_v1. La versión 4.1.0 conserva los esquemas 4 y 3, respectivamente, y la tabla de puntos de restauración existente, sin reescribir registros. El respaldo completo versión 4 acepta restauraciones anteriores 1, 2 y 3; Control conserva compatibilidad con respaldos 1 y 2. Restaurar valida relaciones, remapea identificadores y mantiene los orígenes estables para reexportar.

Se mantiene la integración automática de cargas anteriores de 3.1.0: bienvenida una sola vez, respaldo previo, conversión atómica y marca persistente. No se agrega ningún botón de migración ni apartado de cargas antiguas. Las obras deducidas siguen indicando Catálogo incompleto hasta importar su Zebra.

Se conserva la solicitud de almacenamiento persistente, el respaldo ofrecido al cerrar o importar un registro y el recordatorio de siete días. El service worker conserva su estrategia, cambia a 4.1.0 y agrega excel.js, SheetJS y su licencia a los recursos locales. Los 38 recursos quedan disponibles sin red después de completar la actualización. No elimina IndexedDB.

## Archivos y verificación

Se entrega la carpeta completa, con bibliotecas e iconos originales. styles.css conserva todas las reglas previas y añade solamente dos reglas para las nuevas franjas de estado, usando el celeste existente. reports.js solo cambia la suma de cantidades de productos.

PRUEBAS.md detalla lo verificado y las comprobaciones físicas pendientes en el teléfono.
