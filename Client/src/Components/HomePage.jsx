import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import HeroBg from "./images/hero-bg.jpg";
import "./sliderStyles.css"; 
import { FaShoppingCart } from "react-icons/fa";
import MenuPage from "./MenuPage";
import WeAreFeane from "./WeAreFeane";
import BookTable from "./BookTbale";
import TestimonialsSlider from "./Testimonials";
import Footer from "./Footer";

const slides = [
  {
    title: "Fast Food Restaurant",
    description:
      "Doloremque, itaque aperiam facilis rerum, commodi, temporibus sapiente ad mollitia laborum quam quisquam esse error unde. Tempora ex doloremque, labore, sunt repellat dolore, iste magni quos nihil ducimus libero ipsam.",
    buttonLabel: "Order Now",
  },
  {
    title: "Delicious Meals Delivered",
    description:
      "Doloremque, itaque aperiam facilis rerum, commodi, temporibus sapiente ad mollitia laborum quam quisquam esse error unde. Tempora ex doloremque, labore, sunt repellat dolore, iste magni quos nihil ducimus libero ipsam.",
    buttonLabel: "Order Now",
  },
  {
    title: "Grilled Perfection",
    description:
      "Doloremque, itaque aperiam facilis rerum, commodi, temporibus sapiente ad mollitia laborum quam quisquam esse error unde. Tempora ex doloremque, labore, sunt repellat dolore, iste magni quos nihil ducimus libero ipsam.",
    buttonLabel: "Order Now",
  },
];

const offers = [
  {
    title: "Tasty Thursdays",
    discount: "20%",
    image: "/src/Components/images/A.jpg",
  },
  {
    title: "Pizza Days",
    discount: "15%",
    image: "/src/Components/images/B.jpg",
  },
];

const HomePage = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    arrows: false,
  };

  return (
    <>
    <div
      className="w-full min-h-screen bg-fixed bg-center bg-cover flex items-center px-6 md:px-16"
      style={{ backgroundImage: `url(${HeroBg})` }}
    >
      <div className="w-full max-w-full py-2 px-6 md:px-2 text-white">
        <Slider {...settings}>
          {slides.map((slide, index) => (
            <div key={index} className="text-left space-y-6 pt-8 pl-3 ">
              <h1 className="text-4xl md:text-5xl font-bold" style={{ fontFamily: '"Great Vibes", cursive' }}>
                {slide.title}
              </h1>
              <p className="text-gray-200 text-base md:text-lg leading-relaxed md:w-[45%]">
                {slide.description}
              </p>
              <button className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 px-6 rounded-full transition">
                {slide.buttonLabel}
              </button>
            </div>
          ))}
        </Slider>
      </div>
    </div>


    <div className="flex flex-wrap justify-center gap-6 p-6 mt-28">
      {offers.map((offer, index) => (
        <div
          key={index}
          className="bg-gray-900 text-white rounded-lg flex items-center w-full md:w-[500px] p-4 space-x-4"
        >
          <div className="relative w-24 h-24 flex-shrink-0">
            <div className="absolute inset-0 rounded-full bg-yellow-400 scale-110"></div>
            <img
              src={offer.image}
              alt={offer.title}
              className="relative z-10 w-full h-full object-cover rounded-full transition-transform duration-300 hover:scale-110"
            />
          </div>
          <div className="flex-1 space-y-2">
            <h3
              className="text-lg text-white"
              style={{ fontFamily: '"Great Vibes", cursive' }}
            >
              {offer.title}
            </h3>
            <p className="text-2xl font-semibold">{offer.discount} <span className="text-sm font-normal">Off</span></p>
            <button className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-1.5 px-4 rounded-full flex items-center gap-2 transition">
              Order Now <FaShoppingCart size={16} />
            </button>
          </div>
        </div>
      ))}
    </div>
      <MenuPage/>
      <WeAreFeane/>
      <BookTable/>
      <TestimonialsSlider/>
      <Footer/>
    </>
  );
};

export default HomePage;
