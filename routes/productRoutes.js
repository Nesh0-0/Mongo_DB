const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');


router.post('/addProduct', productController.addProduct);

router.get('/getProducts', productController.getAllProducts);

router.get('/getProduct/:productId', productController.getProductById);

router.put('/updateProduct/:productId', productController.updateProduct);

router.delete('/deleteProduct/:productId', productController.deleteProduct);



module.exports = router;