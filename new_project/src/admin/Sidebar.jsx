import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FiChevronDown,
  FiChevronUp,
  FiHome,
  FiGrid,
  FiSettings,
  FiStar,
  FiAward,
  FiUser,
  FiMail,
  FiPackage

} from "react-icons/fi";

export default function AdminSidebar({ logout }) {
  const [openHomeMenu, setOpenHomeMenu] = useState(true);
  const [openAboutMenu, setOpenAboutMenu] = useState(false);
  const [openContactMenu, setOpenContactMenu] = useState(false); // FIXED
  const [openProductMenu, setOpenProductMenu] = useState(false);

  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <aside
      className="
        hidden md:flex flex-col w-67 
        bg-gradient-to-b from-[#2F6C2F] to-[#1D4A23]
        text-white fixed top-0 left-0 h-full
        p-6 overflow-y-auto z-20
        shadow-2xl border-r border-[#3A7A3A]/40
      "
    >
      {/* Logo Area */}
      <div className="flex items-center gap-3 mb-10">
        <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center shadow">
          <FiGrid size={20} />
        </div>
        <h2 className="text-2xl font-bold tracking-wide drop-shadow-md">
          Admin Panel
        </h2>
      </div>

      {/* Navigation */}
      <nav className="space-y-5">
        
        {/* Dashboard */}
        <Link
          to="/admin"
          className={`
            flex items-center gap-3 px-3 py-2 rounded-lg transition-all
            ${isActive("/admin") ? "bg-white/20 shadow-md" : "hover:bg-white/10"}
          `}
        >
          <FiHome size={18} />
          <span>Dashboard</span>
        </Link>

        {/* ---------------- HOME PAGE EDITOR ---------------- */}
        <div>
          <button
            onClick={() => setOpenHomeMenu(!openHomeMenu)}
            className="
              flex items-center justify-between w-full
              px-3 py-2 rounded-lg hover:bg-white/10 transition-all
            "
          >
            <span className="flex items-center gap-3">
              <FiSettings size={18} />
              Home Page Editor
            </span>
            {openHomeMenu ? <FiChevronUp /> : <FiChevronDown />}
          </button>

          {openHomeMenu && (
            <div className="ml-4 mt-3 space-y-2 border-l pl-3 border-white/20">
              <Link to="/admin/cms/hero" className="block px-3 py-1 hover:text-[#C8E7C7]">Hero Section</Link>
              <Link to="/admin/cms/slider" className="block px-3 py-1 hover:text-[#C8E7C7]">Background Slider</Link>
              <Link to="/admin/cms/story" className="block px-3 py-1 hover:text-[#C8E7C7]">Story Section</Link>
              <Link to="/admin/cms/product-section" className="block px-3 py-1 hover:text-[#C8E7C7]">Product Section</Link>
              <Link to="/admin/cms/certification" className="block px-3 py-1 hover:text-[#C8E7C7]">Certification</Link>
              <Link to="/admin/cms/testimonials" className="block px-3 py-1 hover:text-[#C8E7C7]">Testimonials</Link>
              <Link to="/admin/cms/benefits" className="block px-3 py-1 hover:text-[#C8E7C7]">Benefits</Link>
              <Link to="/admin/cms/highlight" className="block px-3 py-1 hover:text-[#C8E7C7]">Highlight Cards</Link>
            </div>
          )}
        </div>

        {/* ---------------- ABOUT EDITOR MENU ---------------- */}
        <div>
          <button
            onClick={() => setOpenAboutMenu(!openAboutMenu)}
            className="
              flex items-center justify-between w-full
              px-3 py-2 rounded-lg hover:bg-white/10 transition-all
            "
          >
            <span className="flex items-center gap-3">
              <FiUser size={18} />
              About Editor
            </span>
            {openAboutMenu ? <FiChevronUp /> : <FiChevronDown />}
          </button>

          {openAboutMenu && (
            <div className="ml-4 mt-3 space-y-2 border-l pl-3 border-white/20">
              <Link to="/admin/cms/about-hero" className="block px-3 py-1 hover:text-[#C8E7C7]">About Section</Link>
              <Link
  to="/admin/cms/vision-values"
  className={`block px-3 py-1 rounded-md ${
    isActive("/admin/cms/vision-values")
      ? "text-[#C8E7C7] font-semibold bg-white/10 shadow-sm"
      : "hover:text-[#C8E7C7]"
  }`}
>
  Vision & Values Editor
</Link>

              {/* <Link to="/admin/cms/mission" className="block px-3 py-1 hover:text-[#C8E7C7]">Mission Section</Link>
              <Link to="/admin/cms/vision" className="block px-3 py-1 hover:text-[#C8E7C7]">Vision Section</Link>
              <Link to="/admin/cms/team" className="block px-3 py-1 hover:text-[#C8E7C7]">Team Section</Link> */}
            </div>
          )}
        </div>
{/* --------------------- PRODUCT EDITOR DROPDOWN --------------------- */}
<div>
  <button
    onClick={() => setOpenProductMenu(!openProductMenu)}
    className="
      flex items-center justify-between w-full
      px-3 py-2 rounded-lg hover:bg-white/10 transition-all
    "
  >
    <span className="flex items-center gap-3">
      <FiPackage size={18} />
      Product Editor
    </span>
    {openProductMenu ? <FiChevronUp /> : <FiChevronDown />}
  </button>

  {openProductMenu && (
    <div className="ml-4 mt-3 space-y-2 border-l pl-3 border-white/20">

      {/* <Link
        to="/admin/cms/products"
        className={`
          block px-3 py-1 rounded-md 
          ${
            isActive("/admin/cms/products")
              ? "text-[#C8E7C7] font-semibold bg-white/10 shadow-sm"
              : "hover:text-[#C8E7C7]"
          }
        `}
      >
        Product Listing Editor
      </Link> */}

      <Link
        to="/admin/cms/products"
        className="
          block px-3 py-1 rounded-md 
          hover:text-[#C8E7C7]
        "
      >
        Add New Product
      </Link>

    </div>
  )}
</div>

        {/* ---------------- CONTACT EDITOR MENU ---------------- */}
        <div>
          <button
            onClick={() => setOpenContactMenu(!openContactMenu)}
            className="
              flex items-center justify-between w-full
              px-3 py-2 rounded-lg hover:bg-white/10 transition-all
            "
          >
            <span className="flex items-center gap-3">
              <FiMail size={18} />
              Contact Editor
            </span>
            {openContactMenu ? <FiChevronUp /> : <FiChevronDown />}
          </button>

          {openContactMenu && (
            <div className="ml-4 mt-3 space-y-2 border-l pl-3 border-white/20">
              
              <Link
                to="/admin/cms/contact"
                className="block px-3 py-1 hover:text-[#C8E7C7]"
              >
                Contact Page Editor
              </Link>

              <Link
                to="/admin/cms/messages"
                className="block px-3 py-1 hover:text-[#C8E7C7]"
              >
                Contact Messages
              </Link>

              {/* <Link to="/admin/cms/faq" className="block px-3 py-1 hover:text-[#C8E7C7]">FAQ Section</Link>
              <Link to="/admin/cms/support" className="block px-3 py-1 hover:text-[#C8E7C7]">Support Info</Link> */}
            </div>
          )}
        </div>

      </nav>

      {/* Logout */}
      {/* <button
        onClick={logout}
        className="
          mt-auto bg-red-500 hover:bg-red-600
          px-4 py-2 rounded-lg shadow-md tracking-wide text-sm font-medium
          transition-all
        "
      >
        Logout
      </button> */}
    </aside>
  );
}
