import React from 'react'
import footerData from "../Data/FooterData";
import {
  FaSpotify,
  FaFacebook,
  FaPinterest,
  FaInstagram,
  FaYoutube,
  FaTwitter
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-white px-4 py-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-5">
        {footerData.map((item, index) => (
          <div key={index}>
            <h2 className="text-xl font-semibold mb-5">
              {item.title}
            </h2>

            <ul className="space-y-5 text-gray-600">
              {item.links.map((link, i) => (
                <li key={i} className="cursor-pointer hover:text-black">
                  {link}
                </li>
              ))}


            </ul>

          </div>
        ))}
      </div>

      <hr className="border-gray-300 my-12" />

      <div className="flex items-center gap-6 text-3xl text-black">

        <FaSpotify className="cursor-pointer" />
        <FaFacebook className="cursor-pointer" />
        <FaPinterest className="cursor-pointer" />
        <FaInstagram className="cursor-pointer" />
        <FaYoutube className="cursor-pointer" />
        <FaTwitter className="cursor-pointer" />

      </div>
      <div className="mt-12 flex flex-col gap-8 text-lg text-gray-800">
        <a href="#" className="hover:underline">
          Privacy Notice
        </a>

        <a href="#" className="hover:underline">
          Consumer Health Privacy Notice
        </a>

        <a href="#" className="hover:underline">
          Terms of Use
        </a>

        <a href="#" className="hover:underline">
          Do Not Sell or Share My Personal Information
        </a>

        <a href="#" className="hover:underline">
          Starbucks Transparency in Supply Chains Statement
        </a>

        <a href="#" className="hover:underline">
          Accessibility
        </a>

        <a href="#" className="hover:underline">
          Cookie Preferences
        </a>

      </div>
      <p className="mt-14 mb-8 text-gray-500 text-lg">
        © 2026 Starbucks Coffee Company. All rights reserved.
      </p>




    </footer>
  )
}

export default Footer