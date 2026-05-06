import React from 'react'
import { Link } from 'react-router-dom'

const Quiz = () => {
    return (
        <div className='text-center px-10 py-20 space-y-5'>
            <h1 className='text-4xl font-bold text-[#080808]'>Pricing</h1>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-8 text-white">
                <div className="rounded-lg bg-[#003343] p-4 flex justify-center items-center">
                    <Link to='/contact' className='bg-white py-2 px-8 text-black rounded-sm'>Contact Us</Link>
                </div>
                <div className="rounded-lg bg-[#003343] lg:col-span-2 py-10 px-10 flex items-center justify-center">
                    <p className="text-white text-center">Get in touch with us so we can find the right package for you</p>
                </div>
            </div>
        </div>
    )
}

export default Quiz