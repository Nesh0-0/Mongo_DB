const express = require('express');
const app = express();
const { connectToDB } = require('./utils/db');
const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');
const orderRoutes = require('./routes/orderRoutes');



app.use(express.json());

app.use('/users', userRoutes);

app.use('/products', productRoutes);

app.use('/cart', cartRoutes);

app.use('/orders', orderRoutes);





app.listen(3000, async() => {

    try {
        
        const db = await connectToDB();
        // console.log(db);
        console.log('Server is listening on port 3000');
    }
    catch (err) {

        console.log(err);
    }

});