import React from 'react';

const Home = () => {
  return (
    <section className="bg-gray-100 min-h-screen flex items-center justify-center">
      <div className="text-center p-8">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-4">
          Welcome to German Tech
        </h1>
        <p className="text-lg md:text-xl text-gray-600 mb-6">
          Premium Automotive Services for German Cars
        </p>
        <button className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition">
          Learn More
        </button>
      </div>
    </section>
  );
};

export default Home;
