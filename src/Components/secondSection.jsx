import React from 'react'
import SecondSection from "../assets/SecondSection.jpg";

function secondSection() {
    return (
        <>
            <section className='bg-[#F5F1EB] mt-10 h-[430px]'>
                <div className='w-full flex'>

                    <div className="w-1/2 flex flex-col justify-center items-center text-center p-10">
                        <h2 className="text-[#006342]  text-4xl font-medium ">Holiday flavors are in town!</h2>
                        <p className="text-[#006342]  tracking-wide text-lg mt-6 font-medium px-4" >Treat yourself to classic flavors like <br />peppermint, caramel brulée and sugar <br /> cookie, and savor the season of joy.</p>
                        <a href="" className="mt-10 inline-block border border-[#006342] rounded-full px-4 py-1.5 font-semibold text-[#006342] hover:bg-green-50">See the holiday menu</a>
                    </div>
                    <div className='w-1/2 h-[400px]'>
                        <img src={SecondSection} alt="" className="w-full h-full object-cover mt-4" />
                    </div>
                </div>
            </section>
        </>
    )
}

export default secondSection