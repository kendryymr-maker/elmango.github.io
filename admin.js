const ADMIN_PASSWORD = 'admin2026';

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
                    image: 'https://images.unsplash.com/photo-1599810694-a5f9a1b2e0b5?w=400&h=300&fit=crop',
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
                    image: 'https://images.unsplash.com/photo-1599810694-a5f9a1b2e0b5?w=400&h=300&fit=crop',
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

let currentEditingCategory = null;
let currentEditingProduct = null;

// Inicialización
function init() {
    const adminLogged = sessionStorage.getItem('adminLogged');
    if (!adminLogged) {
        const password = prompt('Ingresa la contraseña admin:');
        if (password === ADMIN_PASSWORD) {
            sessionStorage.setItem('adminLogged', 'true');
            loadData();
        } else {
            alert('Contraseña incorrecta');
            window.location.href = 'index.html';
        }
    } else {
        loadData();
    }
}

function loadData() {
    renderDashboard();
    renderCategories();
    renderProducts();
    renderHistory();
    updateProductCategorySelect();
}

// Cambiar pestaña
function switchTab(tabName) {
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
    document.getElementById(tabName).classList.add('active');

    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
    event.target.classList.add('active');
}

// Dashboard
function renderDashboard() {
    let totalProducts = 0;
    let availableCount = 0;
    let unavailableCount = 0;

    for (let category in menuData.categories) {
        totalProducts += menuData.categories[category].items.length;
        menuData.categories[category].items.forEach(item => {
            if (item.available) availableCount++;
            else unavailableCount++;
        });
    }

    document.getElementById('totalProducts').textContent = totalProducts;
    document.getElementById('totalCategories').textContent = Object.keys(menuData.categories).length;
    document.getElementById('availableProducts').textContent = availableCount;
    document.getElementById('unavailableProducts').textContent = unavailableCount;

    const chartContainer = document.getElementById('categoryChart');
    chartContainer.innerHTML = '';

    for (let category in menuData.categories) {
        const count = menuData.categories[category].items.length;
        const icon = menuData.categories[category].icon;
        const div = document.createElement('div');
        div.className = 'category-item';
        div.innerHTML = `
            <div class="category-item-name">${icon} ${category}</div>
            <div class="category-item-count">${count}</div>
        `;
        chartContainer.appendChild(div);
    }
}

// Categorías
function renderCategories() {
    const list = document.getElementById('categoriesList');
    list.innerHTML = '';

    for (let category in menuData.categories) {
        const data = menuData.categories[category];
        const div = document.createElement('div');
        div.className = 'list-item';
        div.innerHTML = `
            <div class="list-item-info">
                <h3>${data.icon} ${category}</h3>
                <p>${data.items.length} productos</p>
            </div>
            <div class="list-item-actions">
                <button class="btn-edit" onclick="editCategory('${category}')">Editar</button>
                <button class="btn-delete" onclick="deleteCategory('${category}')">Eliminar</button>
            </div>
        `;
        list.appendChild(div);
    }
}

function openCategoryForm() {
    currentEditingCategory = null;
    document.getElementById('categoryName').value = '';
    document.getElementById('categoryIcon').value = '';
    document.getElementById('categoryModalTitle').textContent = 'Nueva Categoría';
    document.getElementById('categoryModal').classList.add('open');
}

function editCategory(categoryName) {
    currentEditingCategory = categoryName;
    document.getElementById('categoryName').value = categoryName;
    document.getElementById('categoryIcon').value = menuData.categories[categoryName].icon;
    document.getElementById('categoryModalTitle').textContent = `Editar ${categoryName}`;
    document.getElementById('categoryModal').classList.add('open');
}

function saveCategory(e) {
    e.preventDefault();
    const newName = document.getElementById('categoryName').value;
    const icon = document.getElementById('categoryIcon').value;

    if (!newName.trim()) {
        alert('El nombre es requerido');
        return;
    }

    if (currentEditingCategory) {
        // Editar
        if (newName !== currentEditingCategory) {
            menuData.categories[newName] = menuData.categories[currentEditingCategory];
            delete menuData.categories[currentEditingCategory];
        }
        menuData.categories[newName].icon = icon || '📁';
        addVersion(`Categoría actualizada: ${newName}`);
    } else {
        // Crear nueva
        if (menuData.categories[newName]) {
            alert('Esta categoría ya existe');
            return;
        }
        menuData.categories[newName] = {
            icon: icon || '📁',
            items: []
        };
        addVersion(`Categoría creada: ${newName}`);
    }

    saveMenuData();
    closeCategoryForm();
    loadData();
}

