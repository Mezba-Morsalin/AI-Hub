import React, { useState } from 'react';
import Links from './links';
import navImg from '../../../assets/Images/logo.png'
import { BsCartCheck } from 'react-icons/bs';
import { TiThMenu } from 'react-icons/ti';
import { CgCloseR } from 'react-icons/cg';
const navLinks = [
  {
    "id": 1,
    "name": "Home",
    "url": "/"
  },
  {
    "id": 2,
    "name": "About",
    "url": "/about"
  },
  {
    "id": 3,
    "name": "Services",
    "url": "/services"
  },
  {
    "id": 4,
    "name": "Contact",
    "url": "/contact"
  }
]
const Navbar = () => {
    const [open ,setOpen] = useState(false);

    const links = navLinks.map(navLink => <Links key={navLink.id} navLink = {navLink}></Links>);

    return (
        <header className='py-5 shadow shadow-bottom shadow-gray-200'>
            <nav className='flex justify-between items-center w-11/12 lg:w-10/12 mx-auto'>
                <div onClick={()=> setOpen(!open)} className='flex items-center gap-8'>
                    {
                        open ? <CgCloseR className='md:hidden text-red-500 font-bold text-lg'></CgCloseR>  : <TiThMenu  className='md:hidden text-red-500 font-bold text-lg'></TiThMenu>
                    }
                    <div>
                        <a className='flex items-center gap-2.5' href="#"><img className='w-10' src={navImg} alt="" />
                        <h1 className='font-bold text-lg'>Ai Hub</h1></a>
                    </div>
                </div>
                <ul className='md:flex hidden items-center gap-10'>
                    {
                        links
                    }
                </ul>
                <div className='flex gap-3.5'>
                    <button className='btn text-red-500 text-lg font-bold rounded-full p-3'>
                        <BsCartCheck></BsCartCheck>
                    </button>
                    <button className='btn bg-red-500 text-white font-bold p-3 rounded-full'>Get Started</button>
                </div>
                <ul className={`md:hidden absolute top-22 bg-white shadow space-y-3 p-6 rounded-xl ${open ? "block" : "hidden"}`}>
                        {
                            links
                        }
                    </ul>
            </nav>
        </header>
    );
};

export default Navbar;