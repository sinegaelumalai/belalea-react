import { useState } from "react";
import { motion } from "framer-motion";
import { HiOutlineSearch, HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 w-full bg-white  z-50"
    >
      <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">

        {/* Logo */}
        <Link to="/">
          <img src={logo} alt="logo" className="w-40 lg:w-48" />
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex items-center gap-10 text-[#1f4b63] font-semibold">
          <Link to="/about">About</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        {/* Desktop Right */}
        <div className="hidden lg:flex items-center gap-4">
          <button className="w-12 h-12 rounded-full bg-[#8fc89a] flex items-center justify-center text-white text-xl">
            <HiOutlineSearch />
          </button>

            <Link
              to="/contact"
              className="border rounded-full px-6 py-3 flex items-center gap-3 hover:shadow-md transition"
            >
              <div className="w-10 h-10 rounded-full bg-[#21465B]"></div>

              <span className="text-[#21465B] font-medium">
                Контакты
              </span>
            </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-3xl text-[#21465B] mr-4"
        >
          {menuOpen ? <HiOutlineX /> : <HiOutlineMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="lg:hidden bg-white px-6 pb-6"
        >
          <div className="flex flex-col gap-5 text-[#21465B] font-semibold">

            <Link to="/about" onClick={() => setMenuOpen(false)}>
              About
            </Link>

            <Link to="/shop" onClick={() => setMenuOpen(false)}>
              Shop
            </Link>

            <Link to="/blog" onClick={() => setMenuOpen(false)}>
              Blog
            </Link>

            <Link to="/contact" onClick={() => setMenuOpen(false)}>
              Contact
            </Link>

            <button className="mt-3 w-full rounded-lg bg-[#8fc89a] text-white py-3 flex justify-center items-center gap-2">
              <HiOutlineSearch />
              Search
            </button>

          </div>
        </motion.div>
      )}
    </motion.header>
  );
};

export default Navbar;