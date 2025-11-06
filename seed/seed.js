
// Seed script to insert example nested documents
const mongoose = require('mongoose');
const Product = require('../models/product');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/ecom_catalog';
mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Connected for seeding'))
  .catch(err => console.error(err));

async function seed(){
  await Product.deleteMany({});
  const products = [
    {
      name: 'Classic T-Shirt',
      description: 'Soft cotton t-shirt',
      category: { name: 'Apparel' },
      tags: ['clothing','tshirt','casual'],
      attributes: { brand: 'Acme', material: 'cotton' },
      variants: [
        { sku: 'TS-RED-M', attributes: { color: 'red', size: 'M' }, price: 14.99, stock: 25 },
        { sku: 'TS-BLU-L', attributes: { color: 'blue', size: 'L' }, price: 15.99, stock: 10 }
      ],
      reviews: [
        { user: 'alice', rating: 5, comment: 'Great fit!' },
        { user: 'bob', rating: 4, comment: 'Good quality.' }
      ]
    },
    {
      name: 'Wireless Headphones',
      description: 'Noise-cancelling over-ear headphones',
      category: { name: 'Electronics' },
      tags: ['audio','headphones','wireless'],
      attributes: { brand: 'SoundMax', batteryLife: '30h' },
      variants: [
        { sku: 'WH-STD', attributes: { color: 'black' }, price: 79.99, stock: 50 }
      ],
      reviews: [
        { user: 'carol', rating: 5, comment: 'Excellent sound.' }
      ]
    }
  ];

  await Product.insertMany(products);
  console.log('Seeded', products.length, 'products');
  mongoose.disconnect();
}

seed().catch(err => { console.error(err); mongoose.disconnect(); });
