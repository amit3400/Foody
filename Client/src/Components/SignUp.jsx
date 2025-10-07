import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

function Signup({ closeModal }) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');  
  const [Errors, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post('http://localhost:4000/signup', {
        username,
        email,
        password,
      });
      console.log(response.data.Message);
      setError('');
      navigate('/login');
    } catch (error) {
      setError(error.response?.data?.Message || 'User already exists');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex justify-center items-center z-50">
      <div className="bg-gray-900 p-6 rounded-2xl shadow-2xl w-96 text-white">
        <h2 className="text-3xl mb-4 text-yellow-400 font-semibold">Sign Up</h2>
        {Errors && <p className="text-red-500 mb-2">{Errors}</p>}
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full p-2 mb-4 border border-gray-700 bg-gray-800 text-white rounded"
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-2 mb-4 border border-gray-700 bg-gray-800 text-white rounded"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-2 mb-4 border border-gray-700 bg-gray-800 text-white rounded"
          />
          <button type="submit" className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-semibold py-2 rounded">
            Sign Up
          </button>
        </form>
        <Link to='/' onClick={closeModal} className="mt-4 text-yellow-400 hover:underline">Close</Link>
      </div>
    </div>
  );
}

export default Signup;
