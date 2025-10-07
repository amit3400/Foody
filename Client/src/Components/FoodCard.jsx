import React from "react";
import { FaShoppingCart } from "react-icons/fa";
import { Link } from "react-router-dom"; // ✅ Import Link

function FoodCard({ food }) {
  const handleAddToCart = () => {
    const existingCart = JSON.parse(localStorage.getItem("cart")) || [];
    const itemIndex = existingCart.findIndex((item) => item._id === food._id);

    if (itemIndex !== -1) {
      existingCart[itemIndex].quantity += 1;
    } else {
      existingCart.push({ ...food, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(existingCart));
    alert("Item added to cart!");
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      {/* ✅ Wrap image inside Link */}
      <Link to={`/food-details/${food._id}`}>
        <img
          src={`http://localhost:4000/uploads/${food.foodImage}`}
          alt={food.foodName}
          className="w-full h-48 object-cover cursor-pointer"
        />
      </Link>

      <div className="p-4">
        {/* ✅ Also optionally wrap title in Link */}
        <Link to={`/food-details/${food._id}`}>
          <h3 className="text-lg font-bold hover:text-yellow-500 cursor-pointer">
            {food.foodName}
          </h3>
        </Link>

        <p className="text-sm text-gray-500">{food.foodCategory}</p>

        <div className="flex justify-between items-center mt-3">
          <p className="text-yellow-600 font-semibold">₹{food.foodPrice}</p>
          <button
            onClick={handleAddToCart}
            className="bg-yellow-400 hover:bg-yellow-500 text-black px-3 py-1 rounded-full flex items-center gap-1"
          >
            <FaShoppingCart /> Add
          </button>
        </div>
      </div>
    </div>
  );
}

export default FoodCard;
