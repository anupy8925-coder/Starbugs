import React from 'react'
import SixSectionimg from "../assets/SixSection.jpg";

function SixSection() {
    return (
        <>
            <section className='bg-[#006342] mt-10 '>
                <div className='w-full flex h-[430px]'>

                    <div className="w-1/2 flex flex-col justify-center items-center text-center p-10">
                        <h2 className="text-white  text-4xl font-medium ">Holiday gifting made easy with Starbucks® Shop</h2>
                        <p className="text-white  tracking-wide text-lg mt-6 font-medium px-4" >Discover a selection of coffee, drinkware <br /> and apparel—including the cutest <br /> Bearista™ merch—in our online retail <br /> store. Plus, exclusive offerings you won't <br /> find anywhere else.</p>
                        <a href="" className="mt-10 inline-block border bg-[#006342] rounded-full px-6 py-1.5 font-semibold text-white hover:bg-green-300">Shop now</a>
                    </div>
                    <div className='w-1/2 h-[400px]'>
                        <img src={SixSectionimg} alt="" className="w-full h-full object-cover mt-4" />
                    </div>
                </div>
            </section>
        </>
    )
}

export default SixSection