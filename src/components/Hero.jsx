import React from 'react';

const Hero = () => {
  return (
    <section className="relative bg-[#316D62] text-white overflow-hidden">
      <div className="container mx-auto px-6 py-16 flex flex-col-reverse lg:flex-row items-center justify-between">
        
        {/* Left Content */}
        <div className="lg:w-1/2 flex flex-col gap-4 mb-10 lg:mb-0">
  <div className="w-max inline-block bg-white text-[#316D62] px-4 py-2 rounded-2xl font-semibold shadow-lg">
    ★★★★☆ 4.5 | <br />5k Happy Reviews
  </div>

  <h2 className="text-xl md:text-2xl font-medium">Crispy, Crunchy, Veggie Deliciousness!</h2>
  <h1 className="text-3xl md:text-5xl font-bold">Burgers That <br />Love the Earth!</h1>

  <div className="flex gap-4 mt-4">
    <button className="bg-white text-[#316D62] px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
      Explore
    </button>
    <button className="flex items-center gap-2 border border-white px-4 py-3 rounded-lg hover:bg-white hover:text-[#316D62] transition">
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-4.586-2.715A1 1 0 009 9.118v5.764a1 1 0 001.166.986l4.586-2.715a1 1 0 000-1.732z" />
      </svg>
      Play Demo
    </button>
  </div>
</div>


        {/* Right Burger Image */}
        <div className="lg:w-1/2 relative flex justify-center mb-10 lg:mb-0 shadow-2xl p-4 bg-#316D62 rounded-4xl">
  <img
    src="/hero loga.png"
    alt="Burger"
    className="w-full max-w-md lg:max-w-xl z-10 relative rounded-2xl"
  />

          {/* Discount Badge */}
          <div className="absolute top-18 left-1/7 -translate-x-1/2 bg-white text-[#316D62] px-4 py-2 rounded-2xl font-bold shadow-lg w-max text-sm text-center">
  75% <br />
  OFF
</div>



          {/* Decorative Circles */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-white/20 rounded-full -z-10"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full -z-10"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
