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
      <div class="item-left">
        <img src="${item.imagen}" alt="${item.nombre}" width="48" height="48" />
        <div class="item-meta">
          <div class="item-nombre">${item.nombre}</div>
          <div class="item-precio">$${item.precio}</div>
        </div>
      </div>
      <div class="item-right">
        <button class="minus" data-id="${item.id}">-</button>
        <span class="cantidad">${item.cantidad}</span>
        <button class="plus" data-id="${item.id}">+</button>
        <button class="remove" data-id="${item.id}">X</button>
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
