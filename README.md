📦 Product Catalog API
1. Project Description

The Product Catalog API is a simple Node.js and Express-based project that provides product information through three API endpoints. It also includes a frontend HTML page that fetches and displays product details from the API.

Features

View all products
View unique product categories
View only products that are currently in stock
Simple HTML frontend using fetch()

Technologies Used,

Node.js
Express.js
HTML, CSS, JavaScript (Frontend)



2. Project Structure
product-catalog-api/
│
├── server.js
├── package.json
├── README.md
├── .gitignore
│
└── public/
    └── index.html


3. API Documentation

1) GET /products

URL: /products
Method: GET
Description: Returns all products available in the system.

Sample Response:

[
  {
    "id": 1,
    "name": "Laptop",
    "category": "Electronics",
    "price": 45000,
    "inStock": true
  }
]

2) GET /products/categories

URL: /products/categories
Method: GET
Description: Returns unique product categories extracted from the product list.

Sample Response:

{
  "categories": ["Electronics", "Accessories", "Furniture"]
}

3) GET /products/instock

URL: /products/instock
Method: GET
Description: Returns only the products that have inStock: true.

Sample Response:

[
  {
    "id": 1,
    "name": "Laptop",
    "category": "Electronics",
    "price": 45000,
    "inStock": true
  }
]

4. Installation & Setup Instructions

Step 1 — Clone the Repository
git clone https://github.com/<your-username>/product-catalog-api.git

Step 2 — Navigate into the project
cd product-catalog-api

Step 3 — Install Dependencies
npm install

Step 4 — Start the Server
node server.js

Step 5 — Access the API & Frontend
Feature	URL
Frontend Page	http://localhost:3000

All Products	http://localhost:3000/products

Product Categories	http://localhost:3000/products/categories

In-Stock Products	http://localhost:3000/products/instock
5. GitHub Repository Link

 Add your repo link here:
https://github.com/<your-username>/product-catalog-api

6. Author Information

Name: Fayd Muhammed