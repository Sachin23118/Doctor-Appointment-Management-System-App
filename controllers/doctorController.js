const doctorModel = require('../models/doctorModel');
const appointmentModel = require('../models/appointmentModel');
const body=require('body-parser')
const bcrypt=require('bcrypt')
const jwt=require('jsonwebtoken')
const changeAvailablity=async(req,res)=>{
    try {
        const {docId}=req.body 
        console.log('req.body:', req.body);

        const docData=await doctorModel.findById(docId)
        await doctorModel.findByIdAndUpdate(docId,{available:!docData.available})
        res.json({success:true,message:'Availablity changed'})
        
    } catch (error) {
        console.log(error)
        res.json({success:false,message:error.message})
        
    }
}
const doctorList=async(req,res)=>{
    try {
        const doctors=await doctorModel.find({}).select(['-password','-email'])
        res.json({success:true,doctors})
        
    } catch (error) {
      console.log(error)
      res.json({success:false,message:error.message})  
    }
}
// Api for doctor Login
const loginDoctor=async(req,res)=>{
    try {
        const {email,password}=req.body
        const doctor =await doctorModel.findOne({email})
        if (!doctor){
            return res.json({success:false,message:'Invalid credentials'})
        }
        const isMatch=await bcrypt.compare(password,doctor.password)
        if (isMatch){
            const token=jwt.sign({id:doctor._id},process.env.JWT_SECRET)
            res.json({success:true,token})
        } else{
             return res.json({success:false,message:'Invalid credentials'})
        }

        
    } catch (error) {
        console.log(error)
      res.json({success:false,message:error.message})   
    }
}
// Api to get doctor appointments for doctor panel
const appointmentsDoctor=async(req,res)=>{
    try {
        const {docId}=req.body
        const appointments=await appointmentModel.find({docId})
        res.json({success:true,appointments})
        
    } catch (error) {
      console.log(error)
      res.json({success:false,message:error.message})    
    }
}
// API to mark appointment completed for doctor panel 
const appointmentComplete=async (req,res)=>{
    try {
        const {docId,appointmentId}=req.body
        const appointmentData=await  appointmentModel.findById(appointmentId)
        if(appointmentData && appointmentData.docId === docId ){
            await appointmentModel.findByIdAndUpdate(appointmentId,{isCompleted:true})
            return res.json({success:true,message:'Appointment Completed'})

        } else{
            return res.json({success:false,message:'mark Failed'})
        }
        
    } catch (error) {
        console.log(error)
      res.json({success:false,message:error.message}) 
    }
}
// API to cancel  appointment completed for doctor panel 
const appointmentCancel=async (req,res)=>{
    try {
        const {docId,appointmentId}=req.body
        const appointmentData=await  appointmentModel.findById(appointmentId)
        if(appointmentData && appointmentData.docId === docId ){
            await appointmentModel.findByIdAndUpdate(appointmentId,{cancelled:true})
            return res.json({success:true,message:'Appointment  Cancelled'})

        } else{
            return res.json({success:false,message:'Cancellation Failed'})
        }
        
    } catch (error) {
        console.log(error)
      res.json({success:false,message:error.message}) 
    }
}
// API to get dashboard data for doctor panel
const doctorDashboard=async (req,res)=>{
    try {
        const {docId}=req.body
        const appointments=await appointmentModel.find({docId})
        let earnings=0
        appointments.map((item)=>{
if(item.isCompleted || item.payment){
earnings +=item.amount
}
        })
        let patients=[]
        appointments.map((item)=>{
if( !patients.includes(item.userId)){
patients.push(item.userId)
}
        })
        const dashData={
            earnings,
            appointments:appointments.length,
            patients:patients.length,
            latestAppointments:appointments.reverse().slice(0,5)
        }
        res.json({success:true,dashData})
        
    } catch (error) {
       console.log(error)
      res.json({success:false,message:error.message})  
    }
}
// API to get doctor profile for Doctor Panel

const doctorProfile=async(req,res)=>{
    try {
        const {docId}=req.bodyconst 
       const profileData=await doctorModel.findById(docId).select('-password')
        res.json({success:true,profileData})
    } catch (error) {
        console.log(error)
      res.json({success:false,message:error.message })
}
}
// API to update doctor profile data from Doctor panel
const updateDoctorProfile=async(req,res)=>{
    try {
        const {docId,fess,address,available}=req.body
        await doctorModel.findByIdAndUpdate(docId,{fess,address,available})
        res.json({success:true,message:'profile Updated'})
    } catch (error) {
        console.log(error)
      res.json({success:false,message:error.message })
}
}
module.exports=changeAvailablity
module.exports=doctorList
module.exports=loginDoctor
module.exports=appointmentsDoctor
module.exports=appointmentComplete
module.exports=appointmentCancel
module.exports=doctorDashboard
module.exports=doctorProfile
module.exports=updateDoctorProfile