const mongoose = require('mongoose')

const AddFoodItem = new mongoose.Schema ({
    foodName:
    {
        type: String,
        
    },
    foodCategory:
    {
        type: String,
    },
    foodDescription:
    {
        type: String,
    },
    foodPrice:
    {
        type: Number,
    },
    foodImage:
    {
        type: String,
    }

    });

    module.exports = mongoose.model('AddFoodItem', AddFoodItem);      
