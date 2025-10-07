const Express = require('express');
const app = Express();
const cors = require('cors');
require('dotenv').config(); // Ensure dotenv is loaded first
require('./conn/Connection.js');

console.log('Database URL:', process.env.dbUrl); // Log the dbUrl to verify it's loaded

// app.use('/Uploads' , Express.static('/Uploads'));
app.use('/uploads', Express.static('uploads'));

app.use(Express.json());
app.use(cors());

const User = require('./Routes/UserRoute');
const AddFoodItem = require('./Routes/AddFoodItems.js')
app.use(User);
app.use(AddFoodItem);

app.get('/', (req, res) => {
    res.send('Welcome');
});

const PORT = process.env.Port || 4000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
