// ============================================================
// AGILIXPRO SUITE — Core / 05_instalador.gs
// Hoja de bienvenida (Inicio) y Ayuda — MODO OSCURO COMPLETO
// Protegidas de ConstruirPlantilla — se crean una sola vez
// ============================================================

function CrearPantallaBienvenida() {
  crearHojaInicio(SpreadsheetApp.getActiveSpreadsheet());
}

function CrearPantallaAyuda() {
  crearHojaAyuda(SpreadsheetApp.getActiveSpreadsheet());
}

// ============================================================
// HOJA INICIO
// ============================================================

function crearHojaInicio(ss) {
  var c = C();
  var existente = ss.getSheetByName('Inicio');
  if (existente) ss.deleteSheet(existente);
  var hoja = ss.insertSheet('Inicio', 0);

  // Fondo oscuro en TODA la hoja
  var maxRows = hoja.getMaxRows();
  var maxCols = hoja.getMaxColumns();
  hoja.getRange(1, 1, maxRows, maxCols).setBackground(c.bgPrincipal).setFontColor(c.textoPrincipal);

  // Header
  hoja.getRange('A1:J4').setBackground(c.bgTarjeta);
  hoja.setRowHeight(1, 50);
  hoja.setRowHeight(2, 30);
  hoja.setRowHeight(3, 20);
  hoja.setRowHeight(4, 10);

  hoja.getRange('B1').setValue('🛠️ TOOLKIT DE AUDITORÍA FINANCIERA');
  hoja.getRange('B1').setFontSize(22).setFontWeight('bold')
      .setFontColor(c.textoAzul).setFontFamily('Arial');

  hoja.getRange('B2').setValue('Bienvenido a tu Instalador Automático');
  hoja.getRange('B2').setFontSize(13).setFontColor(c.textoSecundario).setFontFamily('Arial');

  hoja.getRange('B3').setValue('AgilixPro Audit Toolkit · Edición Profesional');
  hoja.getRange('B3').setFontSize(10).setFontColor(c.textoSecundario)
      .setFontFamily('Arial').setFontStyle('italic');

  // Instrucciones
  hoja.getRange('B6').setValue('📋 ¿Cómo funciona?');
  hoja.getRange('B6').setFontSize(14).setFontWeight('bold').setFontColor(c.textoAzul);

  var pasos = [
    ['1️⃣', 'Hacé clic en el botón verde "INSTALAR HERRAMIENTA" más abajo'],
    ['2️⃣', 'Google te va a pedir permisos — esto es normal, aceptá todos'],
    ['3️⃣', 'Esperá unos segundos mientras se crean tus pestañas de trabajo'],
    ['4️⃣', 'Cuando termine, vas a ver un mensaje de confirmación'],
    ['5️⃣', 'Empezá a cargar tus datos en las pestañas de trabajo']
  ];

  for (var i = 0; i < pasos.length; i++) {
    var fila = 8 + i;
    hoja.getRange('B' + fila).setValue(pasos[i][0])
        .setFontSize(13).setHorizontalAlignment('center').setFontColor(c.textoPrincipal);
    hoja.getRange('C' + fila + ':H' + fila).merge();
    hoja.getRange('C' + fila).setValue(pasos[i][1])
        .setFontSize(11).setFontFamily('Arial')
        .setVerticalAlignment('middle').setFontColor(c.textoPrincipal);
    hoja.setRowHeight(fila, 26);
  }

  // Zona del botón
  hoja.getRange('B15:H15').merge();
  hoja.getRange('B15').setValue('⬇️ Presioná el botón para comenzar ⬇️')
      .setFontSize(11).setFontColor(c.textoSecundario)
      .setHorizontalAlignment('center').setFontStyle('italic');

  hoja.getRange('C17:G20').merge();
  hoja.getRange('C17').setValue('▶️  INSTALAR HERRAMIENTA AQUÍ')
      .setFontSize(16).setFontWeight('bold')
      .setFontColor('#ffffff').setBackground('#34a853')
      .setHorizontalAlignment('center').setVerticalAlignment('middle');
  hoja.getRange('C17:G20').setBorder(true, true, true, true, false, false,
      '#1e7e34', SpreadsheetApp.BorderStyle.SOLID_THICK);

  // Nota
  hoja.getRange('B22:H22').merge();
  hoja.getRange('B22').setValue('⚠️ Este recuadro es una guía visual. El botón funcional se agrega como un dibujo asignado al script "InstalarHerramienta".')
      .setFontSize(9).setFontColor(c.textoSecundario)
      .setFontStyle('italic').setHorizontalAlignment('center').setWrap(true);

  // Pie
  hoja.getRange('B25').setValue('💬 ¿Necesitás ayuda? Contactanos a través de tu compra.')
      .setFontSize(10).setFontColor(c.textoSecundario).setFontFamily('Arial');
  hoja.getRange('B27').setValue('© AgilixPro Audit Toolkit — Plantilla de uso profesional')
      .setFontSize(9).setFontColor(c.textoSecundario).setFontFamily('Arial');

  // Anchos
  hoja.setColumnWidth(1, 30);
  hoja.setColumnWidth(2, 60);
  for (var col = 3; col <= 8; col++) hoja.setColumnWidth(col, 110);
  hoja.setHiddenGridlines(true);
}

