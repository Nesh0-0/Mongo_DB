const { Schema } = require('mongoose');
const mongoose = require('mongoose');
// const { ObjectId } = require('mongodb');


const orderSchema = new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    productId: {
        type: Schema.Types.ObjectId,
        ref: 'Product',
        required: true
    },
    quantity: {
        type: Number,
        required: true
    }

});

const Order = mongoose.model('Order', orderSchema);


module.exports = { Order };