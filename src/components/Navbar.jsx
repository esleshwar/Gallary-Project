import React from 'react'

function Navbar() {
return (
    <nav className='p-4 text-white flex justify-end sticky top-0 bg-gray-900'>
        <ul className='flex gap-10'>
            <li>
                <a href="#home" className='hover:text-gray-300 transition'>HOME</a>
            </li>
            <li>
                <a href="#images" className='hover:text-gray-300 transition'>IMAGES</a>
            </li>
            <li>
                <a href="#contact" className='hover:text-gray-300 transition'>CONTACT US</a>
            </li>
        </ul>
    </nav>
)
}

export default Navbar
