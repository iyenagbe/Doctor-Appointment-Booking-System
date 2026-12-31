import React from 'react'
import { ToastContainer, toast } from 'react-toastify';
import Login from './Pages/Login'
import {AdminContext} from './Context/AppContext'

const App = () => {

const {aToken} = useContext(AdminContext)

  return aToken ? (
    <div >
      <ToastContainer />
    </div>
  ) : (
    <Login />
  )
}

export default App