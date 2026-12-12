
import logo from "../assets/starbug.svg";
import { FaLocationDot } from "react-icons/fa6";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <>
      <nav className="h-[100px] w-full bg-white border-b border-gray-200 pt-5">
        <div className="flex justify-between items-center mx-6">

          <div className="flex gap-10">

            {/* Logo */}
            <div className="w-[55px] h-[55px]">
              <Link to="/">
                <img src={logo} alt="logo" />
              </Link>
            </div>

            {/* Navigation Links */}
            <ul className="flex gap-5 items-center">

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

          {/* Right Side */}
          <div className="flex gap-6 items-center">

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
        </div>
      </nav>
    </>
  )
}

export default Navbar
