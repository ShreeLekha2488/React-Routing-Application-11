import React from 'react'
import logo from "../assets/logo.png";

function About() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 text-gray-700">

      <h1 className="text-center mt-3 font-semibold text-2xl text-gray-600 mb-3">
        About Us
      </h1>
      <div className="flex items-center justify-center mb-3 gap-2">
        <p>Welcome to</p>
        <img src={logo} alt="logo" className="h-10" />
        <h1 className="font-bold text-lg">Mega Shoppee</h1>
      </div>
      <div className="space-y-4 text-sm sm:text-base leading-relaxed">
        <p>
          Mega Shoppee brings you exciting offers and unbeatable
          deals on a wide range of products including electronics,
          fashion, home essentials, and more. Our offers page is designed
          to help customers save more with exclusive discounts, seasonal sales,
          and special combo deals while enjoying a smooth and easy shopping experience.
     
          Provide quality products at affordable prices.
          Create a smooth and easy shopping experience.
          Ensure customer satisfaction with every purchase.
          Make online shopping convenient for everyone.
        </p>
       
      </div>
    </div>
  );
}

export default About;