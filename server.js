
require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');

const MONGO_URI = process.env.MONGO_URI;
const Product = require('./models/product.model.js');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.send('This is the response form the backend.');
});


app.get('/api/products', async (req, res) => {
    try {
        const allProducts = await Product.find({})
        res.status(200).json(allProducts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


app.get('/api/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const specificProduct = await Product.findById(id);
        res.status(200).json(specificProduct);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
})


app.post('/api/product', async (req, res) => {
    try {
        const product = await Product.create(req.body);
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


app.put('/api/product/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const targetProduct = await Product.findByIdAndUpdate(id, req.body);
        if (!targetProduct) return res.status(404).json({ message: "Product not found" });

        const updatedProduct = await Product.findById(id);
        res.status(200).json(updatedProduct);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.delete('/api/product/:id', async (req, res) => {
    try {
        const {id} = req.params;
        
        const targetProduct = await Product.findByIdAndDelete(id);

        if(!targetProduct) return res.status(404).json({message: 'Product not found'});

        res.status(200).json({message: 'Product is deleted successfully.'});
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
})

const main = async () => {
    try {
        const res = await mongoose.connect(MONGO_URI);

        if (!res) throw new Error("DataBase: ", res);

        app.listen(3000, () => {
            console.log(`Connected to DataBase.`);
            console.log(`Server is running on port 3000.`);
        });
    } catch (error) {
        console.error(`Connection is Failed: ${error}`);
    }
}

main();