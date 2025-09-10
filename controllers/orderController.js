const { Order } = require('../models/orders');
const { User } = require('../models/users');
const { ObjectId } = require('mongodb');
const { Product } = require('../models/products');
const mongoose = require('mongoose');
// const { getDB } = require('../utils/db');


const placeOrder = async (req, res) => {

    try {

        const { userId } = req.body;

        const userDetails = await User.findById(userId).select('cart');

        const cart = userDetails.cart;

        if (cart.length === 0)
            res.status(400).json({ success: false, message: 'Cart is empty!' });

        cart.forEach(async product => {
            
            const prod = await Product.findById(product.productId);
            const order = await Order.create({ userId: new mongoose.Types.ObjectId(userId), productId: product.productId, quantity: product.quantity })
        });

        const emptyCart = await User.updateOne({ _id: userId }, { cart: [] });
        console.log(emptyCart);
        res.status(200).json({ success: true, message: 'Order plcaed successfully!', details: emptyCart });
    }
    catch (err) {

        console.log(err);
        res.status(500).json({ success: false, message: 'Could not place order!', error: err });
    }
};


const getOrders = async (req, res) => {

    try {

        const { userId } = req.params;
        const response = await Order.find( { userId }).populate('userId').populate('productId');
        res.status(200).json({ success: true, message: 'Fetched all orders successfully!', details: response });
    }
    catch (err) {

        console.log(err);
        res.status(500).json({ success: false, message: 'Could not fetch orders!', error: err });
    }
}


module.exports = { placeOrder, getOrders };