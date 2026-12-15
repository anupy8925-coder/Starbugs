
import React from 'react'
import ThirdSectionimg from "../assets/ThirdSection.jpg";

function ThirdSection() {
    return (
        <>
            <section className='bg-[#bf0d3e] mt-6 md:mt-10'>

                <div className='w-full flex flex-col md:flex-row'>

                    {/* Image Section */}
                    <div className='w-full md:w-1/2 h-[250px] sm:h-[350px] md:h-[400px]'>

                        <img
                            src={ThirdSectionimg}
                            alt="Starbucks eGift Card"
                            className="w-full h-full object-cover"
                        />

                    </div>

                    {/* Text Section */}
                    <div className="
            w-full
            md:w-1/2
            flex
            flex-col
            justify-center
            items-center
            text-center
            px-5
            py-10
            sm:px-10
            md:p-10
          ">

                        <h2 className="
              text-white
              text-2xl
              sm:text-3xl
              md:text-4xl
              font-medium
            ">
                            The gift of merry moments
                        </h2>

                        <p className="
              text-white
              tracking-wide
              text-sm
              sm:text-base
              md:text-lg
              mt-5
              md:mt-6
              font-medium
              px-2
            ">
                            Handpick a Starbucks eGift Card and add
                            a little extra happy to their holidays.
                        </p>

                        {/* Button */}
                        <a
                            href="https://www.starbucks.com/gift"
                            className="
                mt-8
                md:mt-10
                inline-block
                border
                border-white
                bg-white
                rounded-full
                px-5
                py-2
                font-semibold
                text-[#006342]
                hover:bg-green-50
                transition
              "
                        >
                            Send an eGift
                        </a>

                    </div>

                </div>

            </section>
        </>
    )
}

export default ThirdSection
