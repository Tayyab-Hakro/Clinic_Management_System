import React from 'react'
import {Routes , Route} from "react-router-dom"
import Admin from './Admin/Admin'
import Register from './Admin/Register'
import AddDoctor from './Admin/AddDoctor'
import AllDoctors from './Admin/AllDoctors'
import isAuthAdmin from './Admin/authAdmin';
import AddStaff from './Admin/AddStaff'
import dashboard from './Doctor/DCdashboard';
import DCdashboard from './Doctor/DCdashboard'
import LoginDoctor from './Doctor/LoginDoctor'
import Home from './Componets/Home'
import RegisterPatient from './pages/RegisterPatient'
import AddRooms from './Admin/AddRooms';
import PatientFDoctor from './Componets/PatientFDoctor'
import MyProfile from './pages/MyProfile'
function App() {

  return (
    <div >
      <Routes>
        {/**Admin Dashboard */}
        <Route path='/admin/dashboard' element={<Admin/>} />
         <Route path='/admin/dashboard/login' element={<Register />} />
         <Route path='/admin/dashboard/adddoctor'   element={<AddDoctor/>} />
         <Route path='/admin/dashboard/addstaff'   element={<AddStaff/>} />
         <Route path='/admin/dashboard/addrooms'   element={<AddRooms/>} />
         <Route path='/admin/dashboard/alldoctorsdata'   element={   <AllDoctors /> } />
             
         <Route path='/doctor/dashboard'   element={<DCdashboard/>} />
         <Route path='/doctor/login'   element={<LoginDoctor/>} />
         <Route path='/regsiterUser'   element={<RegisterPatient/>} />

{/**Patient Route */}
<Route path='/'   element={<Home/>} />
<Route path='/doctor-patient'   element={<PatientFDoctor/>} />
<Route path='/get-profile/:id'   element={<MyProfile/>} />


      </Routes>
      
  {/* <Home/> */}
    </div>
    )
}

export default App
