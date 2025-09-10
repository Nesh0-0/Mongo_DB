const { Schema } = require('mongoose');
const mongoose = require('mongoose');
// const { ObjectId } = require('mongodb');


const userSchema = new Schema({
    username: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    phone: {
        type: Number,
        required: true
    },
    cart: {
        type: [{
            productId: {
                type: Schema.Types.ObjectId,
                ref: 'Product'
            },
            quantity: {
                type: Number,
                default: 1
            }

        }],
        default: []
    }


});

const User = mongoose.model('User', userSchema);


module.exports = { User };