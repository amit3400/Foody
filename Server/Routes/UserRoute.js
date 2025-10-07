const router =require('express').Router()
const User = require('../Models/UserModel')
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
require('dotenv').config();

// JWT authentication middleware
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN
  if (!token) return res.status(401).json({ message: 'Access token missing' });

  jwt.verify(token, process.env.JWT_SECRET_KEY, (err, user) => {
    if (err) return res.status(403).json({ message: 'Invalid token' });
    req.user = user; // user contains the payload with id and role
    next();
  });
}

router.post('/signup', async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Check if username exists
    const userExists = await User.findOne({ username });
    if (userExists) {
      return res.status(409).json({ Message: 'Username already exists' }); // 409 Conflict
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create a new user
    const newUser = new User({ username, email, password: hashedPassword });
    await newUser.save();

    res.status(201).json({ Message: 'User created successfully' }); // 201 Created
  } catch (error) {
    console.error(error);
    res.status(500).json({ Message: 'Server error' });
  }
});


router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ username });
    if (!user) {
      return res.status(404).json({ Message: 'User not found' });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ Message: 'Invalid password' });
    }

    const payload = {
      id: user._id,
      role: user.role
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET_KEY, { expiresIn: '1h' });
    
    // Send the token to the client
    res.status(200).json({ 
      Message: 'User logged in successfully',
      token: token  // Send token to client
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ Message: 'Server error' });
  }
});

router.get('/Profile', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;  // Extract user ID from verified token

    const userData = await User.findById(userId).select('-password'); // Exclude password
    if (!userData) {
      return res.status(404).json({ message: 'User not found' });
    }

    console.log("Fetched User Data:", userData);
    return res.status(200).json({ data: userData });

  } catch (error) {
    console.error("Server Error:", error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports=router;
