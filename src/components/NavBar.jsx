import { NavLink } from 'react-router-dom'
import {assets} from '../assets/assets'
const NavBar = () => {
  return (
    <div className='flex justify-between items-center py-5 font-medium'>
        <img src={assets.logo} className='w-36' alt="" />
        <ul className='hidden sm:flex gap-5 text-sm text-gray-700'>
            <NavLink to='/'>
                <p>Home</p>
                <hr className='w-2/4 border-none h-[1.5px] bg-gray-700'/>
            </NavLink>
            <NavLink to='/Collection'>
                <p>Collection</p>
                <hr />
            </NavLink>
        </ul>
    </div>
  )
}

export default NavBar