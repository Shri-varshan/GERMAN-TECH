import React from 'react';

const Banner = () => {
  return (
    <section className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white p-12 rounded-lg shadow-lg max-w-7xl mx-auto my-8">
      <h2 className="text-4xl font-bold mb-4">About German Tech</h2>
      <p className="text-lg leading-relaxed">
        Founded in 2010, German Tech has grown into the premier workshop specializing in German automobiles. 
        With over a decade of experience, our expert team ensures the best service for your Audi, VW, and more. 
        Our commitment is to quality, trust, and precision in every repair and maintenance service.
      </p>
    </section>
  );
};

export default Banner;
