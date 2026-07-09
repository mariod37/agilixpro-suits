// ============================================================
// AGILIXPRO SUITE — Core / 01_config.gs
// Configuración global del framework
// Cambiar IDIOMA afecta todos los textos del producto
// ============================================================

var IDIOMA = 'ES'; // Opciones: 'ES', 'PT', 'EN'

var FILA_INICIO = 2;
var FILA_FIN = 100;
var TOTAL_FILAS = FILA_FIN - FILA_INICIO + 1;

// ============================================================
// PALETA DE COLORES — MODO OSCURO
// Cambiar aquí afecta toda la interfaz visual del producto
// ============================================================

var COLORES = {
  bgPrincipal:      '#1a1a2e', // Fondo general de todas las hojas
  bgSecundario:     '#16213e', // Fondo de celdas de input
  bgTarjeta:        '#0f3460', // Fondo de tarjetas y encabezados
  bgAcentoAzul:     '#533483', // Acento morado/azul para KPIs
  bgAcentoVerde:    '#1b4332', // Verde oscuro para secciones de inventario
  bgAcentoRojo:     '#4a1010', // Rojo oscuro para alertas críticas
  bgAcentoAmarillo: '#3d3000', // Amarillo oscuro para advertencias
  bgSeparador:      '#0f3460', // Separadores entre secciones

  textoPrincipal:   '#e0e0e0', // Texto principal blanco suave
  textoSecundario:  '#a0a0b0', // Texto secundario gris claro
  textoAzul:        '#7ec8e3', // Azul claro para títulos
  textoVerde:       '#52b788', // Verde claro para positivos
  textoRojo:        '#ff6b6b', // Rojo claro para negativos
  textoAmarillo:    '#ffd166', // Amarillo claro para alertas
  bordeLinea:       '#2a2a4a', // Color de bordes sutiles

  // Semáforos adaptados al modo oscuro
  semaforoRojo:          '#4a1010',
  semaforoVerde:         '#1b4332',
  semaforoAmarillo:      '#3d3000',
  textoSemaforoRojo:     '#ff6b6b',
  textoSemaforoVerde:    '#52b788',
  textoSemaforoAmarillo: '#ffd166'
};

// Acceso rápido a la paleta de colores
function C() { return COLORES; }
