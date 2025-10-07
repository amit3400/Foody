import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

function setCookie(name, value, days) {
  const expires = new Date(Date.now() + days * 86400000).toUTCString();
  document.cookie = `${name}=${value}; expires=${expires}; path=/`;
}

function Login({ closeModal }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [Errors, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:4000/login', {
        username,
        password,
      });

      if (response.data.Message === 'User logged in successfully') {
        setCookie('token', response.data.token, 1);
        setCookie('role', response.data.role || '', 1);
        setCookie('id', response.data.id || '', 1);
        navigate('/');
      }
    } catch (error) {
      setError(error.response ? error.response.data.Message : 'Server error');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex justify-center items-center z-50">
      <div className="bg-gray-900 p-6 rounded-2xl shadow-2xl w-96 text-white">
        <h2 className="text-3xl mb-4 text-yellow-400 font-semibold">Login</h2>
        {Errors && <div className="text-red-500 mb-4">{Errors}</div>}
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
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
            Login
          </button>
        </form>
        <Link to="/" onClick={closeModal} className="mt-4 text-yellow-400 hover:underline">
          Close
        </Link>
      </div>
    </div>
  );
}

export default Login;
