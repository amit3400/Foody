import React from 'react';
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaPinterestP

} from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-10 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left">
        <div>
          <h2 className="text-xl font-bold font-cursive mb-4">Contact Us</h2>
          <p className="flex items-center justify-center md:justify-start gap-2 mb-2">
            <FaMapMarkerAlt /> Location
          </p>
          <p className="flex items-center justify-center md:justify-start gap-2 mb-2">
            <FaPhoneAlt /> Call +01 1234567890
          </p>
          <p className="flex items-center justify-center md:justify-start gap-2">
            <FaEnvelope /> demo@gmail.com
          </p>
        </div>

        <div>
          <h2 className="text-xl font-bold font-cursive mb-4">Feane</h2>
          <p className="mb-4 text-sm">
            Necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words, combined with
          </p>
          <div className="flex justify-center gap-4 text-lg">
            <FaFacebookF />
            <FaTwitter />
            <FaLinkedinIn />
            <FaInstagram />
            <FaPinterestP />
          </div>
        </div>

        <div>
          <h2 className="text-xl font-bold font-cursive mb-4">Opening Hours</h2>
          <p className="mb-2">Everyday</p>
          <p>10.00 Am - 10.00 Pm</p>
        </div>
      </div>

      <div className="text-center text-sm mt-10 text-gray-400">
        © 2025 All Rights Reserved By Free Html Templates
      </div>
    </footer>
  );
}
