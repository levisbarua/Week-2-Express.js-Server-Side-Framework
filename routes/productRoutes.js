const express = require('express');
const router = express.Router();

// Sample in-memory product list
let products = [
  { id: 1, name: "Laptop", description: "Powerful machine", price: 1000, category: "Electronics", inStock: true },
  { id: 2, name: "Shoes", description: "Running shoes", price: 80, category: "Fashion", inStock: true },
  { id: 3, name: "Book", description: "Learning Express.js", price: 20, category: "Education", inStock: true },
  { id: 4, name: "Headphones", description: "Noise-cancelling", price: 200, category: "Electronics", inStock: false },
  { id: 5, name: "T-shirt", description: "Cotton wear", price: 25, category: "Fashion", inStock: true }
];

// ✅ GET all products (with filtering, pagination, and search)
router.get('/', (req, res) => {
  let { category, search, limit, page } = req.query;
  let results = [...products];

  // Filter by category
  if (category) {
    results = results.filter(p => p.category.toLowerCase() === category.toLowerCase());
  }

  // Search by name
  if (search) {
    results = results.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
  }

  // Pagination
  limit = parseInt(limit) || 2;  // default 2 per page
  page = parseInt(page) || 1;
  const start = (page - 1) * limit;
  const end = start + limit;

  const paginatedResults = results.slice(start, end);

  res.json({
    page,
    limit,
    total: results.length,
    products: paginatedResults
  });
});

// ✅ GET product by ID
router.get('/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json(product);
});

// ✅ POST create new product
router.post('/', (req, res) => {
  const { name, description, price, category, inStock } = req.body;
  const newProduct = {
    id: products.length + 1,
    name,
    description,
    price,
    category,
    inStock
  };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

// ✅ PUT update product
router.put('/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) return res.status(404).json({ message: "Product not found" });

  const { name, description, price, category, inStock } = req.body;
  product.name = name ?? product.name;
  product.description = description ?? product.description;
  product.price = price ?? product.price;
  product.category = category ?? product.category;
  product.inStock = inStock ?? product.inStock;

  res.json(product);
});

// ✅ DELETE product
router.delete('/:id', (req, res) => {
  const index = products.findIndex(p => p.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: "Product not found" });
  products.splice(index, 1);
  res.json({ message: "Product deleted successfully" });
});

// ✅ GET product statistics
router.get('/stats/all', (req, res) => {
  const stats = {};
  products.forEach(p => {
    stats[p.category] = (stats[p.category] || 0) + 1;
  });
  res.json(stats);
});

module.exports = router;
