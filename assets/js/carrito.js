// carrito.js — lógica y persistencia (no toca DOM)
const STORAGE_KEY = "carrito";
let carrito = [];

export const cargarCarrito = () => {
  carrito = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  return carrito;
};

export const guardarCarrito = () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(carrito));
};

export const obtenerCarrito = () => carrito;

export const obtenerCantidadTotal = () =>
  carrito.reduce((sum, item) => sum + (item.cantidad || 1), 0);

export const obtenerTotal = () =>
  carrito.reduce((sum, item) => sum + (item.precio * (item.cantidad || 1)), 0);

export const agregarProducto = (producto) => {
  const existe = carrito.find(p => p.id === producto.id);
  if (existe) {
    existe.cantidad = (existe.cantidad || 1) + 1;
  } else {
    carrito.push({ ...producto, cantidad: 1 });
  }
  guardarCarrito();
};

export const cambiarCantidad = (idProducto, nuevaCantidad) => {
  const item = carrito.find(p => p.id === idProducto);
  if (!item) return;
  item.cantidad = Math.max(1, nuevaCantidad);
  guardarCarrito();
};

export const eliminarProductoPorId = (idProducto) => {
  carrito = carrito.filter(p => p.id !== idProducto);
  guardarCarrito();
};

export const vaciarCarrito = () => {
  carrito = [];
  guardarCarrito();
};
