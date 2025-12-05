const db = require('../config/database');

const getAllProducts = (req, res) => {
  const { category, search } = req.query;
  let query = 'SELECT * FROM products WHERE stock > 0';
  const params = [];

  if (category) {
    query += ' AND category = ?';
    params.push(category);
  }

  if (search) {
    query += ' AND (name LIKE ? OR description LIKE ?)';
    params.push(`%${search}%`, `%${search}%`);
  }

  query += ' ORDER BY created_at DESC';

  db.all(query, params, (err, products) => {
    if (err) {
      return res.status(500).json({ error: 'Error al obtener productos' });
    }
    res.json(products);
  });
};

const getProductById = (req, res) => {
  db.get('SELECT * FROM products WHERE id = ?', [req.params.id], (err, product) => {
    if (err) {
      return res.status(500).json({ error: 'Error al obtener producto' });
    }
    if (!product) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }
    res.json(product);
  });
};

const createProduct = (req, res) => {
  const { name, description, price, category, size, color, stock, image_url } = req.body;

  if (!name || !price || !category) {
    return res.status(400).json({ error: 'Nombre, precio y categoría son requeridos' });
  }

  db.run(
    `INSERT INTO products (name, description, price, category, size, color, stock, image_url)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [name, description, price, category, size, color, stock || 0, image_url],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Error al crear producto' });
      }
      res.status(201).json({
        message: 'Producto creado exitosamente',
        productId: this.lastID
      });
    }
  );
};

const updateProduct = (req, res) => {
  const { name, description, price, category, size, color, stock, image_url } = req.body;
  const { id } = req.params;

  db.run(
    `UPDATE products
     SET name = COALESCE(?, name),
         description = COALESCE(?, description),
         price = COALESCE(?, price),
         category = COALESCE(?, category),
         size = COALESCE(?, size),
         color = COALESCE(?, color),
         stock = COALESCE(?, stock),
         image_url = COALESCE(?, image_url),
         updated_at = CURRENT_TIMESTAMP
     WHERE id = ?`,
    [name, description, price, category, size, color, stock, image_url, id],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Error al actualizar producto' });
      }
      if (this.changes === 0) {
        return res.status(404).json({ error: 'Producto no encontrado' });
      }
      res.json({ message: 'Producto actualizado exitosamente' });
    }
  );
};

const deleteProduct = (req, res) => {
  db.run('DELETE FROM products WHERE id = ?', [req.params.id], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Error al eliminar producto' });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }
    res.json({ message: 'Producto eliminado exitosamente' });
  });
};

const getCategories = (req, res) => {
  db.all('SELECT DISTINCT category FROM products ORDER BY category', (err, categories) => {
    if (err) {
      return res.status(500).json({ error: 'Error al obtener categorías' });
    }
    res.json(categories.map(c => c.category));
  });
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getCategories
};
