import React from 'react'

function SecondHeader() {
    return (
        <>
            <div className='className="w-full bg-[#006241] py-5 px-4 flex flex-row items-center gap-4 sm:flex-row justify-center gap-4"'>
                <div >
                    <h1 className="text-black sm:text-2xl md:text-2xl font-bold flex flex-col">
                        It's a great day for coffee
                    </h1>
                </div>
                <div className="border-2 border-white text-white rounded-full px-4 py-2 text-sm sm:text-base font-bold hover:bg-white hover:text-[#006241]">
                    <a href="https://www.starbucks.com/menu" >Start an order</a>
                </div>
            </div>
        </>
    )
}

export default SecondHeader