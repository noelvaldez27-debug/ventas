const express = require('express');
const router = express.Router();
const {
  createOrder,
  getOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus
} = require('../controllers/orderController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

router.use(authMiddleware);

router.post('/', createOrder);
router.get('/', getOrders);
router.get('/all', adminMiddleware, getAllOrders);
router.get('/:id', getOrderById);
router.put('/:id/status', adminMiddleware, updateOrderStatus);

module.exports = router;
