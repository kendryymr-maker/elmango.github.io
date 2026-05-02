# 🥭 El Mango - Menu Manager 🌴

Una aplicación web interactiva y moderna para gestionar el menú de un restaurante con características avanzadas.

## ✨ Características Principales

### 📝 Gestión de Menú
- ✅ Agregar, editar y eliminar platos fácilmente
- ✅ Categorías de platos (Entrada, Principal, Postre, Bebida)
- ✅ Campos editables: nombre, descripción, precio
- ✅ Interfaz intuitiva y responsiva
- ✅ Contador de platos en tiempo real

### 🔍 Búsqueda y Filtrado
- ✅ Buscar platos por nombre o descripción
- ✅ Filtrar por categoría
- ✅ Resultados instantáneos mientras escribes

### 💾 Exportación e Importación
- ✅ Exportar menú como JSON
- ✅ Descargar menú en archivo
- ✅ Importar menús desde JSON
- ✅ Copiar JSON al portapapeles

### 🔐 Sistema de Backups
- ✅ Crear backups automáticos
- ✅ Guardar hasta 10 backups
- ✅ Restaurar desde cualquier backup
- ✅ Ver fecha y cantidad de platos por backup
- ✅ Eliminar backups individuales

### 📱 Código QR
- ✅ Generar códigos QR desde enlaces
- ✅ Descargar QR como imagen PNG
- ✅ Útil para compartir menú digital

### 💾 Almacenamiento Local
- ✅ Los datos se guardan automáticamente en el navegador
- ✅ Persisten incluso después de cerrar la pestaña
- ✅ Sin necesidad de servidor

## 🚀 Cómo Usar

### Instalación Local
1. Clona el repositorio:
   ```bash
   git clone https://github.com/kendryymr-maker/el-mango-menu.git
   cd el-mango-menu
   ```

2. Abre `index.html` en tu navegador

### En Línea
Visita: [El Mango Menu](https://kendryymr-maker.github.io/el-mango-menu/) (cuando esté desplegado en GitHub Pages)

## 📖 Guía de Uso

### Agregar un Plato
1. Haz clic en "➕ Agregar Plato"
2. Completa: nombre, descripción, precio y categoría
3. Los cambios se guardan automáticamente

### Editar un Plato
1. Modifica cualquier campo en la tarjeta del plato
2. El cambio se guarda al perder el foco

### Eliminar un Plato
1. Haz clic en "❌ Eliminar"
2. Confirma la acción

### Buscar Platos
1. Escribe en el campo "🔍 Buscar plato..."
2. Los resultados se actualizan en tiempo real

### Filtrar por Categoría
1. Selecciona una categoría en el dropdown
2. Combina con búsqueda para más precisión

### Exportar Menú
1. Haz clic en "📥 Exportar JSON"
2. Puedes copiar al portapapeles o descargar como archivo

### Importar Menú
1. Haz clic en "📤 Importar JSON"
2. Pega el JSON en el texto área
3. Confirma la importación

### Crear Backup
1. Haz clic en "💾 Backup"
2. Haz clic en "🆕 Crear Backup"
3. Se guardará automáticamente

### Restaurar desde Backup
1. Abre "💾 Backup"
2. Haz clic en "↩️ Restaurar" en el backup deseado
3. Confirma la acción

### Generar QR
1. Ingresa un enlace en el campo QR
2. Haz clic en "Generar QR"
3. Puedes descargar la imagen

## 🎨 Diseño y Tecnología

### Stack Tecnológico
- **HTML5** - Estructura
- **CSS3** - Estilos con gradientes y animaciones
- **JavaScript Vanilla** - Lógica sin dependencias
- **localStorage** - Almacenamiento local
- **QRCode.js** - Generación de códigos QR

### Características de Diseño
- 🎨 Gradientes modernos
- 📱 Diseño completamente responsive
- ⚡ Animaciones suaves
- 🎯 Interfaz intuitiva
- ♿ Accesibilidad mejorada

## 📁 Estructura del Proyecto

```
el-mango-menu/
├── index.html      # Archivo principal HTML
├── styles.css      # Estilos CSS
├── app.js          # Lógica JavaScript
├── README.md       # Este archivo
└── .gitignore      # Archivos ignorados por Git
```

## 📊 Estructura de Datos

### Objeto Plato
```json
{
  "nombre": "Pollo Tropical",
  "desc": "Con salsa de mango y verduras frescas",
  "precio": "$12",
  "categoria": "Principal"
}
```

### Almacenamiento localStorage
- `menu` - Array con todos los platos
- `backups` - Array con backups guardados

## 🌐 Despliegue en GitHub Pages

Esta aplicación está optimizada para desplegarse en GitHub Pages:

1. Ve a Settings → Pages
2. Selecciona "Deploy from a branch"
3. Elige rama `main` y directorio `/root`
4. Tu sitio estará disponible en: `https://kendryymr-maker.github.io/el-mango-menu/`

## 💡 Casos de Uso

- 🍽️ Gestión de menú para restaurantes
- 🏪 Control de productos para tiendas
- 📋 Inventario de servicios
- 🍱 Menú digital compartible
- 📊 Organización de ofertas

## 🛠️ Mejoras Futuras

- [ ] Integración con base de datos
- [ ] Autenticación de usuarios
- [ ] Imágenes de platos
- [ ] Historial de cambios
- [ ] Sincronización en la nube
- [ ] Tema oscuro
- [ ] Multi-idioma
- [ ] Exportación a PDF

## 📄 Licencia

Este proyecto está bajo licencia MIT. Siéntete libre de usarlo y modificarlo.

## 👥 Contribuciones

Las contribuciones son bienvenidas. Por favor:
1. Fork el proyecto
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

## 📧 Contacto

Desarrollado por [@kendryymr-maker](https://github.com/kendryymr-maker)

---

**¡Gracias por usar El Mango! 🍍**