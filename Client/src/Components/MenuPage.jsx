import React, { useEffect, useState } from "react";
import axios from "axios";
import FoodCard from "./FoodCard"; 
import { motion , AnimatePresence } from "framer-motion";

function MenuPage() {
  const categories = ["All", "Burger", "Pizza", "Pasta", "Fries"];
  const [menu, setMenu] = useState([]);
  const [FilterData, setFilterData] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://localhost:4000/GetFood");
        setMenu(response.data.data);
        setFilterData(response.data.data);
      } catch (error) {
        console.log("Error fetching food:", error);
      }
    };
    fetchData();
  }, []);

  const handleClick = (item) => {
    setActiveCategory(item);
    if (item === "All") {
      setFilterData(menu);
    } else {
      setFilterData(menu.filter((d) => d.foodCategory === item));
    }
  };

  return (
    <div className="px-4 py-12 md:px-20 bg-white min-h-screen">
      <h2 className="text-3xl text-center font-serif mb-8">Our Menu</h2>

      {/* Category Buttons */}
      <div className="flex justify-center gap-4 mb-10 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => handleClick(cat)}
            className={`px-5 py-2 rounded-full font-medium transition ${
              activeCategory === cat
                ? "bg-gray-800 text-white"
                : "bg-gray-200 text-gray-800 hover:bg-gray-300"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Animated Menu Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence>
          {FilterData.map((item) => (
            <motion.div
              key={item._id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
            >
              <FoodCard food={item} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default MenuPage;
