import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaUserCircle, FaShoppingCart } from 'react-icons/fa';
import axios from 'axios';

function getCookie(name) {
  const cookieArr = document.cookie.split(";");
  for (let cookie of cookieArr) {
    const [key, value] = cookie.trim().split("=");
    if (key === name) return value;
  }
  return null;
}

function deleteCookie(name) {
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
}

function Navbar({ toggleLogin, toggleSignup, toggleFoodForm }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [userProfile, setUserProfile] = useState(null);
  const navigate = useNavigate();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'About', path: '/about' },
    { name: 'Contact Us', path: '/contact' },
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const fetchProfile = async () => {
      const token = getCookie("token");
      if (!token) return;

      try {
        const headers = {
          Authorization: `Bearer ${token}`,
          role: getCookie("role"),
          id: getCookie("id"),
        };
        const response = await axios.get('http://localhost:4000/Profile', { headers });
        setUserProfile(response.data.data);
      } catch (error) {
        console.error("Profile fetch failed", error);
        setUserProfile(null);
      }
    };

    fetchProfile();
  }, []);

  const handleUserClick = () => {
    if (userProfile) {
      navigate('/profile');
    } else {
      setShowUserDropdown(!showUserDropdown);
    }
  };

  const handleLogout = () => {
    deleteCookie("token");
    deleteCookie("role");
    deleteCookie("id");
    setUserProfile(null);
    setShowUserDropdown(false);
    setIsMenuOpen(false);
    navigate('/');
  };

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-black shadow-md py-6' : 'bg-gradient-to-r from-black to-gray-900 py-4'
    }`}>
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center relative">
        <div className="text-white font-bold text-xl font-cursive">Feane</div>

        <ul className="hidden lg:flex space-x-8 absolute left-1/2 transform -translate-x-1/2">
          {navLinks.map(link => (
            <Link key={link.name} to={link.path} className="text-white hover:text-yellow-400 font-medium transition">
              {link.name}
            </Link>
          ))}
          <Link to="/add-food" onClick={toggleFoodForm} className="text-white hover:text-yellow-400 font-medium transition">
            Add Food
          </Link>
        </ul>

        <div className="hidden lg:flex items-center space-x-4 relative">
          <FaUserCircle className="text-white text-xl cursor-pointer hover:text-yellow-400" onClick={handleUserClick} />

          {showUserDropdown && (
            <div className="absolute top-10 right-20 bg-white shadow-lg rounded-lg px-4 py-3 space-y-2 z-50">
              {!userProfile ? (
                <>
                  <Link to='/Login' onClick={toggleLogin} className="block text-black hover:text-yellow-500 w-full text-left">Login</Link>
                  <Link to='/Signup' onClick={toggleSignup} className="block text-black hover:text-yellow-500 w-full text-left">Sign Up</Link>
                </>
              ) : (
                <button onClick={handleLogout} className="block text-black hover:text-red-500 w-full text-left">Logout</button>
              )}
            </div>
          )}

          <Link to='/cart'><FaShoppingCart className="text-white text-xl cursor-pointer hover:text-yellow-400" /></Link>
          <button className="bg-yellow-400 text-white font-medium px-4 py-2 rounded-full hover:bg-yellow-500 transition">Order Online</button>
        </div>

        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="lg:hidden text-white focus:outline-none">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {isMenuOpen && (
        <div className="lg:hidden bg-black px-4 pt-4 pb-6 space-y-3">
          {navLinks.map(link => (
            <Link key={link.name} to={link.path} className="block text-white hover:text-yellow-300" onClick={() => setIsMenuOpen(false)}>
              {link.name}
            </Link>
          ))}
          <Link to="/add-food" onClick={() => { toggleFoodForm(); setIsMenuOpen(false); }} className="block text-white hover:text-yellow-300">
            Add Food
          </Link>

          <div className="flex items-center space-x-4 pt-4">
            <FaUserCircle className="text-white text-xl" onClick={handleUserClick} />
            <Link to="/cart"><FaShoppingCart className="text-white text-xl" /></Link>
          </div>

          {showUserDropdown && !userProfile && (
            <div className="pt-4 space-y-2">
              <Link to='/login' onClick={toggleLogin} className="block w-full bg-white text-black py-2 rounded hover:bg-yellow-500 hover:text-white">Login</Link>
              <Link to='/signup' onClick={toggleSignup} className="block w-full bg-white text-black py-2 rounded hover:bg-yellow-500 hover:text-white">Sign Up</Link>
            </div>
          )}

          {userProfile && (
            <button onClick={handleLogout} className="mt-4 w-full bg-red-500 text-white py-2 rounded hover:bg-red-600 transition">
              Logout
            </button>
          )}

          <button className="mt-4 w-full bg-yellow-400 text-white py-2 rounded-full hover:bg-yellow-500 transition">
            Order Online
          </button>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
