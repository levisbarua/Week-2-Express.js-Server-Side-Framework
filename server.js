const express = require('express');
const bodyParser = require('body-parser');
const productRoutes = require('./routes/productRoutes');

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json());

// Default route
app.get('/', (req, res) => {
  res.send('Welcome to Week 2 Assignment API');
});

// Use product routes
app.use('/api/products', productRoutes);

// Test route to trigger an error
app.get('/error-test', (req, res, next) => {
  const err = new Error('This is a test error!');
  err.status = 400;
  next(err);
});

// Global error handler (must be after routes)
const errorHandler = require('./middleware/errorHandler');
app.use(errorHandler);


// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
