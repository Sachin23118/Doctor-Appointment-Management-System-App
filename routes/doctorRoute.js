const express=require('express')
const Router = express.router()
const doctorRouter=express.Router();
const doctorList=require('../controllers/doctorController')
const loginDoctor=require('../controllers/doctorController')
const appointmentsDoctor=require('../controllers/doctorController')
const appointmentComplete=require('../controllers/doctorController')
const appointmentCancel=require('../controllers/doctorController')
const doctorDashboard=require('../controllers/doctorController')
const doctorProfile=require('../controllers/doctorController')
const updateDoctorProfile=require('../controllers/doctorController')
const authDoctor=require('../middlewares/authDoctor')
doctorRouter.get('/list',doctorList)
doctorRouter.post('/login',loginDoctor)
doctorRouter.get('/appointments',authDoctor,appointmentsDoctor)
doctorRouter.post('/complete-appointment',authDoctor,appointmentComplete)
doctorRouter.post('/cancel-appointment',authDoctor,appointmentCancel)
doctorRouter.get('/dashboard',authDoctor,doctorDashboard)
                                                          
doctorRouter.get('/profile',authDoctor,doctorProfile)
doctorRouter.post('/update-profile',authDoctor,updateDoctorProfile)
                                                          
                                                          
                                                             
module.exports=doctorRouter
