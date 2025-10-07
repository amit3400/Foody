import React, { useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


const fontStyle = {
  fontFamily: "'Dancing Script', cursive",
};

const testimonials = [
  {
    name: "Moana Michell",
    position: "magna aliqua",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam",
    img:'/client1.jpg',
  },
  {
    name: "Mike Hamell",
    position: "magna aliqua",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam",
    img:'/client2.jpg' 
  }
];

const Testimonials = () => {
  const sliderRef = useRef(null);

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    arrows: false,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <div className="py-16 px-4 bg-white text-black">
      <h2
        className="text-3xl text-center font-bold mb-12"
        style={fontStyle}
      >
        What Says Our Customers
      </h2>

      <Slider ref={sliderRef} {...settings}>
        {testimonials.map((t, index) => (
          <div key={index} className="flex flex-col items-center">
            <div className="flex flex-col md:flex-row gap-6 justify-center items-start md:items-center">
              <div className="bg-[#1C1C1C] text-white p-6 rounded-md max-w-xl">
                <p className="text-sm mb-4">{t.text}</p>
                <h4 className="font-bold text-lg">{t.name}</h4>
                <p className="text-sm">{t.position}</p>
              </div>
            </div>

            <div className="mt-6">
              <img
                src={t.img}
                alt={t.name}
                className="w-24 h-24 rounded-full border-[5px] border-yellow-400 object-cover"
              />
            </div>
          </div>
        ))}
      </Slider>

      {/* Arrows */}
      <div className="flex justify-center gap-4 mt-8">
        <button
          onClick={() => sliderRef.current?.slickPrev()}
          className="bg-yellow-400 text-white w-10 h-10 rounded-full text-xl"
        >
          ‹
        </button>
        <button
          onClick={() => sliderRef.current?.slickNext()}
          className="bg-yellow-400 text-white w-10 h-10 rounded-full text-xl"
        >
          ›
        </button>
      </div>
    </div>
  );
};

export default Testimonials;
