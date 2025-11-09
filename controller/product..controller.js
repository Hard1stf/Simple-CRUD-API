
const Product = require('../models/product.model.js');


const getProducts = async (req, res) => {
    try {
        const allProducts = await Product.find({})
        res.status(200).json(allProducts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const specificProduct = await Product.findById(id);
        res.status(200).json(specificProduct);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const postProduct = async (req, res) => {
    try {
        const product = await Product.create(req.body);
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const targetProduct = await Product.findByIdAndUpdate(id, req.body);
        if (!targetProduct) return res.status(404).json({ message: "Product not found" });

        const updatedProduct = await Product.findById(id);
        res.status(200).json(updatedProduct);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const targetProduct = await Product.findByIdAndDelete(id);

        if (!targetProduct) return res.status(404).json({ message: 'Product not found' });

        res.status(200).json({ message: 'Product is deleted successfully.' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getProducts, getProduct, postProduct, updateProduct, deleteProduct };