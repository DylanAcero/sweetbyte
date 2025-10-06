// ui.js — renderizado y listeners (usa carrito.js y data.js)
import { productos } from './data.js';
import {
  agregarProducto,
  obtenerCarrito,
  obtenerCantidadTotal,
  obtenerTotal,
  eliminarProductoPorId,
  cambiarCantidad
} from './carrito.js';

export function renderizarProductos() {
  const productListEl = document.getElementById('product-list');
  if (!productListEl) return;
  productListEl.innerHTML = '';

  productos.forEach(prod => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <img src="${prod.imagen}" alt="${prod.nombre}">
      <h3>${prod.nombre}</h3>
      <p>$${prod.precio} MXN</p>
      <button class="btn-agregar" data-id="${prod.id}">Agregar al carrito</button>
    `;
    productListEl.appendChild(card);
  });

  // listeners para agregar
  productListEl.querySelectorAll('.btn-agregar').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.id);
      const producto = productos.find(p => p.id === id);
      agregarProducto(producto);
      actualizarContador();
    });
  });
}

export function actualizarContador() {
  const cartCountEl = document.getElementById('cart-count');
  if (!cartCountEl) return;
  cartCountEl.textContent = obtenerCantidadTotal();
}

export function mostrarCarrito() {
  const carritoModal = document.getElementById('carrito-modal');
  const carritoListEl = document.getElementById('carrito-list');
  const cartTotalEl = document.getElementById('cart-total');
  if (!carritoListEl || !cartTotalEl) return;

  const carrito = obtenerCarrito();
  carritoListEl.innerHTML = '';

  carrito.forEach(item => {
    const li = document.createElement('li');
    li.className = 'carrito-item';
    li.innerHTML = `
        <div class="item-info-group">
            <img src="${item.imagen}" alt="${item.nombre}" class="item-imagen">
            <div class="item-details">
                <h4 class="item-nombre">${item.nombre}</h4>
                <p class="item-precio-unitario">$${item.precio} MXN</p>
            </div>
        </div>
        <div class="item-controls-group">
            <button class="btn-control minus" data-id="${item.id}">-</button>
            <span class="item-cantidad">${item.cantidad}</span>
            <button class="btn-control plus" data-id="${item.id}">+</button>
            <button class="btn-remove remove" data-id="${item.id}">X</button>
        </div>
    `;
    carritoListEl.appendChild(li);
  });

  cartTotalEl.textContent = obtenerTotal();

  // listeners para acciones del carrito
  carritoListEl.querySelectorAll('.remove').forEach(btn => {
    btn.addEventListener('click', () => {
      eliminarProductoPorId(Number(btn.dataset.id));
      actualizarContador();
      mostrarCarrito();
    });
  });

  carritoListEl.querySelectorAll('.plus').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.id);
      const item = obtenerCarrito().find(i => i.id === id);
      cambiarCantidad(id, (item.cantidad || 1) + 1);
      actualizarContador();
      mostrarCarrito();
    });
  });

  carritoListEl.querySelectorAll('.minus').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.id);
      const item = obtenerCarrito().find(i => i.id === id);
      if (!item) return;
      if (item.cantidad > 1) cambiarCantidad(id, item.cantidad - 1);
      else eliminarProductoPorId(id);
      actualizarContador();
      mostrarCarrito();
    });
  });
}

export function attachUIEvents() {

const navTiendaBtn = document.getElementById('nav-tienda');
const productsContainer = document.querySelector('.products-container'); // Contenedor de productos
const empresaInfo = document.getElementById('empresa-info');

if (navTiendaBtn && productsContainer && empresaInfo) {
    navTiendaBtn.addEventListener('click', (e) => {
        // Evita que el enlace # recargue la página
        e.preventDefault();

        // 1. Mostrar la Tienda (productos)
        productsContainer.classList.remove('hidden');

        // 2. Ocultar la información de la Empresa
        empresaInfo.classList.add('hidden');
    });
}


const navInicioBtn = document.getElementById('nav-inicio');
// Asumiendo que productsContainer y empresaInfo ya están definidos

if (navInicioBtn && productsContainer && empresaInfo) {
    navInicioBtn.addEventListener('click', (e) => {
        // Evita que el enlace # recargue la página
        e.preventDefault();

        // 1. Mostrar la información de la Empresa
        empresaInfo.classList.remove('hidden'); // Hace visible la info de la empresa

        // 2. Ocultar la Tienda (productos)
        productsContainer.classList.add('hidden'); // Oculta el catálogo de productos
    });
}

  const cartCountEl = document.getElementById('cart-count');
  const carritoModal = document.getElementById('carrito-modal');
  const cerrarCarritoBtn = document.getElementById('cerrar-carrito');
  if (cartCountEl) {
    cartCountEl.addEventListener('click', () => {
      mostrarCarrito();
      if (carritoModal) carritoModal.classList.remove('hidden');
    });
  }
  if (cerrarCarritoBtn) {
    cerrarCarritoBtn.addEventListener('click', () => {
      if (carritoModal) carritoModal.classList.add('hidden');
    });
  }
}
