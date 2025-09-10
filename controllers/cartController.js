// const { getDB } = require('../utils/db');
const { User } = require('../models/users');
// const userController = require('./userController');
const mongoose = require('mongoose');


const addToCart = async (req, res) => {

    try {

        const { userId, productId } = req.body;
        const response = await updateCart(userId, productId);
        res.status(200).json({ success: true, message: 'Item added to cart successfully!', details: response });
    }
    catch (err) {

        console.log(err);
        res.status(500).json({ success: false, message: 'Failed to add item to cart!', error: err });
    }
};


const updateCart = async (userId, productId) => {

    try {

        const userDetails = await User.findById(userId).select('cart').populate({ path: 'cart.productId' });
        console.log(userDetails);
        const productIndex = userDetails.cart.findIndex(product => product && product.productId.equals(new mongoose.Types.ObjectId(productId)))
        // console.log(userDetails.cart[0].productId.equals(new ObjectId(productId)));

        if (productIndex > -1) {

            userDetails.cart[productIndex].quantity++;

        }
        else {

            userDetails.cart.push({ productId: new mongoose.Types.ObjectId(productId), quantity: 1 });

        }

        return await userDetails.save();

    }

    catch (err) {

        console.log(err);
        return err;
    }
};


const deleteFromCart = async (req, res) => {

    try {

        const { userId, productId } = req.body;
        const response = await removeItem(userId, productId);
        res.status(200).json({ success: true, message: 'Product deleted from cart!', details: response });
    }
    catch (err) {

        console.log(err);
        res.status(500).json({ success: false, message: 'Failed to delete product from cart!', error: err });
    }
};


const removeItem = async (userId, productId) => {

    try {

        const userDetails = await User.findById(userId).select('cart').populate({ path: 'cart.productId' });
        const cart = userDetails.cart;
        const updatedCart = [];

        for (let product of cart) {
            if (product.productId.equals(new mongoose.Types.ObjectId(productId))) {
                product.quantity--;
                if (product.quantity <= 0) continue; // skip removing
            }
            updatedCart.push(product);
        }

        userDetails.cart = updatedCart;
        return await userDetails.save();


    }
    catch (err) {

        console.log(err);
        return err;
    }
};



// const getCartDetails = async (req, res) => {

//     try {

//         const { userId }
//     }
// }


module.exports = { addToCart, deleteFromCart };