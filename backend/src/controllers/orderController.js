const db = require('../config/database');

const createOrder = (req, res) => {
  const userId = req.user.id;
  const { shipping_address } = req.body;

  if (!shipping_address) {
    return res.status(400).json({ error: 'Dirección de envío es requerida' });
  }

  // Obtener items del carrito
  db.all(
    `SELECT c.*, p.price, p.stock
     FROM cart c
     JOIN products p ON c.product_id = p.id
     WHERE c.user_id = ?`,
    [userId],
    (err, cartItems) => {
      if (err) {
        return res.status(500).json({ error: 'Error al obtener carrito' });
      }

      if (cartItems.length === 0) {
        return res.status(400).json({ error: 'El carrito está vacío' });
      }

      // Verificar stock
      for (const item of cartItems) {
        if (item.stock < item.quantity) {
          return res.status(400).json({
            error: `Stock insuficiente para el producto: ${item.name}`
          });
        }
      }

      const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

      // Crear orden
      db.run(
        'INSERT INTO orders (user_id, total, shipping_address, status) VALUES (?, ?, ?, ?)',
        [userId, total, shipping_address, 'pendiente'],
        function(err) {
          if (err) {
            return res.status(500).json({ error: 'Error al crear orden' });
          }

          const orderId = this.lastID;

          // Insertar items de la orden
          const insertOrderItem = db.prepare(
            'INSERT INTO order_items (order_id, product_id, quantity, price, size, color) VALUES (?, ?, ?, ?, ?, ?)'
          );

          const updateStock = db.prepare('UPDATE products SET stock = stock - ? WHERE id = ?');

          cartItems.forEach(item => {
            insertOrderItem.run(orderId, item.product_id, item.quantity, item.price, item.size, item.color);
            updateStock.run(item.quantity, item.product_id);
          });

          insertOrderItem.finalize();
          updateStock.finalize();

          // Limpiar carrito
          db.run('DELETE FROM cart WHERE user_id = ?', [userId]);

          res.status(201).json({
            message: 'Orden creada exitosamente',
            orderId,
            total: total.toFixed(2)
          });
        }
      );
    }
  );
};

const getOrders = (req, res) => {
  const userId = req.user.id;

  db.all(
    `SELECT o.*, COUNT(oi.id) as item_count
     FROM orders o
     LEFT JOIN order_items oi ON o.id = oi.order_id
     WHERE o.user_id = ?
     GROUP BY o.id
     ORDER BY o.created_at DESC`,
    [userId],
    (err, orders) => {
      if (err) {
        return res.status(500).json({ error: 'Error al obtener órdenes' });
      }
      res.json(orders);
    }
  );
};

const getOrderById = (req, res) => {
  const userId = req.user.id;
  const { id } = req.params;

  db.get('SELECT * FROM orders WHERE id = ? AND user_id = ?', [id, userId], (err, order) => {
    if (err) {
      return res.status(500).json({ error: 'Error al obtener orden' });
    }
    if (!order) {
      return res.status(404).json({ error: 'Orden no encontrada' });
    }

    db.all(
      `SELECT oi.*, p.name, p.image_url
       FROM order_items oi
       JOIN products p ON oi.product_id = p.id
       WHERE oi.order_id = ?`,
      [id],
      (err, items) => {
        if (err) {
          return res.status(500).json({ error: 'Error al obtener items de la orden' });
        }
        res.json({ ...order, items });
      }
    );
  });
};

const getAllOrders = (req, res) => {
  db.all(
    `SELECT o.*, u.username, u.email, COUNT(oi.id) as item_count
     FROM orders o
     JOIN users u ON o.user_id = u.id
     LEFT JOIN order_items oi ON o.id = oi.order_id
     GROUP BY o.id
     ORDER BY o.created_at DESC`,
    (err, orders) => {
      if (err) {
        return res.status(500).json({ error: 'Error al obtener órdenes' });
      }
      res.json(orders);
    }
  );
};

const updateOrderStatus = (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const validStatuses = ['pendiente', 'procesando', 'enviado', 'entregado', 'cancelado'];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({ error: 'Estado inválido' });
  }

  db.run('UPDATE orders SET status = ? WHERE id = ?', [status, id], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Error al actualizar estado de orden' });
    }
    if (this.changes === 0) {
      return res.status(404).json({ error: 'Orden no encontrada' });
    }
    res.json({ message: 'Estado de orden actualizado exitosamente' });
  });
};

module.exports = {
  createOrder,
  getOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus
};
