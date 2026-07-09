// ============================================================
// AGILIXPRO SUITE — Core / 04_menu.gs
// Menú principal dinámico — se adapta al idioma activo
// ============================================================

function onOpen() {
  var t = T();
  SpreadsheetApp.getUi()
    .createMenu(t.menuPrincipal)
    .addItem(t.menuConstruir, 'ConstruirPlantilla')
    .addSeparator()
    .addItem(t.menuLimpiar, 'ConfigurarPlantilla')
    .addItem(t.menuConciliacion, 'EjecutarConciliacion')
    .addSeparator()
    .addItem(t.menuInforme, 'GenerarInforme')
    .addItem(t.menuPDF, 'ExportarPDF')
    .addSeparator()
    .addItem(t.menuColores, 'AplicarColores')
    .addItem(t.menuGraficos, 'CrearGraficos')
    .addSeparator()
    .addItem(t.menuDemo, 'RestaurarDatosDemo')
    .addToUi();
}
