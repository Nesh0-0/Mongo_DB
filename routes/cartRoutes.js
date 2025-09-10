const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');


router.post('/addToCart', cartController.addToCart);

router.delete('/deleteFromCart', cartController.deleteFromCart);



module.exports = router;