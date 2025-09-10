const mongoose = require('mongoose');
require('dotenv').config();


const connectToDB = async () => {

    try {

        const connection = await mongoose.connect(process.env.MONGO_URL);
        console.log('Connected to database!');
        return connection;
    }

    catch (err) {

        console.log('Could not connect to database!');
        console.log(err);
        return err;
        

    }

};

module.exports = { connectToDB };
