// Datos del menú
let menuData = JSON.parse(localStorage.getItem('menuData')) || {
    categories: {
        'Entradas': {
            icon: '🥒',
            items: [
                {
                    id: 1,
                    name: 'Tostones Crujientes',
                    price: 5.50,
                    description: 'Plátanos verdes fritos dos veces hasta obtener una textura crujiente por fuera y suave por dentro.',
                    image: 'https://images.unsplash.com/photo-1599599810694-a5f9a1b2e0b5?w=400&h=300&fit=crop',
                    allergens: 'Aceite vegetal',
                    available: true
                },
                {
                    id: 2,
                    name: 'Croquetas de Pollo',
                    price: 6.00,
                    description: 'Croquetas caseras rellenas de pollo desmenuzado y salsa blanca cremosa.',
                    image: 'https://images.unsplash.com/photo-1578740754270-17c0e790bcc6?w=400&h=300&fit=crop',
                    allergens: 'Gluten, Lácteos',
                    available: true
                }
            ]
        },
        'Platos Fuertes': {
            icon: '🍽️',
            items: [
                {
                    id: 3,
                    name: 'Pollo al Mango',
                    price: 12.99,
                    description: 'Pechuga de pollo tierna marinada con salsa tropical de mango, piña y especias caribeñas.',
                    image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400&h=300&fit=crop',
                    allergens: 'Sin alérgenos',
                    available: true
                },
                {
                    id: 4,
                    name: 'Pescado a la Sal',
                    price: 14.99,
                    description: 'Pescado fresco cocinado en una costra de sal que mantiene toda su humedad y sabor.',
                    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop',
                    allergens: 'Pescado, Mariscos',
                    available: true
                },
                {
                    id: 5,
                    name: 'Camarones al Ajillo',
                    price: 13.50,
                    description: 'Camarones frescos salteados con ajo, cebolla y un toque de limón.',
                    image: 'https://images.unsplash.com/photo-1599599810694-a5f9a1b2e0b5?w=400&h=300&fit=crop',
                    allergens: 'Mariscos, Ajo',
                    available: false
                }
            ]
        },
        'Bebidas': {
            icon: '🥤',
            items: [
                {
                    id: 6,
                    name: 'Jugo Natural de Mango',
                    price: 4.00,
                    description: 'Jugo fresco de mango 100% natural sin azúcares añadidos.',
                    image: 'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=300&fit=crop',
                    allergens: 'Sin alérgenos',
                    available: true
                },
                {
                    id: 7,
                    name: 'Piña Colada',
                    price: 7.00,
                    description: 'Bebida tropical clásica hecha con ron, leche de coco y piña fresca.',
                    image: 'https://images.unsplash.com/photo-1590080876-4f8b3f6b7d4b?w=400&h=300&fit=crop',
                    allergens: 'Lácteos, Alcohol',
                    available: true
                },
                {
                    id: 8,
                    name: 'Horchata',
                    price: 3.50,
                    description: 'Bebida tradicional fría hecha con arroz, azúcar y especias.',
                    image: 'https://images.unsplash.com/photo-1553861551-3c4e14ce86b7?w=400&h=300&fit=crop',
                    allergens: 'Sin alérgenos',
                    available: true
                }
            ]
        }
    },
    versions: []
};

// Carrito
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let selectedQuantity = 1;
let selectedItem = null;

// Inicialización
function init() {
    renderMenu();
    updateCartUI();
    generateCategoryFilters();
}

