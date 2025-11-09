
require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');

const MONGO_URI = process.env.MONGO_URI;
const productRoute = require('./routes/product.route.js');

// instance
const app = express();

// built-in middleware 
app.use(express.json());
app.use(express.urlencoded({ extended: false }));


app.use('/api/products', productRoute);

const main = async () => {
    try {
        const res = await mongoose.connect(MONGO_URI);

        if (!res) throw new Error("DataBase: ", res);

        app.listen(3000, () => {
            console.log(`Connected to DataBase.`);
            console.log(`Server is running on port "http://localhost:${3000}".`);
        });
    } catch (error) {
        console.error(`Connection is Failed: ${error}`);
    }
}

main();