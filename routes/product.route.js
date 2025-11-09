const express = require('express');
const router = express.Router();
// const Product = require('../models/product.model.js');
const { getProducts, getProduct, updateProduct, deleteProduct, postProduct } = require('../controller/product..controller');


router.get('/', getProducts);
router.get('/:id', getProduct);
router.put('/:id', updateProduct);
router.delete('/:id', deleteProduct);
router.post('/new', postProduct);


module.exports = router;