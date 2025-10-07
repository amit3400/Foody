require('dotenv').config();
const mongoose = require('mongoose');

const Database = async() => {
    try { 
        await mongoose.connect('mongodb+srv://amitmali69078:Amit0000@cluster0.7tg4r.mongodb.net/MernStack')
        console.log('Database connected');
    } catch (error) {
        console.error('Not connected:', error);
    }
}

Database();