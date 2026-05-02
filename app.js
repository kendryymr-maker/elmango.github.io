// Data Management
let menuData = JSON.parse(localStorage.getItem("menu")) || [
    {nombre: "Pollo Tropical", desc: "Con salsa de mango y verduras frescas", precio: "$12", categoria: "Principal"},
    {nombre: "Ensalada Tropical", desc: "Mango, piña y aguacate", precio: "$8", categoria: "Entrada"}
];

let filteredData = [...menuData];
let backups = JSON.parse(localStorage.getItem("backups")) || [];

// Save to localStorage
function guardar() {
    localStorage.setItem("menu", JSON.stringify(menuData));
    actualizarContador();
}

// Render Menu
function renderMenu(data = menuData) {
    let cont = document.getElementById("menu");
    cont.innerHTML = "";

    if (data.length === 0) {
        cont.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: #999;"><h3>🍽️ No hay platos</h3></div>';
        return;
    }

    data.forEach((item, i) => {
        const originalIndex = menuData.indexOf(item);
        cont.innerHTML += `
        <div class="item">
            <div class="item-header">
                <span class="item-category">${item.categoria || 'General'}</span>
            </div>
            <input type="text" value="${item.nombre}" placeholder="Nombre del plato" onchange="editar(${originalIndex}, 'nombre', this.value)">
            <input type="text" value="${item.desc}" placeholder="Descripción" onchange="editar(${originalIndex}, 'desc', this.value)">
            <input type="text" value="${item.precio}" placeholder="Precio" onchange="editar(${originalIndex}, 'precio', this.value)">
            <select onchange="editar(${originalIndex}, 'categoria', this.value)">
                <option value="Entrada" ${item.categoria === 'Entrada' ? 'selected' : ''}>Entrada</option>
                <option value="Principal" ${item.categoria === 'Principal' ? 'selected' : ''}>Principal</option>
                <option value="Postre" ${item.categoria === 'Postre' ? 'selected' : ''}>Postre</option>
                <option value="Bebida" ${item.categoria === 'Bebida' ? 'selected' : ''}>Bebida</option>
            </select>
            <div class="item-buttons">
                <button class="delete-btn" onclick="eliminar(${originalIndex})">❌ Eliminar</button>
            </div>
        </div>
        `;
    });
}

// Edit Item
function editar(i, campo, valor) {
    menuData[i][campo] = valor;
    guardar();
    filtrarMenu();
}

// Add Item
function agregarItem() {
    menuData.push({nombre:"Nuevo Plato", desc:"Descripción del plato", precio:"$0", categoria:"Principal"});
    guardar();
    renderMenu();
    mostrarNotificacion("✅ Plato agregado");
}

// Delete Item
function eliminar(i) {
    if (menuData.length === 1) {
        mostrarNotificacion("⚠️ Debe haber al menos un plato");
        return;
    }
    if (confirm("¿Eliminar este plato?")) {
        menuData.splice(i, 1);
        guardar();
        renderMenu();
        mostrarNotificacion("❌ Plato eliminado");
    }
}

// Filter Menu
function filtrarMenu() {
    const searchText = document.getElementById("filterInput").value.toLowerCase();
    const categoryFilter = document.getElementById("categoryFilter").value;

    filteredData = menuData.filter(item => {
        const matchSearch = item.nombre.toLowerCase().includes(searchText) || 
                          item.desc.toLowerCase().includes(searchText);
        const matchCategory = !categoryFilter || item.categoria === categoryFilter;
        return matchSearch && matchCategory;
    });

    renderMenu(filteredData);
}

// Update Item Counter
function actualizarContador() {
    document.getElementById("itemCount").textContent = menuData.length;
}

// QR Functions
function generarQR() {
    let text = document.getElementById("qrText").value;
    if (!text.trim()) {
        mostrarNotificacion("⚠️ Ingresa un enlace");
        return;
    }
    document.getElementById("qr").innerHTML = "";
    new QRCode(document.getElementById("qr"), {
        text: text,
        width: 200,
        height: 200
    });
    document.getElementById("downloadQrBtn").style.display = "inline-block";
    mostrarNotificacion("✅ QR generado");
}

function descargarQR() {
    const canvas = document.querySelector("#qr canvas");
    if (canvas) {
        const link = document.createElement("a");
        link.href = canvas.toDataURL();
        link.download = "codigo-qr-el-mango.png";
        link.click();
        mostrarNotificacion("⬇️ QR descargado");
    }
}

// Export/Import Functions
function mostrarExportModal() {
    document.getElementById("exportText").value = JSON.stringify(menuData, null, 2);
    document.getElementById("exportModal").style.display = "block";
}

function cerrarExportModal() {
    document.getElementById("exportModal").style.display = "none";
}

