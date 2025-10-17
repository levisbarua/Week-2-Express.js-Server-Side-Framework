// middleware/validateProduct.js

function validateProduct(req, res, next) {
  const { name, description, price, category, inStock } = req.body;

  if (!name || !description || price == null || !category || inStock == null) {
    return res.status(400).json({ message: 'All fields (name, description, price, category, inStock) are required.' });
  }

  if (typeof price !== 'number') {
    return res.status(400).json({ message: 'Price must be a number.' });
  }

  if (typeof inStock !== 'boolean') {
    return res.status(400).json({ message: 'inStock must be a boolean (true/false).' });
  }

  next(); // Move on if everything is valid
}

module.exports = validateProduct;
