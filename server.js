
require('dotenv').config();
const express  = require('express');
const mongoose = require('mongoose');
const cors     = require('cors');
const Product  = require('./models/Product');

console.log("Resolved path:", require.resolve('./models/Product'));
console.log("Type:", typeof Product);
console.log("Value:", Product);

const app = express();
app.use(express.json());
app.use(cors());
console.log("TYPE OF PRODUCT:", typeof Product);
console.log("PRODUCT VALUE:", Product);
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error(err));

// GET all products, with optional ?category= filter
app.get('/products', async (req, res) => {
  const { category } = req.query;
  const filter = category ? { category } : {};
  const products = await Product.find(filter);
  res.json(products);
});

// GET one product by its ID
app.get('/products/:id', async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ error: 'Not found' });
  res.json(product);
});

// POST create a new product
app.post('/products', async (req, res) => {
  const product = new Product(req.body);
  await product.save();
  res.status(201).json(product);
});

app.listen(3001, () => console.log('Products service on port 3001'));