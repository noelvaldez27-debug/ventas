const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const bcrypt = require('bcryptjs');

const dbPath = path.join(__dirname, '../../database/store.db');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error al conectar con la base de datos:', err);
  } else {
    console.log('Conectado a la base de datos SQLite');
    initializeDatabase();
  }
});

function initializeDatabase() {
  db.serialize(() => {
    // Tabla de usuarios
    db.run(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        role TEXT NOT NULL CHECK(role IN ('cliente', 'admin')),
        full_name TEXT,
        address TEXT,
        phone TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Tabla de productos
    db.run(`
      CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        description TEXT,
        price REAL NOT NULL,
        category TEXT NOT NULL,
        size TEXT,
        color TEXT,
        stock INTEGER NOT NULL DEFAULT 0,
        image_url TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Tabla de carrito
    db.run(`
      CREATE TABLE IF NOT EXISTS cart (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        product_id INTEGER NOT NULL,
        quantity INTEGER NOT NULL DEFAULT 1,
        size TEXT,
        color TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id),
        FOREIGN KEY (product_id) REFERENCES products(id)
      )
    `);

    // Tabla de pedidos
    db.run(`
      CREATE TABLE IF NOT EXISTS orders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        total REAL NOT NULL,
        status TEXT NOT NULL DEFAULT 'pendiente',
        shipping_address TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id)
      )
    `);

    // Tabla de detalles de pedidos
    db.run(`
      CREATE TABLE IF NOT EXISTS order_items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        order_id INTEGER NOT NULL,
        product_id INTEGER NOT NULL,
        quantity INTEGER NOT NULL,
        price REAL NOT NULL,
        size TEXT,
        color TEXT,
        FOREIGN KEY (order_id) REFERENCES orders(id),
        FOREIGN KEY (product_id) REFERENCES products(id)
      )
    `);

    // Crear usuarios por defecto si no existen
    const adminPassword = bcrypt.hashSync('admin123', 10);
    const clientPassword = bcrypt.hashSync('cliente123', 10);

    db.run(`
      INSERT OR IGNORE INTO users (username, email, password, role, full_name)
      VALUES ('admin', 'admin@tiendaropa.com', ?, 'admin', 'Administrador')
    `, [adminPassword]);

    db.run(`
      INSERT OR IGNORE INTO users (username, email, password, role, full_name)
      VALUES ('cliente', 'cliente@example.com', ?, 'cliente', 'Cliente Demo')
    `, [clientPassword]);

    // Insertar productos de ejemplo
    const products = [
      ['Camiseta Básica Blanca', 'Camiseta de algodón 100% blanca', 29.90, 'Camisetas', 'M', 'Blanco', 50, 'https://via.placeholder.com/300x400?text=Camiseta+Blanca'],
      ['Jean Slim Fit Azul', 'Jean de mezclilla ajustado color azul', 89.90, 'Pantalones', '32', 'Azul', 30, 'https://via.placeholder.com/300x400?text=Jean+Azul'],
      ['Polo Deportivo Negro', 'Polo deportivo de tela dry-fit', 39.90, 'Camisetas', 'L', 'Negro', 40, 'https://via.placeholder.com/300x400?text=Polo+Negro'],
      ['Vestido Floral Verano', 'Vestido ligero con estampado floral', 79.90, 'Vestidos', 'S', 'Multicolor', 25, 'https://via.placeholder.com/300x400?text=Vestido+Floral'],
      ['Chaqueta Denim', 'Chaqueta de mezclilla clásica', 119.90, 'Chaquetas', 'M', 'Azul', 20, 'https://via.placeholder.com/300x400?text=Chaqueta+Denim'],
      ['Short Deportivo', 'Short para actividades deportivas', 34.90, 'Shorts', 'L', 'Gris', 45, 'https://via.placeholder.com/300x400?text=Short+Deportivo'],
      ['Blusa Elegante Roja', 'Blusa elegante para ocasiones especiales', 59.90, 'Blusas', 'M', 'Rojo', 35, 'https://via.placeholder.com/300x400?text=Blusa+Roja'],
      ['Pantalón Casual Beige', 'Pantalón casual de corte recto', 69.90, 'Pantalones', '30', 'Beige', 28, 'https://via.placeholder.com/300x400?text=Pantalon+Beige'],
      ['Sudadera con Capucha', 'Sudadera cómoda con capucha', 79.90, 'Sudaderas', 'XL', 'Negro', 33, 'https://via.placeholder.com/300x400?text=Sudadera'],
      ['Falda Plisada', 'Falda plisada de tela ligera', 49.90, 'Faldas', 'S', 'Rosa', 22, 'https://via.placeholder.com/300x400?text=Falda+Plisada']
    ];

    const insertProduct = db.prepare(`
      INSERT OR IGNORE INTO products (name, description, price, category, size, color, stock, image_url)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    products.forEach(product => {
      insertProduct.run(product);
    });

    insertProduct.finalize();

    console.log('Base de datos inicializada correctamente');
  });
}

module.exports = db;
