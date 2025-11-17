import { loadOrderHistory } from './storage.js';

document.addEventListener("DOMContentLoaded", () => {
    const historyListEl = document.getElementById("history-list");
    const history = loadOrderHistory();

    if (history.length === 0) {
        historyListEl.innerHTML = "<p style='text-align:center; color:#666;'>No previous orders.</p>";
        return;
    }

    historyListEl.innerHTML = history.map(order => `
        <div class="order-box">
            <h3>Order on ${order.date}</h3>
            <ul>
                ${order.items.map(item => `
                    <li>
                        <div class="order-item-info">
                            <img src="${item.image}" alt="${item.name}">
                            <span>${item.name} - ${item.quantity} × $${item.price.toFixed(2)}</span>
                        </div>
                        <span>$${(item.price * item.quantity).toFixed(2)}</span>
                    </li>
                `).join('')}
            </ul>
            <p class="total">Total: $${order.total.toFixed(2)}</p>
        </div>
    `).join('');
});
