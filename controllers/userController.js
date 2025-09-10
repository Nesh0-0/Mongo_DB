const { User } = require('../models/users');
const mongodb = require('mongodb');


const addUser = async (req, res) => {

    try {

        const { username, password, phone, email } = req.body;
        // console.log(req.body);
        const user = await User.create({ username, email, phone, password });
        user.save();
        res.status(201).json({ success: true, message: 'User added to db!', details: user });
    }

    catch (err) {

        console.log(err);
        res.status(500).json({ success: false, message: 'Could not add user to the db!', error: err });
    }
};



const getAllUsers = async (req, res) => {

    try {

        const users = await User.find();
        console.log(users);
        res.status(200).json( { success: true, message: 'Users fetched successfully!', details: users });
    }

    catch (err) {

        console.log(err);
        res.status(500).json( { success: false, message: 'Could not fetch users!', error: err });
    }
};


const deleteUser = async (req, res) => {

    try {

        const { id } = req.params;
        const response = await User.deleteOne( { _id: id } );
        res.status(200).json({ success: true, message: 'Deleted user successfully!', details: response});        

    }

    catch (err) {
        
        console.log(err);
        res.status(500).json({ success: false, message: 'Could not delete user!', error: err });
    }
}


const getUserById = async (req, res) => {

    try {

        const { id } = req.params;
        const response = await User.findById(id);
        res.status(200).json({ success: true, message: 'User fetched successfully!', details: response});        

    }

    catch (err) {
        
        console.log(err);
        res.status(500).json({ success: false, message: 'Could not find user!', error: err });
    }
};


const updateUser = async (req, res) => {

    try {

        const { id } = req.params;
        const { updatedDetails } = req.body;
        const response = await User.updateOne({ _id: id }, updatedDetails);
        res.status(200).json({ success: true, message: 'User details updated successfully!', details: response});   
    }
    catch (err) {
        
        console.log(err);
        res.status(500).json({ success: false, message: 'Could not update user details!', error: err });
    }
}

module.exports = { addUser, getAllUsers, deleteUser, getUserById, updateUser };