
import React from 'react'
import SecondSectionimg from "../assets/SecondSection.jpg";

function SecondSection() {
    return (
        <>
            <section className='bg-[#F5F1EB] mt-6 md:mt-10'>

                <div className='w-full flex flex-col md:flex-row'>

                    {/* Text Section */}
                    <div className="w-full md:w-1/2 flex flex-col justify-center items-center text-center px-5 py-10 sm:px-10 md:p-10">

                        <h2 className="text-[#006342] text-2xl sm:text-3xl md:text-4xl font-medium">
                            Holiday flavors are in town!
                        </h2>

                        <p className="text-[#006342] tracking-wide text-sm sm:text-base md:text-lg mt-5 md:mt-6 font-medium px-2">
                            Treat yourself to classic flavors like
                            peppermint, caramel brulée and sugar
                            cookie, and savor the season of joy.
                        </p>

                        {/* Button */}
                        <a href="https://www.starbucks.com/menu" className="mt-8 md:mt-10 inline-block border border-[#006342] rounded-full px-5 py-2 font-semibold text-[#006342] hover:bg-green-50 transition">
                            See the holiday menu
                        </a>

                    </div>

                    {/* Image Section */}
                    <div className="w-full md:w-1/2 h-[250px] sm:h-[350px] md:h-[400px]">

                        <img src={SecondSectionimg} alt="Starbucks Holiday Flavors" className="w-full h-full object-cover" />

                    </div>

                </div>

            </section>
        </>
    )
}

export default SecondSection
