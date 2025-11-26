import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/logo4.png";

export default function Header() {
  const [openMenu, setOpenMenu] = useState(false);
  const [openProductsDesktop, setOpenProductsDesktop] = useState(false);
  const [openProductsMobile, setOpenProductsMobile] = useState(false);
  const desktopRef = useRef(null);

  // Close desktop dropdown if clicked outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (desktopRef.current && !desktopRef.current.contains(event.target)) {
        setOpenProductsDesktop(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="w-full bg-white sticky top-0 left-0 z-50 shadow-sm">
      <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[#7FBF6A] opacity-60 blur-[4px]"></div>
  <nav className="w-full px-6 md:px-[75px] flex items-center justify-between py-4">
    {/* Logo */}
    <Link to="/" className="flex items-center">
      <img src={logo} alt="logo" className="w-28 md:w-[72px] object-contain" />
    </Link>

    {/* Desktop Menu */}
    <ul
      className="hidden md:flex items-center gap-10 text-[#2F6C2F] font-medium"
      ref={desktopRef}
    >
      {/* Products Dropdown */}
      <li className="relative cursor-pointer">
        <button
          onClick={() => setOpenProductsDesktop(!openProductsDesktop)}
          className="hover:text-[#7FBF6A] flex items-center gap-1"
        >
          Our Products <span>{openProductsDesktop ? "▲" : "▼"}</span>
        </button>

        {openProductsDesktop && (
          <ul className="absolute left-0 mt-3 bg-white text-[#2F6C2F] shadow-lg p-4 rounded-lg w-56 border border-[#e8f5e4] z-50">
            <li className="py-2">
              <Link
                to="/tender-coconut-water"
                className="hover:text-[#7FBF6A] block"
                onClick={() => setOpenProductsDesktop(false)}
              >
                Tender Coconut Water
              </Link>
            </li>
          </ul>
        )}
      </li>

      <li>
        <Link to="/about" className="hover:text-[#7FBF6A]">
          About Us
        </Link>
      </li>
      <li>
        <Link to="/know-more" className="hover:text-[#7FBF6A]">
          Know More
        </Link>
      </li>
      <li>
        <Link to="/contact" className="hover:text-[#7FBF6A]">
          Contact Us
        </Link>
      </li>
    </ul>

    {/* Mobile Hamburger */}
    <button
      className="md:hidden text-[#2F6C2F] text-3xl"
      onClick={() => setOpenMenu(!openMenu)}
    >
      ☰
    </button>
  </nav>

  {/* Mobile Menu */}
  {openMenu && (
    <div className="md:hidden absolute top-[80px] left-0 w-full bg-white shadow-xl p-6 z-40 border-t border-[#e8f5e4]">
      <ul className="space-y-4 text-[#2F6C2F] font-medium">
        {/* Mobile Products Dropdown */}
        <li>
          <button
            className="w-full text-left flex justify-between items-center"
            onClick={() => setOpenProductsMobile(!openProductsMobile)}
          >
            Our Products <span>{openProductsMobile ? "▲" : "▼"}</span>
          </button>

          {openProductsMobile && (
            <ul className="mt-2 ml-4 space-y-2 text-sm text-[#2F6C2F]">
              <li>
                <Link
                  className="hover:text-[#7FBF6A]"
                  to="/tender-coconut-water"
                >
                  Tender Coconut Water
                </Link>
              </li>
            </ul>
          )}
        </li>

        <li>
          <Link className="hover:text-[#7FBF6A]" to="/about">
            About Us
          </Link>
        </li>
        <li>
          <Link className="hover:text-[#7FBF6A]" to="/know-more">
            Know More
          </Link>
        </li>
        <li>
          <Link className="hover:text-[#7FBF6A]" to="/contact">
            Contact Us
          </Link>
        </li>
      </ul>
    </div>
  )}
</header>

  );
}
