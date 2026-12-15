import React from 'react'

function SecondHeader() {
    return (
        <>
            <div className=' bg-[#006242]
                w-full
                min-h-[100px]
                px-4
                py-5
                flex
                flex-col
                sm:flex-row
                items-center
                justify-center
                gap-4
                sm:gap-6'>
                <div className='text-l text-white font-bold'>
                    <h1 className='  sm:text-xl
                        md:text-2xl'>
                        It's a great day for coffee
                    </h1>
                </div>
                <div className=' border-2
                    border-white
                    text-white
                    rounded-full
                    px-4
                    py-2
                    text-sm
                    sm:text-base
                    font-bold
                    hover:bg-green-950
                    transition
                    whitespace-nowrap'>
                    <a href="https://www.starbucks.com/menu" >Start an order</a>
                </div>
            </div>
        </>
    )
}

export default SecondHeader