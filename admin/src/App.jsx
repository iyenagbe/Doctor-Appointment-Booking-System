import { useContext } from 'react'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import Login from './Pages/Login'
import Navbar from './Components/Navbar'
import { AdminContext } from './Context/AdminContext'
import Sidebar from './Components/Sidebar'
import { Route, Routes } from 'react-router-dom'
import DashBoard from './Pages/Admin/DashBoard'
import AllAppointment from './Pages/Admin/AllAppointment'
import AddDoctor from './Pages/Admin/AddDoctor'
import DoctorList from './Pages/Admin/DoctorList'

const App = () => {
  const { aToken } = useContext(AdminContext)

  return (
    <>
      <ToastContainer />
      {aToken ? (
        <div className='bg-[#f8f9fd]'>
          <Navbar />

          <div className='flex items-start'>
            <Sidebar />
        
            <Routes>
              <Route path='/' element={<></>} />
              <Route path='/admin-dashboard' element={<DashBoard />} />
               <Route path='/all-appointments' element={<AllAppointment />} />
              <Route path='/add-doctor' element={<AddDoctor />} />
              <Route path='/doctor-list' element={<DoctorList />} />
            </Routes>
          </div>


        </div>
      ) : (
        <Login />
      )}
    </>
  )
}

export default App