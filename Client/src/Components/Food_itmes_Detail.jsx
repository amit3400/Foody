// FoodItemsDetail.jsx
import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';

function FoodItemsDetail() {
  const [foodItem, setFoodItem] = useState({});
  const { _id } = useParams();

  useEffect(() => {
    const fetchFoodDetails = async () => {
      try {
        console.log("Fetching ID:", _id);
        const response = await axios.get(`http://localhost:4000/Food_Items_Details/${_id}`);
        console.log("Fetched Data:", response.data);
        setFoodItem(response.data.data); // or response.data if your backend sends directly
      } catch (error) {
        console.error("Error fetching food details:", error);
      }
    };

    fetchFoodDetails();
  }, [_id]);

  if (!foodItem || Object.keys(foodItem).length === 0) {
    return (
      <div className="min-h-screen bg-[#0f0f0f] text-white flex items-center justify-center">
        <p className="text-xl font-semibold">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white pt-28 px-4 md:px-16">
      <div className="max-w-5xl mx-auto bg-gray-900 rounded-xl shadow-lg overflow-hidden flex flex-col lg:flex-row">
        <div className="lg:w-1/2 w-full">
          <img
            src={`http://localhost:4000/uploads/${foodItem.foodImage}`}
            alt={foodItem.foodName}
            className="w-full h-64 object-cover lg:h-full"
          />
        </div>

        <div className="lg:w-1/2 w-full p-6 space-y-4">
          <h2 className="text-3xl font-bold text-yellow-400">{foodItem.foodName}</h2>
          <p className="text-gray-300">{foodItem.foodCategory}</p>
          <p className="text-gray-400">{foodItem.foodDescription}</p>
          <p className="text-yellow-400 text-xl font-semibold">
            Price: ₹{foodItem.foodPrice}
          </p>

          <div className="mt-6 flex space-x-4">
            <Link
              to="/"
              className="px-5 py-2 bg-gray-700 rounded hover:bg-gray-600 transition"
            >
              Back to Menu
            </Link>

            <button
              onClick={() => {
                const existingCart = JSON.parse(localStorage.getItem("cart")) || [];
                const index = existingCart.findIndex(item => item._id === foodItem._id);

                if (index !== -1) {
                  existingCart[index].quantity += 1;
                } else {
                  existingCart.push({ ...foodItem, quantity: 1 });
                }

                localStorage.setItem("cart", JSON.stringify(existingCart));
                alert("Item added to cart!");
              }}
              className="px-6 py-2 bg-yellow-400 text-black rounded hover:bg-yellow-500"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FoodItemsDetail;
