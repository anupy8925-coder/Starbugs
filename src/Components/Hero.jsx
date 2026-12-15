
import React from 'react'
import Heroimg from "../assets/Heroimg.jpg";

function Hero() {
    return (
        <>
            <section className='bg-[#F5F1EB] mt-6 md:mt-10'>

                <div className='w-full flex flex-col md:flex-row'>

                    {/* Image Section */}
                    <div className='w-full md:w-1/2 h-[250px] sm:h-[350px] md:h-[400px]'>

                        <img
                            src={Heroimg}
                            alt="Snowcap Marshmallow Collection"
                            className="w-full h-full object-cover"
                        />

                    </div>

                    {/* Content Section */}
                    <div className="
                        w-full md:w-1/2
                        flex flex-col
                        justify-center
                        items-center
                        text-center
                        px-5 py-10
                        sm:px-10
                        md:p-10
                    ">

                        <h2 className="
                            text-[#006342]
                            text-2xl
                            sm:text-3xl
                            md:text-4xl
                            font-medium
                        ">
                            Try the Snowcap Marshmallow Collection
                        </h2>

                        <p className="
                            text-[#006342]
                            tracking-wide
                            text-sm
                            sm:text-base
                            md:text-lg
                            mt-5 md:mt-6
                            font-medium
                            px-2
                        ">
                            Hot chocolate, mocha and matcha—all
                            your favorite drinks to cozy up to, now
                            blanketed in an irresistibly pillowy layer
                            of gooey marshmallow cold foam and
                            crispy cookie topping.
                        </p>

                        <a
                            href="https://www.starbucks.com/menu"
                            className="
                                mt-8 md:mt-12
                                inline-block
                                border border-[#006342]
                                rounded-full
                                px-5 py-2
                                font-semibold
                                text-[#006342]
                                hover:bg-green-50
                                transition
                            "
                        >
                            Find your favorite
                        </a>

                    </div>

                </div>

            </section>
        </>
    )
}

export default Hero
