import React from 'react';

const ServiceProcess = () => {
  return (
    <div className="bg-[#33685E] py-6 px-2 md:px-20 text-white">
      {/* Section Title */}
      <h2 className="text-3xl font-bold text-center mb-10">HOW DOES IT WORKS</h2>

      {/* Steps */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 text-center">
        {/* Step 1 */}
        <div className="bg-white text-gray-800 p-6 rounded-lg shadow-md">
  <div className="bg-[#65837E] p-4 rounded-full inline-block mb-4">
    <img
      src="/breakfast.png"
      alt="Choose Your Meals"
      className="w-20 h-20 object-contain"
    />
  </div>
  <h3 className="text-xl font-semibold text-[#32c9ad] mb-2">Choose Your Meals</h3>
  <p className="text-gray-600">
    Meals Are More Enjoyable When You’re With Others. Invite A Friend To Join You Or Look For Shared Meals At Senior Centers Or Places Of Worship.
  </p>
</div>

        {/* Step 2 */}
        <div className="bg-white text-gray-800 p-6 rounded-lg shadow-md">
        <div className="bg-[#65837E] p-4 rounded-full inline-block mb-4">
            <img
              src="/track.png"
              alt="Track Order"
              className="w-20 h-20 object-contain"
            />
          </div>
          <h3 className="text-xl font-semibold text-[#32c9ad] mb-2">Track Order</h3>
          <p className="text-gray-600">
            Order Taking – Is A Process Of Recording Orders Accurately, Sending It To The Kitchen, And Delivering The Same.
          </p>
        </div>

        {/* Step 3 */}
        <div className="bg-white text-gray-800 p-6 rounded-lg shadow-md">
  <div className="bg-[#65837E] p-4 rounded-full inline-block mb-4">
            <img
              src="/recieved.png"
              alt="Collect Order"
              className="w-20 h-20 object-contain"
            />
          </div>
          <h3 className="text-xl font-semibold text-[#32c9ad] mb-2">Collect Order</h3>
          <p className="text-gray-600">
            Go To The Store Or Other Affiliated Location To Pick Up The Items You Need Instead Of Having Them Shipped.
          </p>
        </div>
      </div>



  {/* Testimonials Section */}
<div className=" to-[#65837E] py-28 px-4 md:px-16  text-white text-center rounded-lg overflow-hidden">
  <h2 className="text-3xl font-bold mb-10">WHAT OUR CUSTOMER SAYS</h2>

  <div className="relative flex justify-center items-center">
    {/* Left Card */}
    <div className="bg-white text-gray-800 p-6 rounded-4xl shadow-lg w-[350px] h-[300px] translate-x-[-50%] z-0 hidden md:block">
      <p className="text-sm mb-4">
        The Service Was Quick As Well When We Arrived, The Restaurant Received The Order And Prepared The Food, The Driver Picking It Up And Delivery Time Was...
      </p>
      <div className="font-semibold">— Reviewer Name</div>
    </div>

    {/* Center Card */}
    <div className="bg-white text-gray-800 p-8 rounded-4xl shadow-lg w-[500px] h-[300px] z-10  mx-4">
      <div className="bg-[#65837E] p-3 rounded-full inline-block mb-4">
        <img src="/quote.png" alt="Quote" className="w-10 h-10 object-contain" />
      </div>
      <p className="text-base mb-4">
        The Service Was Rather Quick As Well Between The Time The Restaurant Received The Order And Prepared The Food, The Driver Picking It Up And Delivery Time Was Great!
      </p>
      <div className="font-semibold text-[#316D62]">Marian Mahata</div>
      <div className="text-sm text-gray-500">Owner Of XYZ Company</div>
    </div>

    {/* Right Card */}
    <div className="bg-white text-gray-800 p-6 rounded-4xl shadow-lg w-[350px] h-[300px] translate-x-[50%] z-0 hidden md:block">
      <p className="text-sm mb-4">
        The Service Was Rather Quick As Well When The Restaurant Received The Order And Prepared The Food, The Driver Picking It Up And Delivery Time Was...
      </p>
      <div className="font-semibold">— Reviewer Name</div>
    </div>
  </div>

  {/* Navigation Arrows */}
  <div className="mt-8 flex justify-center gap-4">
    <button className="w-8 h-8 bg-white text-[#316D62] rounded-full hover:bg-gray-200">&lt;</button>
    <button className="w-8 h-8 bg-white text-[#316D62] rounded-full hover:bg-gray-200">&gt;</button>
  </div>
</div>
</div>

  );
};

export default ServiceProcess;