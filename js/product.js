import { addToCart } from './cart.js';

export function renderProducts(products) {
    const grid = document.getElementById('product-grid');
    grid.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" />
            <h3>${product.name}</h3>
            <p>${product.category}</p>
            <p>$${product.price.toFixed(2)}</p>
            <button data-id="${product.id}" class="add-cart-btn">Add to Cart</button>
        </div>
    `).join('');

    grid.querySelectorAll('.add-cart-btn').forEach(btn => {
        btn.addEventListener('click', () => addToCart(btn.dataset.id));
    });
}
