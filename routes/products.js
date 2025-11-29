const express = require('express');
const router = express.Router();
const { getProducts, createProduct } = require('../controllers/productController');

// test route
router.get('/test', (req, res) => {
    res.send("Products API Working!");
});

// GET all products
router.get('/', getProducts);

// POST new product
router.post('/', createProduct);

module.exports = router;
