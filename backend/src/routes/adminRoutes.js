const express = require('express');
const router = express.Router();
const { verifyToken, verifyAdmin } = require('../middleware/auth');
const { getAllOrders, updateOrderStatus } = require('../controllers/adminController');

// All admin routes are protected by verifyToken AND verifyAdmin
router.use(verifyToken, verifyAdmin);

router.get('/orders', getAllOrders);
router.patch('/orders/:id/status', updateOrderStatus);

module.exports = router;
