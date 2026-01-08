import React from 'react'

const Navbar = () => {
    return (
        <div className="flex justify-between mt-4 w-[90%] mx-auto">
            <h1 className='font-bold text-2xl'>snippt</h1>
            <button className='bg-blue-500 text-white px-4 py-2 rounded'>Logout</button>
        </div>
    )
}

export default Navbar