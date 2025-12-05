const db = require('../config/database');

const getCart = (req, res) => {
  const userId = req.user.id;

  db.all(
    `SELECT c.*, p.name, p.price, p.image_url, p.stock
     FROM cart c
     JOIN products p ON c.product_id = p.id
     WHERE c.user_id = ?`,
    [userId],
    (err, items) => {
      if (err) {
        return res.status(500).json({ error: 'Error al obtener carrito' });
      }

      const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

      res.json({
        items,
        total: total.toFixed(2),
        itemCount: items.length
      });
    }
  );
};

const addToCart = (req, res) => {
  const userId = req.user.id;
  const { product_id, quantity, size, color } = req.body;

  if (!product_id || !quantity) {
    return res.status(400).json({ error: 'ID de producto y cantidad son requeridos' });
  }

  // Verificar stock disponible
  db.get('SELECT stock FROM products WHERE id = ?', [product_id], (err, product) => {
    if (err) {
      return res.status(500).json({ error: 'Error al verificar producto' });
    }
    if (!product) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }
    if (product.stock < quantity) {
      return res.status(400).json({ error: 'Stock insuficiente' });
    }

    // Verificar si el producto ya está en el carrito
    db.get(
      'SELECT * FROM cart WHERE user_id = ? AND product_id = ? AND size = ? AND color = ?',
      [userId, product_id, size, color],
      (err, existingItem) => {
        if (err) {
          return res.status(500).json({ error: 'Error al verificar carrito' });
        }

        if (existingItem) {
          // Actualizar cantidad
          db.run(
            'UPDATE cart SET quantity = quantity + ? WHERE id = ?',
            [quantity, existingItem.id],
            function(err) {
              if (err) {
                return res.status(500).json({ error: 'Error al actualizar carrito' });
              }
              res.json({ message: 'Cantidad actualizada en el carrito' });
            }
          );
        } else {
          // Agregar nuevo item
          db.run(
            'INSERT INTO cart (user_id, product_id, quantity, size, color) VALUES (?, ?, ?, ?, ?)',
            [userId, product_id, quantity, size, color],
            function(err) {
              if (err) {
                return res.status(500).json({ error: 'Error al agregar al carrito' });
              }
              res.status(201).json({ message: 'Producto agregado al carrito', cartId: this.lastID });
            }
          );
        }
      }
    );
  });
};

const updateCartItem = (req, res) => {
  const userId = req.user.id;
  const { id } = req.params;
  const { quantity } = req.body;

  if (!quantity || quantity < 1) {
    return res.status(400).json({ error: 'Cantidad inválida' });
  }

  db.run(
    'UPDATE cart SET quantity = ? WHERE id = ? AND user_id = ?',
    [quantity, id, userId],
    function(err) {
      if (err) {
        return res.status(500).json({ error: 'Error al actualizar carrito' });
      }
      if (this.changes === 0) {
        return res.status(404).json({ error: 'Item no encontrado en el carrito' });
      }
      res.json({ message: 'Cantidad actualizada' });
    }
  );
};

const removeFromCart = (req, res) => {
  const userId = req.user.id;
  const { id } = req.params;

  db.run('DELETE FROM cart WHERE id = ? AND user_id = ?', [id, userId], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Error al eliminar del carrito' });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Item no encontrado en el carrito' });
    }
    res.json({ message: 'Producto eliminado del carrito' });
  });
};

const clearCart = (req, res) => {
  const userId = req.user.id;

  db.run('DELETE FROM cart WHERE user_id = ?', [userId], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Error al limpiar carrito' });
    }
    res.json({ message: 'Carrito vaciado exitosamente' });
  });
};

module.exports = {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart
};
