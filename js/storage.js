export function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}

export function loadCart() {
    return JSON.parse(localStorage.getItem('cart')) || [];
}

// Save order to history
export function saveOrderToHistory(order) {
    const history = JSON.parse(localStorage.getItem('orderHistory')) || [];
    history.push(order);
    localStorage.setItem('orderHistory', JSON.stringify(history));
}

// Load all order history
export function loadOrderHistory() {
    return JSON.parse(localStorage.getItem('orderHistory')) || [];
}
