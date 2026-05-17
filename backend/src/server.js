require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();

// 1. STANDARD CORS
app.use(cors({
  origin: [
    'https://my-fuel-assignment.vercel.app', 
    'http://localhost:5173',
    'http://127.0.0.1:5173'
  ],
  credentials: true
}));

// 2. PARSE JSON
app.use(express.json());

// 3. GLOBAL REQUEST LOGGER
app.use((req, res, next) => { 
  console.log(`[INCOMING] ${req.method} ${req.url}`); 
  next(); 
});

// 4. MOUNT ROUTES
app.use('/api/auth', require('./routes/auth'));
app.use('/api/orders', require('./routes/orderRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));

// 5. BASE ROUTE FOR TESTING
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the Fuel Order Management System API' });
});

// 6. ERROR HANDLER
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.status || 500).json({
    message: err.message || 'Internal Server Error',
    ...(process.env.NODE_ENV === 'development' && { error: err.stack }),
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
