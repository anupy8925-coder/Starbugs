import React from 'react'
import ThirdSectionimg from "../assets/ThirdSection.jpg";

function ThirdSection() {
  return (
      <>
      <section className='bg-[#bf0d3e] mt-10 h-[280px]'>
          <div className='w-full flex'>
              <div className='w-1/2 '>
                  <img src={ThirdSectionimg} alt=""  className="w-full  object-cover mt-4"/>
              </div>
              <div className="w-1/2 flex flex-col justify-center items-center text-center p-10">
                  <h2 className=" text-white text-4xl font-medium ">The gift of merry moments</h2>
                  <p  className="text-white tracking-wide text-lg mt-6 font-medium px-4" >Handpick a Starbucks eGift Card and add  <br />a little extra happy to their holidays.</p>
                  <a href=""  className="mt-10 inline-block border border-white bg-white rounded-full px-4 py-1.5 font-semibold text-[#006342] hover:bg-green-50">Send an eGift</a>
              </div>
          </div>
      </section>
      </>
  )
}

export default ThirdSection