
# E-commerce Catalog with Nested Document Structure (MongoDB)

This sample project demonstrates an e-commerce product catalog modeled with nested MongoDB documents using Mongoose (Node.js). It includes:

- `models/product.js` — Mongoose schemas (Product, Variant, Review, Category reference)
- `server.js` — Minimal Express server with CRUD routes for products
- `seed/seed.js` — A script that inserts example nested documents into MongoDB
- `data/sample_products.json` — Example documents you can import into MongoDB
- `queries.md` — Example MongoDB queries to explore nested document functionality

## How to use
1. `npm install` to install dependencies (mongoose, express, body-parser).
2. Update `server.js` with your MongoDB connection URI.
3. Run `node seed/seed.js` to insert sample data.
4. Run `node server.js` and use the provided endpoints to CRUD products.

End.
