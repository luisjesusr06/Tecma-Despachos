# Verificación de Tecma Despachos 4.0.0

Pruebas ejecutadas sobre los archivos entregados con Node.js, JSDOM, Dexie y una implementación de IndexedDB de prueba. Sin conectar ni modificar datos del teléfono o de la laptop.

## Datos

- Apertura de una base poblada por la versión 3.1.0: igualdad de todos los registros de obras, catálogo, despachos, productos, notas, eventos, accesorios y Control tras subir los esquemas. La integración ya completada no vuelve a aparecer.
- CSV con varias OP, nombres distintos, OR, cantidades y Windows-1252: se conservan las filas válidas y los acentos. La repetición del archivo no duplica etiquetas.
- Reconciliación por número: corrige OP y textos, conservando estado, fechas, notas y referencia al último evento. Preparar un resumen o cancelarlo no altera datos.
- Actualización y restauración exacta del estado anterior; fusión y recuperación exacta de ambas obras, incluyendo historial y material suelto. Aviso al crear un viaje después de fusionar.
- Eliminación y restauración de una obra completa y de despachos. Un despacho posterior conserva el estado despachado; uno anterior no impide volver a pendiente al eliminar el más reciente.
- Marcas manuales reversibles: cuentan en el avance, no crean filas de guías y llegan al Control sin duplicarse.
- Error inducido después de una escritura durante la importación: la transacción revierte obra, catálogo y punto de restauración.
- Registro importado dos veces: no duplica productos, movimientos ni material. Fusiones, deshacer fusiones, eliminaciones y restauraciones llegan al Control conservando identidades.
- Respaldo y restauración en una base vacía, incluyendo recuperar un despacho eliminado desde un punto remapeado. Validación de relaciones y posterior reimportación al Control.
- Exportación por fecha con BOM UTF-8, separador punto y coma, cantidades y exclusión de accesorios y marcas manuales.

## Interfaz ejecutada

Se probaron los manejadores reales del inicio, búsqueda de obras, enlace de barra OFI al catálogo, selección y marca manual, franjas de estado, filtro para ocultar despachados, búsqueda de productos, entrada manual al lector, recarga de un celeste, carga fuera del foco, cantidad destacada, producto desconocido y retorno del foco, PDF, resumen/cancelación/aplicación/restauración de Zebra, búsqueda de material, exportación por fecha y entrada al Control.

Son pruebas de DOM y eventos, no una captura visual de un navegador completo. Las reglas CSS anteriores se mantienen sin cambios, con dos reglas añadidas para las franjas solicitadas.

## PDF

Se generaron guía y control con los generadores de 3.1.0 y 4.0.0, usando los mismos datos y cantidad 1. Se renderizaron todas las páginas y resultaron idénticas píxel a píxel. También se inspeccionaron visualmente los PDF renderizados y se comprobó una etiqueta con cantidad 4: suma cuatro unidades y un único código en el contador. La composición, encabezados, tablas, fuentes y firmas no se modificaron.

## Offline y lector

Se ejecutó el service worker con Cache API y red simuladas: los 35 recursos se precargan y se entregan sin red; la navegación recupera index.html; se borra solo la caché anterior del mismo ámbito y se conserva una caché ajena. No se borra ninguna base de datos.

Las funciones de cámara, procesamiento del código, cola del lector, destellos, sonidos y vibraciones se compararon con 3.1.0: conservan el mismo código. JavaScript revisado con node --check.

## Comprobar en tus dispositivos

La cámara física, el lector Bluetooth, vibración/sonido, selector de WhatsApp y activación real del service worker dependen del teléfono y navegador. No se probaron con hardware real. El entorno de trabajo no pudo iniciar Chromium, por lo que tampoco se afirma una prueba visual completa de las pantallas.

Después de actualizar, confirma 4.0.0 y Lista para usar sin conexión; prueba un código conocido, uno de otra OFI y uno repetido, genera una guía y comprueba que puedes abrir la app en modo avión. No borres los datos ni reinstales para actualizar.