function copiarExport() {
    const textarea = document.getElementById("exportText");
    textarea.select();
    document.execCommand("copy");
    mostrarNotificacion("📋 Copiado al portapapeles");
}

function descargarJSON() {
    const jsonString = JSON.stringify(menuData, null, 2);
    const link = document.createElement("a");
    link.href = "data:application/json;charset=utf-8," + encodeURIComponent(jsonString);
    link.download = "menu-el-mango.json";
    link.click();
    mostrarNotificacion("⬇️ Menú descargado");
}

function mostrarImportModal() {
    document.getElementById("importText").value = "";
    document.getElementById("importModal").style.display = "block";
}

function cerrarImportModal() {
    document.getElementById("importModal").style.display = "none";
}

function importarMenu() {
    try {
        const json = document.getElementById("importText").value;
        const newMenu = JSON.parse(json);
        
        if (!Array.isArray(newMenu)) {
            throw new Error("El formato debe ser un array");
        }
        
        menuData = newMenu;
        guardar();
        renderMenu();
        cerrarImportModal();
        mostrarNotificacion("✅ Menú importado correctamente");
    } catch (error) {
        mostrarNotificacion("❌ Error al importar: " + error.message);
    }
}

// Backup Functions
function mostrarBackupModal() {
    document.getElementById("backupModal").style.display = "block";
    mostrarBackups();
}

function cerrarBackupModal() {
    document.getElementById("backupModal").style.display = "none";
}

function crearBackup() {
    const backup = {
        id: Date.now(),
        fecha: new Date().toLocaleString('es-ES'),
        datos: JSON.parse(JSON.stringify(menuData))
    };
    
    backups.unshift(backup);
    if (backups.length > 10) backups.pop();
    localStorage.setItem("backups", JSON.stringify(backups));
    mostrarBackups();
    mostrarNotificacion("💾 Backup creado");
}

function mostrarBackups() {
    const list = document.getElementById("backupList");
    list.innerHTML = "";
    
    if (backups.length === 0) {
        list.innerHTML = '<p style="text-align: center; color: #999;">No hay backups guardados</p>';
        return;
    }
    
    backups.forEach(backup => {
        list.innerHTML += `
        <div class="backup-item">
            <div>
                <strong>${backup.fecha}</strong>
                <br><small style="color: #999;">${backup.datos.length} platos</small>
            </div>
            <div>
                <button class="backup-restore" onclick="restaurarBackup(${backup.id})">↩️ Restaurar</button>
                <button class="backup-delete" onclick="eliminarBackup(${backup.id})">🗑️</button>
            </div>
        </div>
        `;
    });
}

function restaurarBackup(id) {
    const backup = backups.find(b => b.id === id);
    if (backup && confirm("¿Restaurar este backup? Se reemplazará el menú actual.")) {
        menuData = JSON.parse(JSON.stringify(backup.datos));
        guardar();
        renderMenu();
        cerrarBackupModal();
        mostrarNotificacion("✅ Backup restaurado");
    }
}

function eliminarBackup(id) {
    if (confirm("¿Eliminar este backup?")) {
        backups = backups.filter(b => b.id !== id);
        localStorage.setItem("backups", JSON.stringify(backups));
        mostrarBackups();
        mostrarNotificacion("🗑️ Backup eliminado");
    }
}

// Reset Menu
function resetearMenu() {
    if (confirm("⚠️ ¿SEGURO? Esto eliminará todos los platos y NO se puede deshacer.")) {
        menuData = [
            {nombre: "Pollo Tropical", desc: "Con salsa de mango y verduras frescas", precio: "$12", categoria: "Principal"},
            {nombre: "Ensalada Tropical", desc: "Mango, piña y aguacate", precio: "$8", categoria: "Entrada"}
        ];
        guardar();
        renderMenu();
        mostrarNotificacion("🔄 Menú reseteado");
    }
}

// Notification
function mostrarNotificacion(mensaje) {
    const notif = document.createElement("div");
    notif.className = "notification";
    notif.textContent = mensaje;
    document.body.appendChild(notif);
    
    setTimeout(() => {
        notif.style.animation = "slideInRight 0.3s ease reverse";
        setTimeout(() => notif.remove(), 300);
    }, 3000);
}

// Modal Close on Outside Click
window.onclick = function(event) {
    let importModal = document.getElementById("importModal");
    let exportModal = document.getElementById("exportModal");
    let backupModal = document.getElementById("backupModal");
    
    if (event.target == importModal) importModal.style.display = "none";
    if (event.target == exportModal) exportModal.style.display = "none";
    if (event.target == backupModal) backupModal.style.display = "none";
}

// Initialize
renderMenu();
actualizarContador();