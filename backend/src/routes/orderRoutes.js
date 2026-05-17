const express = require('express');
const router = express.Router();
const { verifyToken } = require('../middleware/auth');
const { createOrder, getMyOrders } = require('../controllers/orderController');

// All order routes are protected by verifyToken
router.use(verifyToken);

router.post('/', createOrder);
router.get('/my-orders', getMyOrders);

module.exports = router;
