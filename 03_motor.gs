// ============================================================
// AGILIXPRO SUITE — Core / 03_motor.gs
// Funciones auxiliares reutilizables en todos los productos
// ============================================================

/**
 * Reintenta una función hasta N veces con pausa entre intentos.
 * Resuelve el error intermitente "Service Spreadsheets failed"
 * que aparece en Google Sheets cuando se hacen muchas operaciones seguidas.
 */
function ejecutarConReintento(fn, intentos) {
  intentos = intentos || 3;
  for (var i = 0; i < intentos; i++) {
    try {
      fn();
      return;
    } catch (e) {
      if (i === intentos - 1) throw e;
      Utilities.sleep(2000);
    }
  }
}

/**
 * Escribe un array de fórmulas en una columna de forma robusta.
 * Limpia el rango antes de escribir para evitar conflictos
 * con contenido previo de ejecuciones anteriores.
 */
function escribirFormulas(hoja, filaInicio, columna, formulas) {
  var rango = hoja.getRange(filaInicio, columna, formulas.length, 1);
  rango.clearContent();
  rango.setFormulas(formulas);
}

/**
 * Aplica fondo oscuro base a un rango completo de una hoja.
 * Usado al inicio de cada función crearHoja___ para establecer
 * el modo oscuro antes de aplicar estilos específicos.
 */
function aplicarFondoOscuro(hoja, rango) {
  var c = C();
  hoja.getRange(rango).setBackground(c.bgPrincipal).setFontColor(c.textoPrincipal);
}

/**
 * Crea un encabezado de sección con estilo consistente.
 * Reutilizable en cualquier pestaña del producto.
 */
function crearEncabezadoSeccion(hoja, rangoTexto, rangoCelda, texto, colorFondo, colorTexto) {
  hoja.getRange(rangoCelda).setBackground(colorFondo);
  hoja.getRange(rangoTexto).setValue(texto)
      .setFontSize(11).setFontWeight('bold')
      .setFontColor(colorTexto).setFontFamily('Arial');
}

/**
 * Suma días a una fecha. Usado para generar datos demo.
 */
function modificarDias(fecha, dias) {
  var copiaFecha = new Date(fecha);
  copiaFecha.setDate(copiaFecha.getDate() + dias);
  return copiaFecha;
}
