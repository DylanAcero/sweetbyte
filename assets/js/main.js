// main.js — punto de entrada
import { cargarCarrito } from './carrito.js';
import { renderizarProductos, actualizarContador, attachUIEvents } from './ui.js';

document.addEventListener('DOMContentLoaded', () => {
  cargarCarrito();          // carga carrito desde localStorage (estado)
  renderizarProductos();    // muestra catálogo
  actualizarContador();     // actualiza contador según estado
  attachUIEvents();         // listeners globales (abrir/cerrar modal)
});
