const router = require('express').Router();
const AddFoodItem = require('../Models/AddFoodItem');
const multer = require('multer')
const fs = require('fs');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const upload = 'uploads/';
    if (!fs.existsSync(upload)) {
      fs.mkdirSync(upload, { recursive: true });
    }
    cb(null, upload);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage: storage });

router.post('/AddFood' , upload.single('foodImage') , async(req,res) => {

    try {
        const {foodName , foodCategory , foodDescription , foodPrice }=req.body;
        const NewAddFoodItem = new AddFoodItem
        ({
          foodName,
          foodCategory,
          foodDescription,
          foodPrice,
          foodImage:req.file.filename
        });
        await NewAddFoodItem.save();  
        res.status(201).json({Message : "Food Item Added Successfully"});
        
    }
catch (error) {
  res.status(500).json({ Message: "Error Occured" });
  }
  });

  router.get('/GetFood' , async(req,res) => {
    try {
      const addFoodItem = await AddFoodItem.find();
      res.status(200).json({data:addFoodItem});
      }
      catch (error) {
        res.status(500).json({ Message: "Error Occured" });
        }
        });
      
        router.get('/Food_Items_Details/:_id', async (req, res) => {
          try {
            const id = req.params._id;
            const data = await AddFoodItem.findById(id);
            res.status(200).json({ data: data });
          } catch (error) {
            res.status(500).json({ Message: "Error Occurred" });
          }
        });
        
        router.get('/GetFood', (req, res) => {
          const category = req.query.category;
          if (category) {
            const filteredFoods = foods.filter(food => food.category === category);
            return res.json({ data: filteredFoods });
          } else {
            return res.json({ data: foods }); // Return all foods if no category
          }
        });
        
        

  module.exports = router;
