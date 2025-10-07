import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function AddFood({ closeModal }) {
  const [foodName, setFoodName] = useState('');
  const [foodCategory, setFoodCategory] = useState('');
  const [foodDescription, setFoodDescription] = useState('');
  const [foodPrice, setFoodPrice] = useState(0);
  const [foodImage, setFoodImage] = useState();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append('foodName', foodName);
      formData.append('foodCategory', foodCategory);
      formData.append('foodDescription', foodDescription);
      formData.append('foodPrice', foodPrice);
      formData.append('foodImage', foodImage);

      const response = await axios.post('http://localhost:4000/AddFood', formData);
      console.log(response.data.Message);
    } catch (error) {
      console.error('Error adding food item:', error.response?.data?.Message || error.message);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex justify-center items-center z-50">
      <div className="bg-gray-900 p-6 rounded-2xl shadow-2xl w-96 text-white">
        <h2 className="text-3xl mb-4 text-yellow-400 font-semibold">Add Food Item</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Food Name"
            value={foodName}
            onChange={(e) => setFoodName(e.target.value)}
            className="w-full p-2 mb-4 border border-gray-700 bg-gray-800 text-white rounded"
          />
          <input
            type="text"
            placeholder="Category"
            value={foodCategory}
            onChange={(e) => setFoodCategory(e.target.value)}
            className="w-full p-2 mb-4 border border-gray-700 bg-gray-800 text-white rounded"
          />
          <textarea
            placeholder="Description"
            value={foodDescription}
            onChange={(e) => setFoodDescription(e.target.value)}
            className="w-full p-2 mb-4 border border-gray-700 bg-gray-800 text-white rounded"
          />
          <input
            type="number"
            placeholder="Price"
            value={foodPrice}
            onChange={(e) => setFoodPrice(e.target.value)}
            className="w-full p-2 mb-4 border border-gray-700 bg-gray-800 text-white rounded"
          />
          <input
            type="file"
            onChange={(e) => setFoodImage(e.target.files[0])}
            className="w-full p-2 mb-4 text-white file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-yellow-500 file:text-black hover:file:bg-yellow-600"
          />
          <button type="submit" className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-2 rounded">
            Add Food
          </button>
        </form>
        <Link to="/" onClick={closeModal} className="mt-4 text-yellow-400 hover:underline">Close</Link>
      </div>
    </div>
  );
}

export default AddFood;
