import React, { useState, useEffect } from 'react'
import { FaTshirt, FaMobileAlt, FaHome, FaCouch, FaFootballBall, FaPuzzlePiece, } from "react-icons/fa";
import banner from "../assets/banner.jpg";
import ProductCard from '../components/ProductCard';
import axios from 'axios';
import { Link } from 'react-router-dom';





function Home() {
  const categories = [
    { name: "Fashion", icon: <FaTshirt /> },
    { name: "Mobiles", icon: <FaMobileAlt /> },
    { name: "Home", icon: <FaHome /> },
    { name: "Furniture", icon: <FaCouch /> },
    { name: "Sports", icon: <FaFootballBall /> },
    { name: "Toys", icon: <FaPuzzlePiece /> },
  ];

  //To show the particular product on home page

  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("https://fakestoreapi.com/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  }, []);

  const electronics = products.filter(
    (p) => p.category === "electronics"
  );

  const clothing = products.filter(
    (p) => p.category === "men's clothing"
  );

  return (
    <div className='p-4 border-t border-b border-gray-300 '>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4 md:gap-6 lg:gap-2 text-center">
        {
          categories.map((item, index) => (
            <div key={index} className='flex flex-col items-center gap-2 cursor-pointer'>
              <div className='text-3xl md:text-4xl text-[#b5651d] hover:text-[#965215]'>
                {item.icon}
              </div>
              <p className="text-sm md:text-base">{item.name}</p>
            </div>

          ))
        }
      </div>

      {/* banner image */}
      <div className='relative w-full'>
        <img
          src={banner}
          alt="banner"
          className="w-full h-[150px] sm:h-[250px] md:h-[400px] lg:h-[500px] object-cover"
        />
        <div className="absolute inset-0 bg-black/30"></div>
        <div className='absolute bottom-4 left-2  md:top-1/2 md:left-6 md:-translate-y-1/2 text-white'>
          <h1 className="text-xl sm:text-3xl md:text-5xl font-bold ">
            Mega Sale Offer</h1>
          <p className="text-xs md:text-3xl mt-4">
           Flat upto 20% Offer on All products</p>
           
          <Link
            to="/products"
            className="mt-4 inline-block bg-[#b5651d] px-4 py-1 text-sm sm:text-base md:text-lg rounded hover:bg-[#78400e] transition"
          >
            Shop Now
          </Link>
        </div>
      </div>


      <h2 className='text-center mt-3 font-semibold text-2xl text-gray-600 mb-3'>Electronics</h2>
      <div className="grid sm:grid-cols-1 md:grid-cols-3  gap-6 p-2 ">
        {electronics.slice(0, 3).map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      <h2 className='text-center mt-3 font-semibold text-2xl text-gray-600 mb-3'>Men's Clothing</h2>
      <div className="grid sm:grid-cols-1 md:grid-cols-3  gap-6 p-2">
        {clothing.slice(0, 3).map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>




  )
}

export default Home