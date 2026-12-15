
import React from 'react'
import FifthSectionimg from "../assets/FifthSection.jpg";

function FifthSection() {
  return (
    <>
      <section className='bg-[#006342] mt-6 md:mt-10'>

        <div className='w-full flex flex-col md:flex-row'>

          {/* Image Section */}
          <div className="w-full md:w-1/2 h-[250px] sm:h-[350px] md:h-[400px]">

            <img src={FifthSectionimg} alt="Starbucks Holiday Blend Album" className="w-full h-full object-cover" />

          </div>

          {/* Text Section */}
          <div className="w-full md:w-1/2 flex flex-col justify-center items-center text-center px-5 py-10 sm:px-10 md:p-10">

            <h2 className="text-white text-2xl sm:text-3xl md:text-4xl font-medium">
              The holidays just got a new album
            </h2>

            <p className="text-white tracking-wide text-sm sm:text-base md:text-lg mt-5 md:mt-6 font-medium px-2">
              The Starbucks® Holiday Blend album is
              here, with festive new recordings from
              established and rising artists, plus one
              original track.
            </p>

            {/* Button */}
            <a href="https://www.starbucks.com/" className="mt-8 md:mt-10 inline-block border border-white bg-white rounded-full px-5 py-2 font-semibold text-[#006342] hover:bg-green-50 transition">
              Listen now
            </a>

          </div>

        </div>

      </section>
    </>
  )
}

export default FifthSection