function deleteCategory(categoryName) {
    if (confirm(`¿Eliminar la categoría "${categoryName}" y todos sus productos?`)) {
        delete menuData.categories[categoryName];
        addVersion(`Categoría eliminada: ${categoryName}`);
        saveMenuData();
        loadData();
    }
}

function closeCategoryForm() {
    document.getElementById('categoryModal').classList.remove('open');
}

// Productos
function renderProducts() {
    const list = document.getElementById('productsList');
    list.innerHTML = '';

    for (let category in menuData.categories) {
        const items = menuData.categories[category].items;
        if (items.length === 0) continue;

        const categoryTitle = document.createElement('h3');
        categoryTitle.style.marginTop = '30px';
        categoryTitle.style.marginBottom = '15px';
        categoryTitle.textContent = `${menuData.categories[category].icon} ${category}`;
        list.appendChild(categoryTitle);

        items.forEach(item => {
            const div = document.createElement('div');
            div.className = 'list-item';
            div.innerHTML = `
                <div class="list-item-info">
                    <h3>${item.name}</h3>
                    <p>$${item.price.toFixed(2)} - ${item.available ? '✓ Disponible' : '✗ Agotado'}</p>
                </div>
                <div class="list-item-actions">
                    <button class="btn-edit" onclick="editProduct(${item.id})">Editar</button>
                    <button class="btn-delete" onclick="deleteProduct(${item.id})">Eliminar</button>
                </div>
            `;
            list.appendChild(div);
        });
    }
}

function updateProductCategorySelect() {
    const select = document.getElementById('productCategory');
    select.innerHTML = '<option value="">Selecciona una categoría</option>';
    for (let category in menuData.categories) {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = category;
        select.appendChild(option);
    }
}

function openProductForm() {
    currentEditingProduct = null;
    document.getElementById('productId').value = '';
    document.getElementById('productName').value = '';
    document.getElementById('productCategory').value = '';
    document.getElementById('productPrice').value = '';
    document.getElementById('productDescription').value = '';
    document.getElementById('productImage').value = '';
    document.getElementById('productAllergens').value = '';
    document.getElementById('productAvailable').checked = true;
    document.getElementById('productModalTitle').textContent = 'Nuevo Producto';
    document.getElementById('productModal').classList.add('open');
}

function editProduct(productId) {
    let item = null;
    let categoryName = null;

    for (let category in menuData.categories) {
        const found = menuData.categories[category].items.find(i => i.id === productId);
        if (found) {
            item = found;
            categoryName = category;
            break;
        }
    }

    if (!item) return;

    currentEditingProduct = { categoryName, item };
    document.getElementById('productId').value = item.id;
    document.getElementById('productName').value = item.name;
    document.getElementById('productCategory').value = categoryName;
    document.getElementById('productPrice').value = item.price;
    document.getElementById('productDescription').value = item.description;
    document.getElementById('productImage').value = item.image;
    document.getElementById('productAllergens').value = item.allergens;
    document.getElementById('productAvailable').checked = item.available;
    document.getElementById('productModalTitle').textContent = `Editar ${item.name}`;
    document.getElementById('productModal').classList.add('open');
}

function saveProduct(e) {
    e.preventDefault();

    const name = document.getElementById('productName').value;
    const category = document.getElementById('productCategory').value;
    const price = parseFloat(document.getElementById('productPrice').value);
    const description = document.getElementById('productDescription').value;
    const image = document.getElementById('productImage').value;
    const allergens = document.getElementById('productAllergens').value || 'Sin alérgenos';
    const available = document.getElementById('productAvailable').checked;

    if (!name || !category || !price || !description || !image) {
        alert('Todos los campos son requeridos');
        return;
    }

    if (currentEditingProduct) {
        // Editar
        const item = currentEditingProduct.item;
        if (currentEditingProduct.categoryName !== category) {
            // Cambió de categoría
            menuData.categories[currentEditingProduct.categoryName].items = 
                menuData.categories[currentEditingProduct.categoryName].items.filter(i => i.id !== item.id);
        }
        item.name = name;
        item.price = price;
        item.description = description;
        item.image = image;
        item.allergens = allergens;
        item.available = available;
        menuData.categories[category].items.push(item);
        addVersion(`Producto actualizado: ${name}`);
    } else {
        // Crear nuevo
        const newId = Math.max(0, ...Object.values(menuData.categories)
            .flatMap(c => c.items.map(i => i.id))) + 1;
        menuData.categories[category].items.push({
            id: newId,
            name,
            price,
            description,
            image,
            allergens,
            available
        });
        addVersion(`Producto creado: ${name}`);
    }

    saveMenuData();
    closeProductForm();
    loadData();
}

