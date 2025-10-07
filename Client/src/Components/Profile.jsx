import React, { useState, useEffect } from 'react';
import { FaUserCircle } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function getCookie(name) {
  const cookieArr = document.cookie.split(';');
  for (let cookie of cookieArr) {
    const [key, value] = cookie.trim().split('=');
    if (key === name) return value;
  }
  return null;
}

function deleteCookie(name) {
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
}

const Profile = () => {
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = getCookie('token');
        const role = getCookie('role');
        const id = getCookie('id');

        if (!token) throw new Error('No token found');

        const headers = {
          Authorization: `Bearer ${token}`,
          role,
          id,
        };

        const response = await axios.get('http://localhost:4000/Profile', { headers });
        setUserProfile(response.data.data);
      } catch (error) {
        console.error('Error fetching profile:', error);
        deleteCookie('token');
        deleteCookie('role');
        deleteCookie('id');
        navigate('/login');
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [navigate]);

  const logout = () => {
    deleteCookie('token');
    deleteCookie('role');
    deleteCookie('id');
    navigate('/login');
  };

  if (loading) return <div className="p-6 text-center">Loading profile...</div>;

  if (!userProfile) return <div className="p-6 text-center">User profile not found.</div>;

  return (
    <div className="container mx-auto pt-[140px] p-14">
      <div className="max-w-3xl mx-auto p-6 bg-white shadow-md rounded-lg">
        <div className="flex items-center space-x-4">
          <FaUserCircle className="w-20 h-20 text-gray-400" />
          <div>
            <h1 className="text-2xl font-semibold">{userProfile.username}</h1>
            <p className="text-gray-600">{userProfile.email}</p>
          </div>
        </div>

        <div className="mt-6">
          <h2 className="text-xl font-semibold">Profile Details</h2>
          <div className="mt-4 space-y-2">
            <div><strong className="text-gray-700">Name:</strong> {userProfile.username}</div>
            <div><strong className="text-gray-700">Email:</strong> {userProfile.email}</div>
          </div>
        </div>

        <div className="mt-6 space-x-2">
          <button className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600">Edit Profile</button>
          <button onClick={logout} className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600">Logout</button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
