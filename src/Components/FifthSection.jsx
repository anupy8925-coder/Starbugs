import React from 'react'
import FifthSectionimg from "../assets/FifthSection.jpg";

function FifthSection() {
  return (
     <>
          <section className='bg-[#006342] mt-10'>
              <div className='w-full flex'>
                  <div className='w-1/2 '>
                      <img src={FifthSectionimg} alt=""  className="w-full  object-cover mt-4"/>
                  </div>
                  <div className="w-1/2 flex flex-col justify-center items-center text-center p-10">
                      <h2 className=" text-white text-4xl font-medium ">The holidays just got a new album</h2>
                      <p  className="text-white tracking-wide text-lg mt-6 font-medium px-4" >The Starbucks® Holiday Blend album is <br /> here, with festive new recordings from <br />established and rising artists, plus one <br /> original track.</p>
                      <a href=""  className="mt-10 inline-block border border-white bg-white rounded-full px-4 py-1.5 font-semibold text-[#006342] hover:bg-green-50">Listen now</a>
                  </div>
              </div>
          </section>
          </>
  )
}

export default FifthSection