// Banner.jsx
import React from "react";

const Banner = () => {
  return (
    <div className="h-full  ">
      {/* Hero / Banner Section */}
      <section className="bg-[#65837E] flex flex-col md:flex-row items-center justify-evenly px-6 md:px-30 py-16 ">
      {/* Left text */}
        <div className="text-white mb-8 md:mb-0 md:w-1/2">
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            Get Up To <br /><span className="text-white">50% Off</span>
          </h2>
          <p className="mb-4 text-lg">On Your Two Order's</p>
          <button className="bg-white text-[#6B8E79] px-6 py-2 rounded-lg font-semibold hover:bg-gray-200">
            Order Now
          </button>
        </div>

        <div className="relative flex items-center justify-center md:w-1/2 overflow-visible">
  {/* small background box */}
  <div className="bg-[#65837E] w-[120px] h-[120px] rounded-3xl relative z-10"></div>

  {/* big image overlapping */}
  <img
    src="monogram.png"
    alt="Monogram"
    className="w-[400px] md:w-[550px] absolute z-20"
  />
</div>



      </section>

      {/* Who We Are Section */}
      <section className="bg-[#33685E] text-white py-34 px-10 md:px-30 flex flex-col md:flex-row items-center justify-between gap-10">
  
  {/* Left text */}
  <div className="md:w-1/2 py-10" >
  <h2 className="flex items-center justify-center gap-4 font-bold text-2xl pb-6 w-full">
  <div className="h-[3px] w-[50px] bg-white"></div>
  WHO WE ARE
  <div className="h-[3px] w-[50px] bg-white"></div>
</h2>


          <ul className="space-y-4 text-sm md:text-base sie-40">
            <li>
              Community-Focused Initiatives Such As Partnerships With Local Farms Or Environmental Organizations.
            </li>
            <li>
              Social Media Integration For Sharing Photos, Reviews, And Engaging With The Veggie Burger Community.
            </li>
            <li>
              Nutritional Information Provided For Each Menu Item, Catering To Health-Conscious Customers.
            </li>
            <li>
              Wide Range Of Veggie Burger Options Including Classic, Gourmet, And Customizable Choices.
            </li>
          </ul>
          <button className="mt-6 flex items-center space-x-2 text-white hover:text-yellow-400">
            <span>Share</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path d="M15 8a3 3 0 10-2.83-4H5a3 3 0 100 6h7.17A3 3 0 1015 8z" />
            </svg>
          </button>
        </div>

        {/* Right character image */}
        <div className="md:w-4/12 flex justify-center bg-[#5C766B] rounded-3xl px-2 py-4">
  <img 
    src="emoji.png" 
    alt="Character with burger" 
    className="max-w-6/12xl md:w-64 object-contain rounded-lg" 
  />
</div>




      </section>
    </div>
  );
};

export default Banner;
