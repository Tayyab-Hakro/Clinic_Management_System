import React from 'react'
import {Routes , Route} from "react-router-dom"
import Admin from './Admin/Admin'
import Register from './Admin/Register'
import AddDoctor from './Admin/AddDoctor'
import AllDoctors from './Admin/AllDoctors'
import isAuthAdmin from './Admin/authAdmin';
function App() {

  return (
    <div className='bg-red-500'>
      <Routes>
        <Route path='/admin/dashboard' element={<Admin/>} />
         <Route path='/admin/dashboard/login' element={<Register />} />
         <Route path='/admin/dashboard/adddoctor'   element={ isAuthAdmin ? <AddDoctor/> : <Register/>} />
         <Route path='/admin/dashboard/alldoctorsdata'
           element={  isAuthAdmin ? <AllDoctors /> : <Register/>} />
      </Routes>
    </div>
  )
}

export default App
