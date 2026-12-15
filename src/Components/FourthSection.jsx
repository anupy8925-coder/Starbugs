
import React from 'react'
import FourthSectionimg from "../assets/FourthSection.jpg";

function FourthSection() {
    return (
        <>
            <section className='bg-[#006342] mt-6 md:mt-10'>

                <div className='w-full flex flex-col md:flex-row'>

                    {/* Text Section */}
                    <div className="w-full md:w-1/2 flex flex-col justify-center items-center text-center px-5 py-10 sm:px-10 md:p-10">

                        <h2 className="text-white text-2xl sm:text-3xl md:text-4xl font-medium">
                            Our beloved holiday treats return
                        </h2>

                        <p className="text-white tracking-wide text-sm sm:text-base md:text-lg mt-5 md:mt-6 font-medium px-2">
                            The Sugar Plum Cheese Danish,
                            Snowman Cookie and Cranberry Bliss
                            Bar® are back to sweeten the season.
                        </p>

                        <a href="https://www.starbucks.com/menu" className="mt-8 md:mt-10 inline-block border border-white bg-white rounded-full px-5 py-2 font-semibold text-[#006342] hover:bg-green-50 transition">
                            Order now
                        </a>

                    </div>

                    {/* Image Section */}
                    <div className="w-full md:w-1/2 h-[250px] sm:h-[350px] md:h-[400px]">

                        <img src={FourthSectionimg} alt="Holiday treats" className="w-full h-full object-cover" />

                    </div>

                </div>

            </section>
        </>
    )
}

export default FourthSection
