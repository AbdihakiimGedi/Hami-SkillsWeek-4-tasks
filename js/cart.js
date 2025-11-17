import { saveCart, loadCart } from './storage.js';

let cart = loadCart();

// Add item or increment quantity
export function addToCart(productId) {
    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ id: productId, quantity: 1 });
    }
    saveCart(cart);
    updateCartCounter();
}

// Remove product
export function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart(cart);
    updateCartCounter();
}

// Update quantity manually
export function updateQuantity(productId, qty) {
    const item = cart.find(i => i.id === productId);
    if (item) item.quantity = qty;
    saveCart(cart);
    updateCartCounter();
}

// Get all cart items
export function getCartItems() {
    return cart;
}

// Clear entire cart
export function clearCart() {
    cart = [];
    saveCart(cart);
    updateCartCounter();
}

// Calculate cart counter
export function updateCartCounter() {
    const counter = document.getElementById('cart-counter');
    if (counter)
        counter.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}
