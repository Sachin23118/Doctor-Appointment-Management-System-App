<<<<<<< HEAD
import { useState } from 'react'
import Login from './pages/Login'
//import reactLogo from './assets/react.svg'
//import viteLogo from '/vite.svg'
//import './App.css'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { useContext } from 'react'

import { AdminContext } from './context/AdminContext'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import { Route, Routes } from 'react-router-dom'
import Dashboard from './pages/Admin/Dashboard'
import AllApointments from './pages/Admin/AllApointments'
import AddDoctor from './pages/Admin/AddDoctor'
import DoctorsList from './pages/Admin/DoctorsList'
import { DoctorContext } from './context/DoctorContext'
import DoctorDashboard from './pages/Doctor/DoctorDashboard'
import DoctorAppointments from './pages/Doctor/DoctorAppointments'
import DoctorProfile from './pages/Doctor/DoctorProfile'

function App() {
  const [count, setCount] = useState(0)
  const {aToken}=useContext(AdminContext)
  const {dToken}=useContext(DoctorContext)

  return  (aToken || dToken) ? (
  <div className='bg-[#F8F9FD]'>
  <ToastContainer/>
  <Navbar/>
  <div className='flex items-start'>
    <Sidebar/>
    <Routes>
      {/* Admin route */}
      <Route path='/'element={<></>}/>
       <Route path='/admin-dashboard'element={<Dashboard/>}/>
        <Route path='/all-appointments'element={<AllApointments/>}/>
         <Route path='/add-doctor'element={<AddDoctor/>}/>
          <Route path='/doctor-list'element={<DoctorsList/>}/>
          {/* Doctor Route */}
          <Route path='/doctor-dashboard'element={<DoctorDashboard/>}/>
          <Route path='/doctor-appointments'element={<DoctorAppointments/>}/>
          <Route path='/doctor-profile'element={<DoctorProfile/>}/>

    </Routes>
  </div>
  </div>

  ) :(
     <>
  <div ><Login />
  <ToastContainer/>
  </div>

    </>
=======
import React from 'react'
import {Routes,Route} from 'react-router-dom'
import Contact from './pages/Contact'
import MyProfile from './pages/Myprofile'
import MyAppointments from './pages/MyAppointments'
import Appointment from './pages/Appointment'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Doctors from './pages/Docters'
import Login from './pages/Login'
import About from './pages/About'
import Footer from './components/Footer'
import {ToastContainer,toast} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'

const App = () => {
  return (
    <div className='mx-4 sm:mx-[10%]'>
      <ToastContainer/>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/doctors' element={<Doctors/>}/>
        <Route path='/doctors/:speciality' element={<Doctors/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/my-profile' element={<MyProfile/>}/>
        <Route path='/my-appointments' element={<MyAppointments/>}/>
        <Route path='/appointment/:docId' element={<Appointment/>}/>
      </Routes>
      <Footer/>
    
    </div>
>>>>>>> bd5e746 (add fronted)
  )
}

export default App
<<<<<<< HEAD
=======

>>>>>>> bd5e746 (add fronted)
