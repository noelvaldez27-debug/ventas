# 🛍️ Sistema de Ventas - Tienda de Ropa

Sistema completo de e-commerce para tienda de ropa, inspirado en Tottus, con funcionalidades de cliente y administrador.

## ✨ Características

### Para Clientes
- 🔐 Registro e inicio de sesión
- 👕 Catálogo de productos con filtros por categoría
- 🔍 Búsqueda de productos
- 🛒 Carrito de compras
- 💳 Proceso de checkout
- 📦 Historial de pedidos

### Para Administradores
- 📊 Panel de administración
- ➕ Agregar productos
- ✏️ Editar productos existentes
- 🗑️ Eliminar productos
- 📈 Gestión de inventario
- 📋 Gestión de pedidos
- 🔄 Actualizar estado de pedidos

## 🛠️ Tecnologías Utilizadas

### Backend
- Node.js
- Express.js
- SQLite (Base de datos)
- JWT (Autenticación)
- bcryptjs (Encriptación de contraseñas)

### Frontend
- React
- Vite
- React Router
- Axios
- CSS3

## 📋 Requisitos Previos

- Node.js (versión 14 o superior)
- npm o yarn

## 🚀 Instalación y Configuración

### 1. Clonar el repositorio (si aplica)
```bash
git clone <url-del-repositorio>
cd ventas
```

### 2. Configurar el Backend

```bash
# Navegar a la carpeta backend
cd backend

# Instalar dependencias
npm install

# Iniciar el servidor
npm start
```

El backend estará corriendo en `http://localhost:5000`

### 3. Configurar el Frontend

```bash
# Abrir una nueva terminal y navegar a la carpeta frontend
cd frontend

# Instalar dependencias
npm install

# Iniciar el servidor de desarrollo
npm run dev
```

El frontend estará corriendo en `http://localhost:5173`

## 👤 Credenciales de Prueba

### Administrador
- **Usuario:** admin
- **Contraseña:** admin123

### Cliente
- **Usuario:** cliente
- **Contraseña:** cliente123

También puedes crear una cuenta nueva usando el formulario de registro.

## 📁 Estructura del Proyecto

```
ventas/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── productController.js
│   │   │   ├── cartController.js
│   │   │   └── orderController.js
│   │   ├── middleware/
│   │   │   └── auth.js
│   │   ├── routes/
│   │   │   ├── auth.js
│   │   │   ├── products.js
│   │   │   ├── cart.js
│   │   │   └── orders.js
│   │   └── server.js
│   ├── database/
│   │   └── store.db
│   ├── package.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Home.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── Orders.jsx
│   │   │   └── AdminDashboard.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── styles/
│   │   │   ├── Login.css
│   │   │   ├── Home.css
│   │   │   ├── Cart.css
│   │   │   ├── Orders.css
│   │   │   └── AdminDashboard.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
└── README.md
```

## 🔌 Endpoints de la API

### Autenticación
- `POST /api/auth/login` - Iniciar sesión
- `POST /api/auth/register` - Registrar nuevo usuario
- `GET /api/auth/profile` - Obtener perfil del usuario

### Productos
- `GET /api/products` - Listar productos
- `GET /api/products/categories` - Listar categorías
- `GET /api/products/:id` - Obtener producto por ID
- `POST /api/products` - Crear producto (Admin)
- `PUT /api/products/:id` - Actualizar producto (Admin)
- `DELETE /api/products/:id` - Eliminar producto (Admin)

### Carrito
- `GET /api/cart` - Obtener carrito
- `POST /api/cart` - Agregar al carrito
- `PUT /api/cart/:id` - Actualizar cantidad
- `DELETE /api/cart/:id` - Eliminar del carrito

### Pedidos
- `GET /api/orders` - Listar pedidos del usuario
- `GET /api/orders/all` - Listar todos los pedidos (Admin)
- `GET /api/orders/:id` - Obtener pedido por ID
- `POST /api/orders` - Crear pedido
- `PUT /api/orders/:id/status` - Actualizar estado (Admin)

## 💡 Uso del Sistema

### Como Cliente:
1. Registra una cuenta o inicia sesión
2. Explora el catálogo de productos
3. Filtra por categorías o usa el buscador
4. Agrega productos al carrito
5. Revisa tu carrito y procede al checkout
6. Ingresa tu dirección de envío
7. Confirma tu pedido
8. Revisa el estado de tus pedidos

### Como Administrador:
1. Inicia sesión con credenciales de administrador
2. Accede al panel de administración
3. Gestiona productos:
   - Agregar nuevos productos
   - Editar información de productos
   - Actualizar stock
   - Eliminar productos
4. Gestiona pedidos:
   - Ver todos los pedidos
   - Actualizar estado de pedidos

## 🎨 Características de Diseño

- Diseño responsive (móvil, tablet, desktop)
- Interfaz moderna inspirada en Tottus
- Gradientes atractivos
- Animaciones suaves
- Feedback visual para acciones del usuario

## 🔒 Seguridad

- Contraseñas encriptadas con bcrypt
- Autenticación basada en JWT
- Rutas protegidas en frontend y backend
- Validación de roles (admin/cliente)
- Middleware de autenticación

## 📝 Notas Adicionales

- La base de datos SQLite se crea automáticamente al iniciar el backend
- El backend incluye 10 productos de ejemplo pre-cargados
- Los tokens JWT tienen una validez de 24 horas
- Las imágenes de productos usan placeholders (puedes reemplazarlas con URLs reales)

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:
1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia ISC.

## 👨‍💻 Desarrollo

Para desarrollo:

```bash
# Backend con nodemon
cd backend
npm run dev

# Frontend con hot reload
cd frontend
npm run dev
```

## 🐛 Solución de Problemas

### El backend no inicia:
- Verifica que el puerto 5000 esté libre
- Asegúrate de haber instalado las dependencias con `npm install`

### El frontend no se conecta al backend:
- Verifica que el backend esté corriendo en `http://localhost:5000`
- Revisa la configuración de CORS en el backend

### Problemas con la base de datos:
- La base de datos se crea automáticamente en `backend/database/store.db`
- Si hay problemas, puedes eliminar el archivo y reiniciar el backend

## 📞 Soporte

Para reportar bugs o solicitar nuevas características, por favor abre un issue en el repositorio.

---

¡Disfruta de tu sistema de ventas! 🎉
