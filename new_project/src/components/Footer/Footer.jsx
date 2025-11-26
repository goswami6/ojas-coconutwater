import React from "react";
import logo from "../../assets/footer1.png";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer
       className="w-full bg-gradient-to-r from-green-600 to-green-800 text-white py-12 px-6 md:px-20
  rounded-t-[40px]"
    >
      {/* Top Section */}
      <div className="flex flex-col md:flex-row justify-between gap-10">

        {/* Logo Section */}
      <div className="space-y-4">
  <div className="flex flex-col items-start space-y-1"> 
  <img
    src={logo}
    alt="logo"
    className="w-28 md:w-32 object-contain"
  />

  <p className="text-white font-semibold text-sm leading-tight">
    Your Health, Our Mission
  </p>

  <p className="text-white text-xs leading-tight ">
    Coconut Water
  </p>
</div>


  {/* Existing text */}
  <p className="text-white/80 text-sm">
    Delivering fresh quality & natural products every day.
  </p>

  {/* NEW LINES */}
  
</div>


        {/* Navigation Links */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-10 text-sm">

          <div>
            <h3 className="font-semibold mb-3 text-white text-lg">Products</h3>
            <ul className="space-y-2">
              
              <li><Link to="//tender-coconut-water" className="hover:text-gray-200">
  Tender Coconut
</Link></li>
               
             
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3 text-white text-lg">Company</h3>
            <ul className="space-y-2">
            <li>
  <Link to="/about" className="hover:text-gray-200">
    Our Story
  </Link>
</li>

<li>
  <Link to="/know-more" className="hover:text-gray-200">
    Know More
  </Link>
</li>

<li>
  <Link to="/contact" className="hover:text-gray-200">
    Contact Us
  </Link>
</li>

            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3 text-white text-lg">Legal</h3>
            <ul className="space-y-2">
              <li><Link to="/privacy-policy" className="hover:text-gray-200">
  Privacy Policy
</Link></li>
                <Link to="/terms-conditions" className="hover:text-gray-200">
    Terms of Use
  </Link>
              
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Section */}
      <div className="mt-12 flex flex-col md:flex-row justify-between items-center border-t border-white/20 pt-6 text-sm">
        
        <p className="text-white/80">
          © 2025 YourBrand. All Rights Reserved.
        </p>

        {/* Social Icons */}
 <div className="flex gap-4 mt-4 md:mt-0">

  <a
    href="#"
    className="p-3 rounded-full bg-[#EAF6E6] text-[#2F6C2F] hover:bg-[#7FBF6A] hover:text-white transition-all duration-300 shadow-sm"
  >
    <FaFacebookF size={18} />
  </a>

  <a
    href="#"
    className="p-3 rounded-full bg-[#EAF6E6] text-[#2F6C2F] hover:bg-[#7FBF6A] hover:text-white transition-all duration-300 shadow-sm"
  >
    <FaInstagram size={18} />
  </a>

  <a
    href="#"
    className="p-3 rounded-full bg-[#EAF6E6] text-[#2F6C2F] hover:bg-[#7FBF6A] hover:text-white transition-all duration-300 shadow-sm"
  >
    <FaXTwitter size={18} />
  </a>

  <a
    href="#"
    className="p-3 rounded-full bg-[#EAF6E6] text-[#2F6C2F] hover:bg-[#7FBF6A] hover:text-white transition-all duration-300 shadow-sm"
  >
    <FaYoutube size={18} />
  </a>

</div>

      </div>
    </footer>
  );
};

export default Footer;
