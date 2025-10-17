// middleware/auth.js
function authenticate(req, res, next) {
  const apiKey = req.headers['x-api-key'];

  // Replace 'mysecretapikey' with any API key you want
  if (apiKey && apiKey === 'mysecretapikey') {
    next(); // Allow the request
  } else {
    res.status(401).json({ message: 'Unauthorized: Invalid or missing API key' });
  }
}

module.exports = authenticate;
