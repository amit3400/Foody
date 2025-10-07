import React from "react";

function BookTable() {
  return (
    <div className="flex flex-col lg:flex-row gap-10 px-6 py-12 md:px-20 bg-white">
      {/* Form Section */}
      <div className="w-full lg:w-1/2">
        <h2 className="text-3xl font-dancing font-bold mb-6">Book A Table</h2>
        <form className="space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
          <input
            type="tel"
            placeholder="Phone Number"
            className="w-full border px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full border px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
          <select className="w-full border px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-yellow-400">
            <option>How many persons?</option>
            <option>1</option>
            <option>2</option>
            <option>4</option>
            <option>More than 4</option>
          </select>
          <input
            type="date"
            className="w-full border px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
          <button
            type="submit"
            className="bg-yellow-400 text-white px-6 py-2 rounded-full hover:bg-yellow-500 transition"
          >
            BOOK NOW
          </button>
        </form>
      </div>

      {/* Map Section */}
      <div className="w-full lg:w-1/2">
        <iframe
          title="Google Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3023.9994543569783!2d-74.00601568459457!3d40.71277617933085!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a3160f911dd%3A0xeef74f4a2ed2b2ec!2sNew%20York%20City%20Hall!5e0!3m2!1sen!2sin!4v1623433447393!5m2!1sen!2sin"
          width="100%"
          height="400"
          allowFullScreen=""
          loading="lazy"
          className="rounded shadow-lg"
        ></iframe>
      </div>
    </div>
  );
}

export default BookTable;
