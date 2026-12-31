import React, { useState, useContext } from 'react'
import { assets } from '../assets/assets'
import { AdminContext } from '../Context/AdminContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const Login = () => {

    const [state, setState] = useState('Admin')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const { setAToken, backendUrl } = useContext(AdminContext)

    const handleSubmitHandler = async (e) => {
        e.preventDefault()

        try {
            if (state === 'Admin') {
                const { data } = await axios.post(backendUrl + '/api/admin/login', { email, password })
                if (data.success) {
                    localStorage.setItem('aToken', data.token);
                    setAToken(data.token);
                } else {
                    toast.error(data.message);
                }

            } else {
                // Handle doctor login logic
            }

        } catch (error) {
            console.error('Login error:', error)
            toast.error(error.response?.data?.message || error.message)
        }
    }



    return (
        <form onSubmit={handleSubmitHandler} className='min-h-[80vh] flex items-center'>
            <div className='flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-[#5e5e5e] text-sm shadow-lg'>
                <p className='text-2xl  font-semibold m-auto'><span className='text-green-500'> {state} </span> Login</p>
                <div className='w-full'>
                    <p>Email</p>
                    <input onChange={(event) => setEmail(event.target.value)} value={email} className='border border-[#dadada] rounded w-full p-2 mt-1' type="email" required />
                </div>

                <div className='w-full'>
                    <p>Password</p>
                    <input onChange={(event) => setPassword(event.target.value)} value={password} className='border border-[#dadada] rounded w-full p-2 mt-1' type="password" required />
                </div>
                <button className='bg-green-500 text-white py-2 w-full  rounded-md text-base hover:bg-green-600'>Login</button>

                {
                    state === 'Admin' ?
                        <p>Doctor Login <span className='text-green-500 hover:underline cursor-pointer' onClick={() => setState('Doctor')}>Click here</span></p>
                        :
                        <p>Admin Login <span className='text-green-500 hover:underline cursor-pointer' onClick={() => setState('Admin')}>Click here</span></p>
                }
            </div>
        </form>
    )
}

export default Login