// ============================================================
// FUNCIÓN DEL BOTÓN
// ============================================================

function InstalarHerramienta() {
  ConstruirPlantilla();
  mostrarMensajeExito();
}

function mostrarMensajeExito() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var c = C();
  var hoja = ss.getSheetByName('Inicio');
  if (!hoja) return;

  hoja.getRange('B2').setValue('✅ ¡Instalación completada con éxito!').setFontColor(c.textoVerde);
  hoja.getRange('B3').setValue('Tu herramienta está lista para usar').setFontColor(c.textoSecundario);
  hoja.getRange('B6').setValue('📋 Próximos pasos').setFontColor(c.textoAzul);

  var pasosPost = [
    ['1️⃣', 'Cargá tus clientes en CuentasPorCobrar'],
    ['2️⃣', 'Cargá tus productos en InventarioFisico'],
    ['3️⃣', 'Mirá el Dashboard Ejecutivo para ver tus KPIs'],
    ['4️⃣', 'Ejecutá "Crear Gráficos" desde el menú 🛠️'],
    ['5️⃣', 'Generá tu informe en la pestaña Resultados']
  ];

  for (var i = 0; i < pasosPost.length; i++) {
    hoja.getRange('C' + (8 + i)).setValue(pasosPost[i][1]);
  }

  hoja.getRange('C17').setValue('🔄  REINSTALAR / RESETEAR PLANTILLA')
      .setBackground('#ea4335');
  hoja.getRange('C17:G20').setBorder(true, true, true, true, false, false,
      '#990000', SpreadsheetApp.BorderStyle.SOLID_THICK);
  hoja.getRange('B22').setValue('⚠️ "Reinstalar" borra TODOS los datos cargados y recrea la plantilla desde cero. Usalo solo para empezar desde cero.');
}

// ============================================================
// HOJA AYUDA
// ============================================================

