function getCart() {
    try {
        return JSON.parse(localStorage.getItem('retroCart') || '[]');
    } catch (error) {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem('retroCart', JSON.stringify(cart));
}

function formatPrice(value) {
    return value.toLocaleString('en-US') + ' SAR';
}

function updateCartCount() {
    const cart = getCart();
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    const countEl = document.getElementById('cart-count');
    if (countEl) {
        countEl.textContent = count;
    }
}

function addToCart(item) {
    const cart = getCart();
    const existing = cart.find(product => product.name === item.name);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...item, quantity: 1 });
    }
    saveCart(cart);
    updateCartCount();
    alert(item.name + ' added to cart');
}

function removeFromCart(index) {
    const cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
    updateCartCount();
    renderCartPage();
}

function clearCart() {
    localStorage.removeItem('retroCart');
    updateCartCount();
    renderCartPage();
}

function renderCartPage() {
    const container = document.getElementById('cart-items');
    if (!container) {
        return;
    }

    const cart = getCart();
    if (cart.length === 0) {
        container.innerHTML = '<p style="color: #94a3b8; font-size: 18px;">Your cart is empty. Add some retro classics from the Shop page.</p>';
        return;
    }

    const rows = cart.map((item, index) => `
        <div class="cart-card">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-details">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <p class="cart-quantity">Quantity: ${item.quantity}</p>
                <p class="cart-price">Price: ${formatPrice(item.price)}</p>
                <p class="cart-subtotal">Subtotal: ${formatPrice(item.price * item.quantity)}</p>
                <button type="button" class="remove-btn" data-index="${index}">Remove</button>
            </div>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    container.innerHTML = rows + `
        <div class="cart-summary">Total: ${formatPrice(total)}</div>
        <button type="button" id="clear-cart" class="action-btn" style="width: auto; margin-top: 20px;">Clear Cart</button>
    `;

    container.querySelectorAll('.remove-btn').forEach(button => {
        button.addEventListener('click', function () {
            removeFromCart(Number(this.dataset.index));
        });
    });

    const clearButton = document.getElementById('clear-cart');
    if (clearButton) {
        clearButton.addEventListener('click', clearCart);
    }
}

function initializeCartButtons() {
    document.addEventListener('click', function (event) {
        const button = event.target.closest('.add-to-cart-btn');
        if (!button) {
            return;
        }

        const item = {
            name: button.dataset.name,
            price: Number(button.dataset.price) || 0,
            image: button.dataset.img || '',
            description: button.dataset.desc || '',
        };

        addToCart(item);
    });
}

document.addEventListener('DOMContentLoaded', function () {
    updateCartCount();
    initializeCartButtons();
    renderCartPage();
});
