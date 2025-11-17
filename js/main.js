import { renderProducts } from './product.js';
import { updateCartCounter, getCartItems, clearCart, removeFromCart, updateQuantity } from './cart.js';
import { saveOrderToHistory } from "./storage.js";

document.addEventListener('DOMContentLoaded', () => {
    updateCartCounter();

    if (document.getElementById('product-grid')) {
        fetch('data/products.json')
            .then(res => res.json())
            .then(products => renderProducts(products));
    }

    if (document.getElementById('cart-items')) {
        fetch('data/products.json')
            .then(res => res.json())
            .then(products => renderCart(products));
    }
});

function renderCart(products) {
    const cartItemsEl = document.getElementById('cart-items');
    const cartItems = getCartItems().map(ci => {
        const product = products.find(p => p.id === ci.id);
        return { ...product, quantity: ci.quantity };
    });

    // Render cart UI
    cartItemsEl.innerHTML = cartItems.map(item => `
        <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-img">

            <span>${item.name}</span>

            <div class="qty-box">
                <button class="dec" data-id="${item.id}">-</button>
                <input type="number" class="qty-input" data-id="${item.id}" value="${item.quantity}" min="1">
                <button class="inc" data-id="${item.id}">+</button>
            </div>

            <span class="price">$${(item.price * item.quantity).toFixed(2)}</span>

            <button class="remove-btn" data-id="${item.id}">Remove</button>
        </div>
    `).join('');

    // Quantity buttons (increment)
    document.querySelectorAll('.inc').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.dataset.id;
            const item = cartItems.find(i => i.id === id);
            const newQty = item.quantity + 1;

            updateQuantity(id, newQty);
            renderCart(products);
        });
    });

    // Quantity buttons (decrement)
    document.querySelectorAll('.dec').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.dataset.id;
            const item = cartItems.find(i => i.id === id);

            if (item.quantity > 1) {
                updateQuantity(id, item.quantity - 1);
                renderCart(products);
            }
        });
    });

    // Manual input quantity
    document.querySelectorAll('.qty-input').forEach(input => {
        input.addEventListener('change', () => {
            const id = input.dataset.id;
            const value = parseInt(input.value);

            if (value >= 1) {
                updateQuantity(id, value);
                renderCart(products);
            }
        });
    });

    // Remove item
    document.querySelectorAll('.remove-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            removeFromCart(btn.dataset.id);
            renderCart(products);
        });
    });

    // Calculate totals — **NO TAX**
    const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const total = subtotal;

    document.getElementById('subtotal').textContent = subtotal.toFixed(2);
    document.getElementById('total').textContent = total.toFixed(2);

    // Confirm order
document.getElementById('confirm-order').onclick = () => {

    if (cartItems.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Order confirmed!");

    // Save order to history
    const orderData = {
        items: cartItems,
        total: total,
        date: new Date().toLocaleString()
    };
    saveOrderToHistory(orderData);

    clearCart();

    // Redirect after 1 second
    setTimeout(() => {
        window.location.href = "index.html";
    }, 1000);
};


}
