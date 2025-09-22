import React from 'react'
import { NavLink } from 'react-router-dom'

const Header = () => {
  return (
    <div>
      <nav className='flex  justify-between px-10 border-2'>
        <NavLink className={`hover:underline `} to="/" >Home</NavLink>
        <NavLink className={`hover:underline `} to="/fetchold" >FetchOLD</NavLink>
        <NavLink className={`hover:underline `} to="/fetchrq" >FetchRQ</NavLink>
        
        
      </nav>
    </div>
  )
}

export default Header