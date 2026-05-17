const prisma = require('../config/prisma');

const createOrder = async (req, res, next) => {
  try {
    const { fuelType, quantity, deliveryLocation, preferredDeliveryTime } = req.body;
    const userId = req.user.id;

    // Input validation
    if (!fuelType || !quantity || !deliveryLocation || !preferredDeliveryTime) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    if (typeof quantity !== 'number' || quantity <= 0) {
      return res.status(400).json({ message: 'Quantity must be a positive number' });
    }

    // Parse preferredDeliveryTime
    const deliveryDate = new Date(preferredDeliveryTime);
    if (isNaN(deliveryDate.getTime())) {
      return res.status(400).json({ message: 'Invalid preferredDeliveryTime format' });
    }

    // Create the order
    const newOrder = await prisma.order.create({
      data: {
        userId,
        fuelType,
        quantity,
        deliveryLocation,
        preferredDeliveryTime: deliveryDate,
        status: 'PENDING', // Enforce initial status
      },
    });

    res.status(201).json({
      message: 'Order created successfully',
      order: newOrder,
    });
  } catch (error) {
    next(error);
  }
};

const getMyOrders = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const orders = await prisma.order.findMany({
      where: {
        userId,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    res.status(200).json({
      message: 'Orders retrieved successfully',
      orders,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createOrder,
  getMyOrders,
};
