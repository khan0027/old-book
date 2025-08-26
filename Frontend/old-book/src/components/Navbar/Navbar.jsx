import React from 'react'
import { FaBook } from "react-icons/fa6";
import { useState } from 'react';

const Navbar = () => {
    const [login, setLogin] = useState(false);

    return (
        <div className='flex flex-row items-center justify-around p-4 gap-15 '>
            <div>
                <FaBook color='white' size={22} />
            </div>
            <ul className='flex flex-row items-center justify-center text-white gap-8 text-lg '>
                <li className='hover:text-blue-300' >Home</li>
                <li className='hover:text-blue-300' >About</li>
                <li className='hover:text-blue-300' >Pricing</li>
                <li className='hover:text-blue-300' >Sell Books</li>
                <li className='hover:text-blue-300' >Contact Us</li>
            </ul>
            <div className='text-white flex gap-5  rounded-md p-1 pl-2 pr-2 group '>
                <button className='bg-blue-300 w-20 p-1  rounded-md text-black transition-all duration-300 group-hover:bg-transparent group-hover:text-white'>
                    Login
                </button>
                <button className='w-20 transition-all duration-400 group-hover:bg-blue-300 group-hover:text-black group-hover:rounded-md group-hover:p-1'>
                    Signup
                </button>
            </div>
        </div>
    )
}

export default Navbar