function deleteProduct(productId) {
    for (let category in menuData.categories) {
        const item = menuData.categories[category].items.find(i => i.id === productId);
        if (item) {
            menuData.categories[category].items = 
                menuData.categories[category].items.filter(i => i.id !== productId);
            addVersion(`Producto eliminado: ${item.name}`);
            saveMenuData();
            loadData();
            return;
        }
    }
}

function closeProductForm() {
    document.getElementById('productModal').classList.remove('open');
}

// Historial
function renderHistory() {
    const list = document.getElementById('historyList');
    list.innerHTML = '';

    if (menuData.versions.length === 0) {
        list.innerHTML = '<p style="color: #999;">Sin cambios registrados</p>';
        return;
    }

    menuData.versions.reverse().forEach(version => {
        const div = document.createElement('div');
        div.className = 'history-item';
        const date = new Date(version.timestamp);
        div.innerHTML = `
            <div class="history-time">${date.toLocaleString()}</div>
            <div class="history-change">${version.changes}</div>
        `;
        list.appendChild(div);
    });
}

function addVersion(changes) {
    menuData.versions.push({
        timestamp: new Date().toISOString(),
        changes
    });
}

// Configuración
function changePassword() {
    const current = document.getElementById('currentPassword').value;
    const newPass = document.getElementById('newPassword').value;
    const confirm = document.getElementById('confirmPassword').value;

    if (current !== ADMIN_PASSWORD) {
        alert('Contraseña actual incorrecta');
        return;
    }

    if (!newPass || newPass !== confirm) {
        alert('Las contraseñas no coinciden');
        return;
    }

    alert('Para cambiar la contraseña, edita la constante ADMIN_PASSWORD en admin.js');
}

function exportMenu() {
    const dataStr = JSON.stringify(menuData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `menu-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
}

function importMenu() {
    document.getElementById('importFile').click();
}

function loadMenuFile(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const imported = JSON.parse(e.target.result);
            if (!imported.categories) throw new Error('Formato inválido');
            menuData = imported;
            saveMenuData();
            loadData();
            alert('Menú importado correctamente');
        } catch (error) {
            alert('Error al importar: ' + error.message);
        }
    };
    reader.readAsText(file);
}

function resetMenu() {
    if (confirm('⚠️ Esto eliminará TODOS los cambios. ¿Estás seguro?')) {
        if (confirm('Esta acción no se puede deshacer. ¿Continuar?')) {
            menuData = {
                categories: {
                    'Entradas': {
                        icon: '🥒',
                        items: []
                    },
                    'Platos Fuertes': {
                        icon: '🍽️',
                        items: []
                    },
                    'Bebidas': {
                        icon: '🥤',
                        items: []
                    }
                },
                versions: []
            };
            addVersion('Menú reseteado');
            saveMenuData();
            loadData();
            alert('Menú reseteado');
        }
    }
}

// Guardar datos
function saveMenuData() {
    localStorage.setItem('menuData', JSON.stringify(menuData));
}

// Toggle sidebar mobile
function toggleSidebar() {
    document.querySelector('.sidebar').classList.toggle('open');
}

// Logout
function logout() {
    sessionStorage.removeItem('adminLogged');
    window.location.href = 'index.html';
}

// Cerrar modal al hacer click afuera
document.addEventListener('click', (e) => {
    const categoryModal = document.getElementById('categoryModal');
    const productModal = document.getElementById('productModal');
    if (e.target === categoryModal) categoryModal.classList.remove('open');
    if (e.target === productModal) productModal.classList.remove('open');
});

// Iniciar
init();