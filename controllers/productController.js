const { Product }  = require('../models/products');



const addProduct = async (req, res) => {

    try {

        const { productName, price } = req.body;
        const response = await Product.create({ productName, price });
        res.status(201).json({ success: true, message: 'Product created successfully!', details: response });
    }
    catch (err) {

        console.log(err);
        res.status(500).json({ success: false, message: 'Could not create product!', error: err });
    }
};


const getAllProducts = async (req, res) => {

    try {

        const response = await Product.find();
        res.status(201).json({ success: true, message: 'Products fetched successfully!', details: response });
    }
    catch (err) {

        console.log(err);
        res.status(500).json({ success: false, message: 'Could not fetch products!', error: err });
    }

};




const getProductById = async (req, res) => {

    try {

        const { productId } = req.params;
        const response = await Product.findById(productId);
        res.status(201).json({ success: true, message: 'Product fetched successfully!', details: response });
    }
    catch (err) {

        console.log(err);
        res.status(500).json({ success: false, message: 'Could not fetch product!', error: err });
    }

};




const updateProduct = async (req, res) => {

    try {

        const { updatedDetails } = req.body;
        const { productId } = req.params;
        const response = await Product.updateOne({ _id: productId}, updatedDetails);
        res.status(201).json({ success: true, message: 'Product details updated successfully!', details: response });
    }
    catch (err) {

        console.log(err);
        res.status(500).json({ success: false, message: 'Could not update product details!', error: err });
    }

};



const deleteProduct = async (req, res) => {

    try {

        const { productId } = req.params;
        const response = await Product.deleteOne({ _id: productId});
        res.status(201).json({ success: true, message: 'Product deleted successfully!', details: response });
    }
    catch (err) {

        console.log(err);
        res.status(500).json({ success: false, message: 'Could not delete product!', error: err });
    }

};




module.exports = { addProduct, getAllProducts, getProductById, updateProduct, deleteProduct };