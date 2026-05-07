import React, { useState } from 'react'
import { navLinks } from "../data/navbar";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";


function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    return (

        <nav className='bg-[#b5651d] font-bold px-6 py-4 text-gray-800'>
            <div className='flex justify-between items-center'>

                {/* Brand */}
                <div className="flex items-center gap-2">
                    <img src={logo} alt="logo" className="h-10" />
                    <h1 className="font-bold text-lg">Mega Shoppee</h1>
                </div>

                {/* Desktop menu */}
                <ul className=' hidden md:flex gap-8'>
                    {
                        navLinks.map(data => (
                            <li key={data.id}>
                                <Link to={data.ref} className='hover:text-[#965215] transition'>{data.name}</Link>
                            </li>
                        ))
                    }
                </ul>

                {/* Mobile button */}
                <button className='md:hidden text-2xl' onClick={() => setIsOpen(!isOpen)}>
                    ☰
                </button>


            </div>

            {/* Mobile view */}
            {isOpen && (
                <ul className='md:hidden mt-4 flex flex-col gap-4 p-4 rounded-lg shadow'>
                    {
                        navLinks.map((data) => (
                            <li key={data.id}>
                                <Link to={data.ref} onClick={() => setIsOpen(false)}>{data.name}</Link>
                            </li>
                        )
                        )
                    }
                </ul>
            )

            }
        </nav>

    )
}

export default Navbar;