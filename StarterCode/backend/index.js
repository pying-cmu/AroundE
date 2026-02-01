const express = require('express');
const cors = require('cors');

require('dotenv').config();
const app = express();
const PORT = process.env.PORT;
console.log('Client Origin:', process.env.CLIENT_ORIGIN);
app.use(express.json());
app.use(cors({
  origin: process.env.CLIENT_ORIGIN,
  methods: ['GET', 'DELETE'],
}));
//implement the CORS config

//products array
let products = [
  { id: 1, name: 'Product 1', description: 'description 1', price: 100, imageUrl: '' },
  { id: 2, name: 'Product 2', description: 'description 2', price: 200, imageUrl: '' },
  { id: 3, name: 'Product 3', description: 'description 3', price: 300, imageUrl: '' },
  { id: 4, name: 'Product 4', description: 'description 4', price: 150, imageUrl: '' },
  { id: 5, name: 'Product 5', description: 'description 5', price: 500, imageUrl: '' },
  { id: 6, name: 'Product 6', description: 'description 6', price: 50, imageUrl: '' },
];

//function to generate a url for getting a random image from picsum
const fetchImageUrl = () => {
  return `https://picsum.photos/200/200?random=${Math.floor(Math.random() * 1000)}`;
};
products.forEach(product => {
  product.imageUrl = fetchImageUrl();
});
//implement the get api for getting products
app.get('/api/products', (req, res) => {
  res.json({ res: {products: products} , type: 'success'});
});

//implement the delete api for deleting a product by Id
app.delete('/api/products/:id', (req, res) => {
  const { id } = req.params;
  const productIndex = products.findIndex(product => product.id === parseInt(id));
  if (productIndex === -1) {
    res.json({ type: 'error', message: 'Product not found' });
  } else {
    products.splice(productIndex, 1);
    res.json({ type: 'success', message: 'Product deleted successfully' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
