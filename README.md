# 🚀 Week 2: Express.js Assignment

## 📘 Overview
This project is a RESTful API built using **Express.js** that supports CRUD operations for a `products` resource.  
It includes middleware for logging, validation, and error handling — plus advanced features like filtering, pagination, and search.

---

## ⚙️ Installation & Setup

### 1️⃣ Clone or Download
```bash
git clone <your-repo-url>
cd week2-assignment

2️⃣ Install dependencies
npm install

3️⃣ Start the server
nodemon server.js


The API will start at
👉 http://localhost:3000

🧩 API Endpoints
🔹 Base URL

http://localhost:3000/api/products

🟢 GET /api/products

List all products with pagination, filtering, and search

Query Parameters:

Name	Type	Description	Example
category	string	Filter by category	?category=Electronics
search	string	Search by name	?search=book
limit	number	Items per page	?limit=2
page	number	Page number	?page=2
🟢 GET /api/products/:id

Get a product by ID
Example: /api/products/1

🟢 POST /api/products

Create a new product

Body Example:

{
  "name": "Tablet",
  "description": "Android tablet",
  "price": 250,
  "category": "Electronics",
  "inStock": true
}

🟢 PUT /api/products/:id

Update an existing product

Body Example:

{
  "price": 900,
  "inStock": false
}

🔴 DELETE /api/products/:id

Delete a product by ID

🟣 GET /api/products/stats/all

Get product statistics (count by category)

Response Example:

{
  "Electronics": 2,
  "Fashion": 2,
  "Education": 1
}

⚙️ Middleware Used

body-parser — Parse JSON request bodies

logger.js — Logs method, URL, and timestamp

errorHandler.js — Handles global errors gracefully

authMiddleware.js (optional) — Checks for API key header

🧰 Technologies

Node.js

Express.js

Body-parser

Nodemon (for development)

🧪 Testing

You can test using:

curl (in PowerShell)

Postman

Insomnia

Example:

curl http://localhost:3000/api/products

🧾 Author

Levis Barua
Week 2 Express.js Assignment


---

## 🧩 Step 2: Edit your `.env.example`
Open `.env.example` and add this:
```env
# Example Environment Variables
PORT=3000
API_KEY=12345
