import React from 'react'
import FourthSectionimg from "../assets/FourthSection.jpg";

function FourthSection() {
    return (
        <>
            <section className='bg-[#006342] mt-10 '>
                <div className='w-full flex h-[300px]'>

                    <div className="w-1/2 flex flex-col justify-center items-center text-center p-10">
                        <h2 className="text-white  text-4xl font-medium ">Our beloved holiday treats <br /> return</h2>
                        <p className="text-white tracking-wide text-lg mt-6 font-medium px-4" >The Sugar Plum Cheese Danish,<br /> Snowman Cookie and Cranberry Bliss <br /> Bar® are back to sweeten the season.</p>
                        <a href="" className="mt-10 inline-block border bg-white rounded-full px-4 py-1.5 font-semibold text-[#006342] hover:bg-green-50">Order now</a>
                    </div>
                    <div className='w-1/2 '>
                        <img src={FourthSectionimg} alt="" className="w-full h-full object-cover " />
                    </div>
                </div>
            </section>
        </>
    )
}

export default FourthSection