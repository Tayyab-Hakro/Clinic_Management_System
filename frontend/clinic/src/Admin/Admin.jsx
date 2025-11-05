import React from 'react'
import Navbar from './Navbar'
import Dashboard from './Dashboard'
import Register from './Register'
import {Routes , Route} from "react-router-dom"
import AddDoctor from './AddDoctor'
import AllDoctors from './AllDoctors'
import isAuthAdmin from './authAdmin'
function Admin() {
      const isauthenticated =  isAuthAdmin()
 
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path="login"  element={ <Register/>} />
        <Route path="adddoctor" element={ isauthenticated ?<AddDoctor/> : <Register/>} />
        <Route path="alldoctorsdata" element={<AllDoctors/>} />


      </Routes>
    </div>
  )
}

export default Admin