function crearHojaAyuda(ss) {
  var c = C();
  var existente = ss.getSheetByName('Ayuda');
  if (existente) ss.deleteSheet(existente);
  var hoja = ss.insertSheet('Ayuda', 1);

  // Fondo oscuro en TODA la hoja
  var maxRows = hoja.getMaxRows();
  var maxCols = hoja.getMaxColumns();
  hoja.getRange(1, 1, maxRows, maxCols).setBackground(c.bgPrincipal).setFontColor(c.textoPrincipal);

  // Header
  hoja.getRange('A1:H3').setBackground(c.bgTarjeta);
  hoja.setRowHeight(1, 40); hoja.setRowHeight(2, 25); hoja.setRowHeight(3, 10);

  hoja.getRange('B1').setValue('📖 GUÍA DE USO — Toolkit de Auditoría Financiera')
      .setFontSize(18).setFontWeight('bold').setFontColor(c.textoAzul).setFontFamily('Arial');
  hoja.getRange('B2').setValue('Todo lo que necesitás saber para usar la herramienta')
      .setFontSize(11).setFontColor(c.textoSecundario).setFontFamily('Arial');

  // Sección 1: Pestañas
  hoja.getRange('B5').setValue('🗂️ ¿Qué hace cada pestaña?')
      .setFontSize(13).setFontWeight('bold').setFontColor(c.textoAzul);

  var pestañas = [
    ['CuentasPorCobrar', 'Cargá tus clientes con deuda: nombre, factura, monto y fecha de vencimiento. La antigüedad se calcula sola.'],
    ['InventarioFisico', 'Cargá tus productos: código, nombre, costo, conteo físico y stock del sistema. El impacto se calcula solo.'],
    ['Dashboard Ejecutivo', 'Mirá tus 6 KPIs principales y el Top 10 de diferencias en un solo lugar sin scrollear.'],
    ['Analisis', 'Vista operativa detallada con tabla de faltantes, análisis de cartera y gráficos.'],
    ['Resultados', 'Tu informe final para entregar al cliente. Completá Auditor, Cliente, Periodo y Conclusiones.'],
    ['Configuracion', 'Ajustá los días y montos que definen riesgo bajo/medio/alto según tu negocio.']
  ];

  var filaActual = 7;
  for (var i = 0; i < pestañas.length; i++) {
    hoja.getRange('B' + filaActual).setValue('📌 ' + pestañas[i][0])
        .setFontSize(11).setFontWeight('bold').setFontColor(c.textoVerde);
    filaActual++;
    hoja.getRange('C' + filaActual + ':H' + filaActual).merge();
    hoja.getRange('C' + filaActual).setValue(pestañas[i][1])
        .setFontSize(10).setFontFamily('Arial').setWrap(true).setFontColor(c.textoPrincipal);
    hoja.setRowHeight(filaActual, 32);
    filaActual += 2;
  }

  // Sección 2: Primeros pasos
  filaActual += 1;
  hoja.getRange('B' + filaActual).setValue('🚀 Primeros pasos')
      .setFontSize(13).setFontWeight('bold').setFontColor(c.textoAzul);
  filaActual += 2;

  var pasos = [
    'Cargá tus clientes en CuentasPorCobrar (filas 2 en adelante)',
    'Cargá tus productos en InventarioFisico (filas 2 en adelante)',
    'Andá al menú 🛠️ Panel de Auditoría → Crear Gráficos',
    'Revisá el Dashboard Ejecutivo para ver el panorama completo',
    'Para más detalle, andá a la pestaña Análisis',
    'Completá la pestaña Resultados con tus conclusiones',
    'Exportá a PDF desde Panel de Auditoría → Exportar Dashboard a PDF'
  ];

  for (var p = 0; p < pasos.length; p++) {
    hoja.getRange('B' + filaActual).setValue((p + 1) + '.')
        .setFontWeight('bold').setHorizontalAlignment('center').setFontColor(c.textoAzul);
    hoja.getRange('C' + filaActual + ':H' + filaActual).merge();
    hoja.getRange('C' + filaActual).setValue(pasos[p])
        .setFontSize(10).setFontFamily('Arial').setFontColor(c.textoPrincipal);
    hoja.setRowHeight(filaActual, 24);
    filaActual++;
  }

  // Sección 3: FAQs
  filaActual += 2;
  hoja.getRange('B' + filaActual).setValue('❓ Preguntas Frecuentes')
      .setFontSize(13).setFontWeight('bold').setFontColor(c.textoAzul);
  filaActual += 2;

  var faqs = [
    ['¿Puedo editar las columnas con fondo diferente?', 'No. Esas columnas tienen fórmulas automáticas. Si las editás, perdés el cálculo. Podés ejecutar "Construir Plantilla" para restaurarlas.'],
    ['¿Cómo empiezo una auditoría nueva?', 'Usá el menú 🛠️ → Limpiar Datos para Nuevo Cliente. Borra los datos pero mantiene fórmulas y formatos.'],
    ['¿Por qué un KPI muestra $0,00?', 'Es normal si todavía no cargaste datos. Se actualiza solo al cargar información.'],
    ['¿Puedo cambiar los colores de alerta?', 'Sí. En Configuracion, cambiá los códigos hex y ejecutá "Aplicar Colores Personalizados" desde el menú.'],
    ['¿Hasta cuántas filas soporta?', 'Hasta 100 filas por pestaña de datos. Suficiente para una auditoría de PyME.'],
    ['¿Los gráficos se actualizan solos?', 'No. Ejecutá "Crear Gráficos" desde el menú cada vez que cargues datos nuevos.']
  ];

  for (var f = 0; f < faqs.length; f++) {
    hoja.getRange('B' + filaActual + ':H' + filaActual).merge();
    hoja.getRange('B' + filaActual).setValue('🔹 ' + faqs[f][0])
        .setFontSize(11).setFontWeight('bold').setFontColor(c.textoVerde);
    hoja.setRowHeight(filaActual, 22);
    filaActual++;
    hoja.getRange('B' + filaActual + ':H' + filaActual).merge();
    hoja.getRange('B' + filaActual).setValue(faqs[f][1])
        .setFontSize(10).setFontFamily('Arial').setFontColor(c.textoSecundario).setWrap(true);
    hoja.setRowHeight(filaActual, 36);
    filaActual += 2;
  }

  // Pie
  filaActual += 1;
  hoja.getRange('B' + filaActual + ':H' + filaActual).merge();
  hoja.getRange('B' + filaActual).setValue('💬 ¿Todavía tenés dudas? Contactanos a través de tu compra.')
      .setFontSize(10).setFontColor(c.textoSecundario);
  filaActual += 2;
  hoja.getRange('B' + filaActual + ':H' + filaActual).merge();
  hoja.getRange('B' + filaActual).setValue('© AgilixPro Audit Toolkit — Plantilla de uso profesional')
      .setFontSize(9).setFontColor(c.textoSecundario);

  hoja.setColumnWidth(1, 20);
  hoja.setColumnWidth(2, 180);
  for (var col = 3; col <= 8; col++) hoja.setColumnWidth(col, 110);
  hoja.setHiddenGridlines(true);
}

// ── Navegación rápida ──
function IrA_Configuracion()    { var ss = SpreadsheetApp.getActiveSpreadsheet(); var h = ss.getSheetByName('Configuracion');      if (h) ss.setActiveSheet(h); }
function IrA_CuentasPorCobrar() { var ss = SpreadsheetApp.getActiveSpreadsheet(); var h = ss.getSheetByName('CuentasPorCobrar');  if (h) ss.setActiveSheet(h); }
function IrA_InventarioFisico() { var ss = SpreadsheetApp.getActiveSpreadsheet(); var h = ss.getSheetByName('InventarioFisico');  if (h) ss.setActiveSheet(h); }
function IrA_Dashboard()        { var ss = SpreadsheetApp.getActiveSpreadsheet(); var h = ss.getSheetByName('Dashboard Ejecutivo'); if (h) ss.setActiveSheet(h); }
function IrA_Analisis()         { var ss = SpreadsheetApp.getActiveSpreadsheet(); var h = ss.getSheetByName('Analisis');           if (h) ss.setActiveSheet(h); }
function IrA_Resultados()       { var ss = SpreadsheetApp.getActiveSpreadsheet(); var h = ss.getSheetByName('Resultados');         if (h) ss.setActiveSheet(h); }
