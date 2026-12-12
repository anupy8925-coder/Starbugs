import React from 'react'
import Heroimg from "../assets/Heroimg.jpg";

function Hero() {
  return (
<>
<section className='bg-[#F5F1EB] mt-10 '>
    <div className='w-full flex'>
        <div className='w-1/2 h-[400px]'>
            <img src={Heroimg} alt=""  className="w-full h-full object-cover mt-4"/>
        </div>
        <div className="w-1/2 flex flex-col justify-center items-center text-center p-10">
            <h2 className="text-[#006342]  text-4xl font-medium ">Try the Snowcap Marshmallow Collection</h2>
            <p  className="text-[#006342]  tracking-wide text-lg mt-6 font-medium px-4" >Hot chocolate, mocha and matcha—all <br />your favorite drinks to cozy up to, now <br /> blanketed in an irresistibly pillowy layer <br />of gooey marshmallow cold foam and <br /> crispy cookie topping.</p>
            <a href=""  className="mt-20 inline-block border border-[#006342] rounded-full px-4 py-1.5 font-semibold text-[#006342] hover:bg-green-50">Find your favorite</a>
        </div>
    </div>
</section>
</>
  )
}

export default Hero