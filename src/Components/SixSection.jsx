
import React from 'react'
import SixSectionimg from "../assets/SixSection.jpg";

function SixSection() {
    return (
        <>
            <section className='bg-[#006342] mt-6 md:mt-10'>

                <div className='w-full flex flex-col md:flex-row'>

                    {/* Text Section */}
                    <div className="w-full md:w-1/2 flex flex-col justify-center items-center text-center px-5 py-10 sm:px-10 md:p-10">

                        <h2 className="text-white text-2xl sm:text-3xl md:text-4xl font-medium">
                            Holiday gifting made easy with Starbucks® Shop
                        </h2>

                        <p className="text-white tracking-wide text-sm sm:text-base md:text-lg mt-5 md:mt-6 font-medium px-2">
                            Discover a selection of coffee, drinkware
                            and apparel—including the cutest
                            Bearista™ merch—in our online retail
                            store. Plus, exclusive offerings you won't
                            find anywhere else.
                        </p>

                        {/* Button */}
                        <a href="https://www.starbucks.com/shop" className="mt-8 md:mt-10 inline-block border border-white bg-[#006342] rounded-full px-6 py-2 font-semibold text-white hover:bg-green-300 transition">
                            Shop now
                        </a>

                    </div>

                    {/* Image Section */}
                    <div className="w-full md:w-1/2 h-[250px] sm:h-[350px] md:h-[400px]">

                        <img src={SixSectionimg} alt="Starbucks Holiday Shop" className="w-full h-full object-cover" />

                    </div>

                </div>

            </section>
        </>
    )
}

export default SixSection