// Renderizar menú
function renderMenu(searchTerm = '', categoryFilter = 'all') {
    const container = document.getElementById('menuContainer');
    container.innerHTML = '';

    for (let categoryName in menuData.categories) {
        const category = menuData.categories[categoryName];
        const filteredItems = category.items.filter(item => {
            const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                item.description.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesCategory = categoryFilter === 'all' || categoryFilter === categoryName;
            return matchesSearch && matchesCategory;
        });

        if (filteredItems.length === 0) continue;

        const categoryDiv = document.createElement('div');
        categoryDiv.className = 'category';
        categoryDiv.innerHTML = `<h2>${category.icon} ${categoryName}</h2>`;

        const itemsGrid = document.createElement('div');
        itemsGrid.className = 'items-grid';

        filteredItems.forEach(item => {
            const itemCard = document.createElement('div');
            itemCard.className = `item-card ${!item.available ? 'unavailable' : ''}`;
            itemCard.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="item-image" onerror="this.src='https://via.placeholder.com/400x300?text=${item.name}'">
                <div class="item-info">
                    <div class="item-name">${item.name}</div>
                    <div class="item-price">$${item.price.toFixed(2)}</div>
                    <div class="item-description">${item.description.substring(0, 80)}...</div>
                    ${item.allergens !== 'Sin alérgenos' ? `<div class="item-allergens">⚠️ ${item.allergens}</div>` : ''}
                    <div class="item-status ${item.available ? 'status-available' : 'status-unavailable'}">
                        ${item.available ? '✓ Disponible' : '✗ Agotado'}
                    </div>
                </div>
                <div class="item-buttons">
                    <button class="btn-details" onclick="openDetails(${item.id})">Ver Detalles</button>
                    <button class="btn-add ${!item.available ? 'disabled' : ''}" onclick="addToCart(${item.id}, 1)" ${!item.available ? 'disabled' : ''}>Agregar</button>
                </div>
            `;
            itemsGrid.appendChild(itemCard);
        });

        categoryDiv.appendChild(itemsGrid);
        container.appendChild(categoryDiv);
    }
}

// Generar filtros de categoría
function generateCategoryFilters() {
    const filterContainer = document.getElementById('categoryFilters');
    filterContainer.innerHTML = '';

    for (let categoryName in menuData.categories) {
        const btn = document.createElement('button');
        btn.className = 'filter-btn';
        btn.textContent = categoryName;
        btn.onclick = () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterByCategory(categoryName);
        };
        filterContainer.appendChild(btn);
    }
}

// Filtrar por categoría
function filterByCategory(category) {
    const searchTerm = document.getElementById('searchInput').value;
    renderMenu(searchTerm, category === 'all' ? 'all' : category);
}

// Búsqueda
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('searchInput')?.addEventListener('input', (e) => {
        renderMenu(e.target.value, 'all');
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        document.querySelector('.filter-btn')?.classList.add('active');
    });
    init();
});

// Encontrar item
function findItem(id) {
    for (let categoryName in menuData.categories) {
        const item = menuData.categories[categoryName].items.find(i => i.id === id);
        if (item) return item;
    }
    return null;
}

// Abrir detalles
function openDetails(itemId) {
    const item = findItem(itemId);
    if (!item) return;

    selectedItem = item;
    selectedQuantity = 1;

    document.getElementById('modalImage').src = item.image;
    document.getElementById('modalImage').onerror = function() {
        this.src = `https://via.placeholder.com/400x300?text=${item.name}`;
    };
    document.getElementById('modalName').textContent = item.name;
    document.getElementById('modalDescription').textContent = item.description;
    document.getElementById('modalPrice').textContent = `$${item.price.toFixed(2)}`;
    document.getElementById('modalQuantity').value = 1;

    const allergenDiv = document.getElementById('modalAllergens');
    if (item.allergens && item.allergens !== 'Sin alérgenos') {
        allergenDiv.innerHTML = `<strong>⚠️ Alérgenos:</strong> ${item.allergens}`;
        allergenDiv.style.display = 'block';
    } else {
        allergenDiv.style.display = 'none';
    }

    document.getElementById('detailsModal').classList.add('open');
}

// Cerrar modal
function closeModal() {
    document.getElementById('detailsModal').classList.remove('open');
}

// Aumentar cantidad
function increaseQuantity() {
    const input = document.getElementById('modalQuantity');
    input.value = parseInt(input.value) + 1;
}

// Disminuir cantidad
function decreaseQuantity() {
    const input = document.getElementById('modalQuantity');
    if (parseInt(input.value) > 1) {
        input.value = parseInt(input.value) - 1;
    }
}

// Agregar al carrito desde modal
function addToCartFromModal() {
    if (!selectedItem) return;
    const quantity = parseInt(document.getElementById('modalQuantity').value);
    addToCart(selectedItem.id, quantity);
    closeModal();
}

// Agregar al carrito
function addToCart(itemId, quantity = 1) {
    const item = findItem(itemId);
    if (!item || !item.available) return;

    const existingItem = cart.find(c => c.id === itemId);
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: item.id,
            name: item.name,
            price: item.price,
            quantity: quantity,
            image: item.image
        });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
    showNotification(`${item.name} agregado al carrito ✓`);
}

// Actualizar UI del carrito
function updateCartUI() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');

    cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Tu carrito está vacío</p>';
        cartTotal.textContent = '$0.00';
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image" onerror="this.src='https://via.placeholder.com/60'">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
                <div class="cart-item-quantity">
                    <button onclick="updateCartItem(${item.id}, -1)">−</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateCartItem(${item.id}, 1)">+</button>
                    <button class="cart-item-remove" onclick="removeFromCart(${item.id})">✕</button>
                </div>
            </div>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `$${total.toFixed(2)}`;
}

// Actualizar cantidad en carrito
function updateCartItem(itemId, change) {
    const item = cart.find(c => c.id === itemId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(itemId);
        } else {
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartUI();
        }
    }
}

// Eliminar del carrito
function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
}

// Limpiar carrito
function clearCart() {
    if (confirm('¿Estás seguro de que deseas vaciar el carrito?')) {
        cart = [];
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartUI();
    }
}

// Toggle carrito
function toggleCart() {
    document.getElementById('cartPanel').classList.toggle('open');
}

// Realizar pedido
function placeOrder() {
    if (cart.length === 0) {
        alert('Tu carrito está vacío');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const orderDetails = cart.map(item => `${item.quantity}x ${item.name}`).join(', ');

    alert(`Pedido confirmado!\n\nDetalle: ${orderDetails}\nTotal: $${total.toFixed(2)}\n\nNuestro equipo procesará tu pedido pronto.`);

    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
    document.getElementById('cartPanel').classList.remove('open');
}

// Notificación
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--secondary);
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 400;
        animation: slideUp 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 3000);
}

// Ir a admin
function goToAdmin() {
    window.location.href = 'admin.html';
}

// Cerrar modal al hacer click afuera
document.addEventListener('click', (e) => {
    const modal = document.getElementById('detailsModal');
    if (e.target === modal) {
        closeModal();
    }
});