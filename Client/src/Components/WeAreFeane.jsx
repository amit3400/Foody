import React from "react";
import burgerImage from "./images/about-img.png"; 

function WeAreFeane() {
  return (
    <div className="bg-[#1f1f1f] text-white py-16 px-6 md:px-20 flex flex-col md:flex-row items-center gap-10">
      <div className="w-full md:w-1/2 flex justify-center">
        <img src={burgerImage} alt="Burger" className="w-[300px] md:w-[400px]" />
      </div>

      <div className="w-full md:w-1/2 text-center md:text-left">
        <h2 className="text-4xl font-dancing font-bold mb-4">We Are Feane</h2>
        <p className="text-sm md:text-base leading-relaxed text-gray-200 mb-6">
          There are many variations of passages of Lorem Ipsum available, but the majority have
          suffered alteration in some form, by injected humour, or randomised words which don't
          look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need
          to be sure there isn't anything embarrassing hidden in the middle of text.
        </p>

        <button className="bg-yellow-400 hover:bg-yellow-500 text-white font-medium py-2 px-6 rounded-full transition duration-300">
          Read More
        </button>
      </div>
    </div>
  );
}

export default WeAreFeane;
