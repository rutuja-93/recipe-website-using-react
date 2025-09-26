import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-[#65837E] text-white py-12 px-6 md:px-16">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Burger Info */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <img src="/burger.png" alt="Burger Icon" className="w-8 h-8" />
            <h3 className="text-xl font-bold">Burger</h3>
          </div>
          <p className="text-sm mb-4">
            Lorem Ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
          <ul className="text-sm space-y-1">
            <li>📞 +91 9876543210</li>
            <li>📧 vasanthaparanand377@gmail.com</li>
            <li>🌐 www.theat.vadapalani, Chennai, India</li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-xl font-bold mb-4">Service</h3>
          <ul className="space-y-2 text-sm">
            <li>Burger</li>
            <li>Menu</li>
            <li>Hot Item's</li>
            <li>Services</li>
            <li>About</li>
          </ul>
        </div>

        {/* Follow Us */}
        <div>
          <h3 className="text-xl font-bold mb-4">Follow Us</h3>
          <ul className="space-y-2 text-sm">
            <li>Facebook</li>
            <li>Instagram</li>
            <li>Twitter</li>
            <li>LinkedIn</li>
          </ul>
        </div>

        {/* Subscribe */}
        <div>
          <h3 className="text-xl font-bold mb-4">Subscribe For Updates</h3>
          <div className="flex items-center bg-white rounded-full overflow-hidden">
            <input
              type="email"
              placeholder="Enter Email..."
              className="px-4 py-2 text-gray-800 w-full outline-none"
            />
            <button className="bg-[#316D62] text-white px-4 py-2 rounded-r-full hover:bg-[#274f47]">
              →
            </button>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="mt-10 border-t border-white pt-4 text-center text-sm">
        www.Burger.Com©Allrightsreserve
      </div>
    </footer>
  );
};

export default Footer;