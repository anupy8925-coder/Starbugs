import React from 'react'

function SecondHeader() {
    return (
        <>
            <div className='bg-[#006242] w-full h-[100px]  flex items-center justify-center gap-6'>
                <div className='text-l text-white font-bold'> 
                <h1>
                    It's a great day for coffee
                </h1>
                </div>
                <div className='border-[2px] border-white text-white rounded-full px-4 py-2 text-l font-bold hover:bg-green-950'>
                <a href="https://www.starbucks.com/menu" >Start an order</a>
                </div>
            </div>
        </>
    )
}

export default SecondHeader