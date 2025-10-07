import React, { useState } from 'react';
import { Routes, Route, BrowserRouter } from 'react-router-dom';;
import HomePage from './Components/HomePage';
import Navbar from './Components/NavBar';
import Login from './Components/LogIn';
import Signup from './Components/SignUp';
import AddFood from './Components/AddFoodItem';
import FoodItemsDetail from './Components/Food_itmes_Detail';
import Profile from './Components/profile';
import CartPage from './Components/CartPage';



function App() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isSignupOpen, setIsSignupOpen] = useState(false);
  const [isFoodFormOpen, setIsFoodFormOpen] = useState(false);

  const toggleLogin = () => setIsLoginOpen(!isLoginOpen);
  const toggleSignup = () => setIsSignupOpen(!isSignupOpen);
  const toggleFoodForm = () => setIsFoodFormOpen(!isFoodFormOpen);

  return (
    <div className="font-sans bg-gray-100">
      <BrowserRouter>
        <Navbar toggleLogin={toggleLogin} toggleSignup={toggleSignup} toggleFoodForm={toggleFoodForm} />
      <Routes>
        <Route path="/" element={<HomePage/>} />
        <Route
            path="/Login"
            element={isLoginOpen ? <Login closeModal={toggleLogin} /> : null}
          />
          <Route
            path="/Signup"
            element={isSignupOpen ? <Signup closeModal={toggleSignup} /> : null}
          />
          <Route
            path="/add-food"
            element={isFoodFormOpen ? <AddFood closeModal={toggleFoodForm} /> : null}
          />
         <Route path="/food-details/:_id" element={<FoodItemsDetail />} />
          <Route path='/Profile' element={<Profile/>}/>
           <Route path="/cart" element={<CartPage/>} />
      </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
