const express = require("express");
const path = require("path");
const app = express();

const products = [
  { id: 1, name: "Laptop", category: "Electronics", price: 45000, inStock: true },
  { id: 2, name: "Smartphone", category: "Electronics", price: 25000, inStock: true },
  { id: 3, name: "Headphones", category: "Accessories", price: 2000, inStock: false },
  { id: 4, name: "Office Chair", category: "Furniture", price: 7000, inStock: true },
  { id: 5, name: "Keyboard", category: "Accessories", price: 1500, inStock: false }
];

app.use(express.static(path.join(__dirname, "public")));

app.get("/products", (req, res) => {
  res.json(products);
});

app.get("/products/categories", (req, res) => {
  const uniqueCategories = [...new Set(products.map(p => p.category))];
  res.json({ categories: uniqueCategories });
});

app.get("/products/instock", (req, res) => {
  const inStockProducts = products.filter(p => p.inStock === true);
  res.json(inStockProducts);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
