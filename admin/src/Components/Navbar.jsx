import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import { AdminContext } from '../Context/AdminContext'
import { useNavigate } from 'react-router-dom'



const Navbar = () => {

  const { aToken, setAToken } = useContext(AdminContext)

  const navigate = useNavigate()

  const logout = () => {
    navigate('/login')
    setAToken && setAToken('')
    aToken && localStorage.removeItem('aToken')

  }

  return (

    <div className='flex justify-between items-center px-4 py-3 sm:px-10 py-3 border-b bg-white'>
      <div className='flex items-center gap-4 text-xs '>
        <img className='w-35 sm:w-40 cursor-pointer' src={assets.logo} alt="logo" />
        <p className='border px-2.5 py-0.5 rounded-full border-gray-500 text-gray-600'>{aToken ? 'Admin' : 'Doctor'}</p>
      </div>

      <button className='bg-green-500 text-white text-sm hover:bg-green-600 py-2 px-10 rounded-full'
        onClick={logout}>
        Logout
      </button>
    </div>
  )
}

export default Navbar