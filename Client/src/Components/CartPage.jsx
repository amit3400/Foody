import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function getCookie(name) {
  const cookieArr = document.cookie.split(';');
  for (let cookie of cookieArr) {
    const [key, value] = cookie.trim().split('=');
    if (key === name) return value;
  }
  return null;
}

function CartPage() {
  const [cart, setCart] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(true); // Assume true by default
  const navigate = useNavigate();

  useEffect(() => {
    const token = getCookie('token') || localStorage.getItem('token');
    if (!token) {
      setIsLoggedIn(false);
      return;
    }

    const storedCart = JSON.parse(localStorage.getItem('cart')) || [];
    setCart(storedCart);
  }, []);

  const updateQuantity = (id, amount) => {
    const updatedCart = cart.map(item => {
      if (item._id === id) {
        return { ...item, quantity: Math.max(1, item.quantity + amount) };
      }
      return item;
    });
    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  const removeItem = (id) => {
    const updatedCart = cart.filter(item => item._id !== id);
    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  const totalPrice = cart.reduce((total, item) => total + item.foodPrice * item.quantity, 0);

  // 👉 If user is not logged in, show login prompt
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-[#0f0f0f] text-white flex flex-col items-center justify-center pt-28 px-4 text-center">
        <h2 className="text-2xl font-bold mb-4">Please login first to view your cart</h2>
        <Link to="/Login" className="px-4 py-2 bg-yellow-400 text-black rounded hover:bg-yellow-500">
          Go to Login
        </Link>
      </div>
    );
  }

  // 👉 If cart is empty
  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-[#0f0f0f] text-white flex flex-col items-center justify-center pt-28">
        <h2 className="text-2xl font-bold">Your cart is empty</h2>
        <Link to="/" className="mt-4 px-4 py-2 bg-yellow-400 text-black rounded hover:bg-yellow-500">
          Back to Menu
        </Link>
      </div>
    );
  }

  // 👉 If user is logged in and cart has items
  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white pt-28 px-4 md:px-16">
      <h2 className="text-3xl font-bold mb-6 text-center">Your Cart</h2>
      
      <div className="grid gap-6">
        {cart.map(item => (
          <div key={item._id} className="flex flex-col md:flex-row items-center bg-gray-900 rounded-lg shadow-lg p-4 space-y-4 md:space-y-0 md:space-x-6">
            <img
              src={`http://localhost:4000/uploads/${item.foodImage}`}
              alt={item.foodName}
              className="w-24 h-24 object-cover rounded-full border-4 border-yellow-400"
            />
            <div className="flex-1">
              <h3 className="text-xl font-semibold">{item.foodName}</h3>
              <p className="text-gray-400">{item.foodCategory}</p>
              <p className="text-yellow-400 font-bold">₹{item.foodPrice} x {item.quantity}</p>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => updateQuantity(item._id, -1)}
                className="bg-yellow-400 text-black px-3 py-1 rounded hover:bg-yellow-500"
              >
                −
              </button>
              <span className="font-semibold">{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item._id, 1)}
                className="bg-yellow-400 text-black px-3 py-1 rounded hover:bg-yellow-500"
              >
                +
              </button>
              <button
                onClick={() => removeItem(item._id)}
                className="ml-4 text-red-500 hover:text-red-600"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="text-right mt-8">
        <h3 className="text-2xl font-bold text-white">Total: ₹{totalPrice}</h3>
        <div className="mt-4 flex justify-end space-x-4">
          <Link to="/" className="px-4 py-2 bg-gray-700 text-white rounded hover:bg-gray-600">
            Back to Menu
          </Link>
          <button className="px-6 py-2 bg-yellow-400 text-black font-semibold rounded hover:bg-yellow-500">
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartPage;
