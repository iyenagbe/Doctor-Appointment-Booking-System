import { useContext } from 'react'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import Login from './Pages/Login'
import Navbar from './Components/Navbar'
import { AdminContext } from './Context/AdminContext'

const App = () => {
  const { aToken } = useContext(AdminContext)

  return (
    <>
      <ToastContainer />
      {aToken ? (
        <div className='bg-[#f8f9fd]'>
          <Navbar />
        </div>
      ) : (
        <Login />
      )}
    </>
  )
}

export default App