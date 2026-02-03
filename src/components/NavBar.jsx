import { Link, NavLink } from 'react-router-dom'
import { assets } from '../assets/assets'
import { useState } from 'react'
const NavBar = () => {
    const [visible, setVisible] = useState(false)
    return (
        <div className='flex justify-between items-center py-5 font-medium'>
            <img src={assets.logo} className='w-36' alt="" />
            <ul className='hidden sm:flex gap-5 text-sm text-gray-700'>

                <NavLink className='flex flex-col items-center gap-1' to='/'>
                    <p>HOME</p>
                    <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
                </NavLink>
                <NavLink className='flex flex-col items-center gap-1' to='/collection'>
                    <p>COLLECTION</p>
                    <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
                </NavLink>
                <NavLink className='flex flex-col items-center gap-1' to='/about'>
                    <p>ABOUT</p>
                    <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
                </NavLink>
                <NavLink className='flex flex-col items-center gap-1' to='/contact'>
                    <p>CONTACT</p>
                    <hr className='w-2/4 border-none h-[1.5px] bg-gray-700 hidden' />
                </NavLink>

            </ul>
            <div className='flex gap-6'>
                <img src={assets.search_icon} alt="" className='w-5 cursor-pointer' />
                <div className='group relative'>
                    <img src={assets.profile_icon} alt="" className='w-5 cursor-pointer' />
                    <div className='group-hover:block hidden absolute dropdown-menu right-0 pt-4'>
                        <div className='flex flex-col gap-2 w-36 py-3 px-5 bg-slate-100 text-gray-500 rounded'>
                            <p className='hover:text-black cursor-pointer'>My Profile</p>
                            <p className='hover:text-black cursor-pointer'>Orders</p>
                            <p className='hover:text-black cursor-pointer'>Logout</p>
                        </div>

                    </div>
                </div>
                <Link to='/cart' className='relative'>
                    <img className="w-5 min-w-5" src={assets.cart_icon} alt="" srcset="" />
                    <p className='absolute right-[-5px] bottom-[-5px] w-4 text-center leading-4 bg-black text-white aspect-square rounded-full text-[8px]'>10</p>
                </Link>
                <img onClick={() => setVisible(true)} src={assets.menu_icon} className='cursor-pointer w-5 sm:hidden' alt="" srcset="" />
                {/* Sidebar menu for small screens */}
                <div className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-white transition-all ${visible ? "w-full" : "w-0"}`}>
                    <div className='flex flex-col text-gray-600'>
                        <div onClick={()=>setVisible(false)} className='flex items-center gap-4 p-3 cursor-pointer'>
                            <img src={assets.dropdown_icon} alt="" srcset="" className='h-4 rotate-180' />
                            <p>Back</p> 
                        </div>
                        <NavLink onClick={()=>setVisible(false)}  className='py-2 pl-6 border nv' to='/'> HOME </NavLink>
                        <NavLink onClick={()=>setVisible(false)}  className='py-2 pl-6 border nv' to='/collection'>COLLECTION </NavLink>
                        <NavLink onClick={()=>setVisible(false)} className='py-2 pl-6 border nv'  to='/about'>ABOUT </NavLink>
                        <NavLink onClick={()=>setVisible(false)} className='py-2 pl-6 border nv' to='/contact'>CONTACT </NavLink>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default NavBar