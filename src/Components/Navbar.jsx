
import React, { useState } from "react";
import logo from "../assets/starbug.svg";
import { FaLocationDot } from "react-icons/fa6";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className="w-full bg-white border-b border-gray-200">

        <div className="flex justify-between items-center px-5 md:px-8 h-[85px]">

          {/* Left Side */}
          <div className="flex items-center gap-10">

            {/* Logo */}
            <div className="w-[50px] h-[50px]">
              <Link to="/">
                <img src={logo} alt="logo" className="w-full h-full" />
              </Link>
            </div>

            {/* Desktop Navigation */}
            <ul className="hidden md:flex gap-5 lg:gap-7 items-center">

              <li>
                <Link to="/menu" className="font-bold text-sm tracking-wider hover:text-[#00754A]">
                  MENU
                </Link>
              </li>

              <li>
                <Link to="/rewards" className="font-bold text-sm tracking-wider hover:text-[#00754A]">
                  REWARDS
                </Link>
              </li>

              <li>
                <Link to="/shop" className="font-bold text-sm tracking-wider hover:text-[#00754A]">
                  STARBUCKS® SHOP
                </Link>
              </li>

              <li>
                <Link to="/gift-cards" className="font-bold text-sm tracking-wider hover:text-[#00754A]">
                  GIFT CARDS
                </Link>
              </li>

            </ul>
          </div>

          {/* Desktop Right Side */}
          <div className="hidden md:flex gap-4 lg:gap-6 items-center">

            <Link to="/find-cafe" className="flex items-center gap-1 hover:text-[#00754A]">
              <FaLocationDot />
              <span className="font-bold text-sm">Find a cafe</span>
            </Link>

            <Link to="/signin" className="border border-black rounded-full px-4 py-1.5 text-sm font-bold hover:bg-gray-200">
              Sign in
            </Link>

            <Link to="/join" className="bg-black text-white rounded-full px-4 py-1.5 text-sm font-bold hover:bg-gray-600">
              Join now
            </Link>

          </div>

          {/* Mobile Hamburger Button */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>

        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 px-6 py-6">

            <ul className="flex flex-col gap-6">

              <li>
                <Link to="/menu" onClick={() => setMenuOpen(false)}>
                  MENU
                </Link>
              </li>

              <li>
                <Link to="/rewards" onClick={() => setMenuOpen(false)}>
                  REWARDS
                </Link>
              </li>

              <li>
                <Link to="/shop" onClick={() => setMenuOpen(false)}>
                  STARBUCKS® SHOP
                </Link>
              </li>

              <li>
                <Link to="/gift-cards" onClick={() => setMenuOpen(false)}>
                  GIFT CARDS
                </Link>
              </li>

              <hr />

              <li>
                <Link to="/find-cafe" className="flex items-center gap-2" onClick={() => setMenuOpen(false)}>
                  <FaLocationDot />
                  Find a cafe
                </Link>
              </li>

              <li>
                <Link to="/signin" onClick={() => setMenuOpen(false)}
                  className="inline-block border border-black rounded-full px-5 py-2">
                  Sign in
                </Link>
              </li>

              <li>
                <Link to="/join" onClick={() => setMenuOpen(false)}
                  className="inline-block bg-black text-white rounded-full px-5 py-2">
                  Join now
                </Link>
              </li>

            </ul>

          </div>
        )}

      </nav>
    </>
  );
}

export default Navbar;
