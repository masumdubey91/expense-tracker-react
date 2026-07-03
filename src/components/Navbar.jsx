import React from 'react'
import { FaWallet } from "react-icons/fa";
import { IoMoonOutline } from "react-icons/io5";

const Navbar = () => {
  return (

   <nav className='bg-green-900 h-12 flex sticky top-0 z-50 shadow-md  items-center  justify-between gap-3 text-white'>
    <div className='left flex items-center gap-1'>
    <FaWallet className=' m-2 text-2xl' /> 
    <h1 className='text-xl  font-bold  '>Expense Tracker</h1>
    </div>
    <div className='right flex items-center gap-4'>
    <IoMoonOutline className='' />
    <h2 className='mx-3 font-bold'>Hello,Masum</h2>
    </div>
      </nav>
  )
}

export default Navbar
