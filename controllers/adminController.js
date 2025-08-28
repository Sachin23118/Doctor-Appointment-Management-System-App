const validator = require('validator');
const bcrypt = require('bcrypt');
const doctorModel = require('../models/doctorModel');
const userModel = require('../models/userModel');
const appointmentModel = require('../models/appointmentModel')

const jwt=require('jsonwebtoken')
const body=require('body-parser')
 const cloudinary = require('cloudinary').v2
 //const multer = require('multer');

 //const upload = require('./multer')
 const upload=require('../middlewares/multer')
const addDoctor=async (req,res)=>{
    try {
      
    console.log('---DEBUG START---');
  console.log('req.headers:', req.headers);
  console.log('req.file:', req.file);
  console.log('req.body:', req.body);
  console.log('---DEBUG END---');

        const {name,email,password,speciality,degree,experience,about,fees,address}=req.body;
        
        
        // checking for all data to add doctor
        if(!name || !email || !password || !speciality || !degree || !experience || !about || !fees || !address){
            return res.json ({success:false,message:"missing details "})
        }
        // validating email format
        if(!validator.isEmail(email)){
           return res.json({success:false,message:"please enter a valid email"})
        }
        //validating strong password
        if(password.length<8){
            return res.json({success:false,message:"please enter a strong  password"})
       }
        // Check if image file exists
       // imageFile.path,{resource_type:"image"}
    if (!req.file) {
      return res.status(400).json({ success: false, message: "Image file is required" });
   }
    
        // hashing doctor password 
        const salt=await bcrypt.genSalt(10)
         const hashedpassword=await bcrypt.hash(password,salt)
        // upload image to cloudinary
        const imageUpload= await cloudinary.uploader.upload(req.file.path)
        
        const doctorData={
            name,
            email,
            password:hashedpassword,
            speciality,
            degree,
            experience,
            about,
            fees,
            address:JSON.parse(address),
            image:imageUpload.secure_url,
            date:Date.now()
            
    

        }
        const newDoctor=new doctorModel(doctorData)
        await newDoctor.save()
        res.json({success:true,message:"Doctor Added"})
    } catch (error) {
        console.log(error)
        res.json({success:false,message:error.message})
        
    }
}
// ApI For admin Login
const loginAdmin=async(req,res)=>{
    try {
        if (!req.body) {
      return res.status(400).json({ message: "Missing request body" });
    }
    console.log("req.body is",req.body)
        const {email,password}=req.body
        

       
        if(email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD){
            const payload = { email,role:'admin' };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });
            
          return res.json({success:true,token})
            console.log(process.env.ADMIN_EMAIL, process.env.ADMIN_PASSWORD, process.env.JWT_SECRET);


        } else {
           return res.status(401).json({success:false,message:'Invalid credentials'})
        }
        
    } catch (error) {
        console.log(error)
        res.json({success:false,message:error.message})
        
    }
}
// API to get all doctors list for admin panel
const allDoctors=async (req,res)=>{
    try {
        const doctors=await doctorModel.find({}).select('-password')
        res.json({success:true,doctors})
        
    } catch (error) {
       console.log(error)
       return  res.json({success:false,message:error.message})
         
    }
}
// API to get all appointments list
const appointmentsAdmin=async(req,res)=>{
    try {
      const appointments=await appointmentModel.find({})
      res.json({success:true,appointments})
    } catch (error) {
       console.log(error)
       return  res.json({success:false,message:error.message})
          
    }
}
// Api  for appointment cancellation
const appointmentCancel=async (req,res)=>{
    try {
       const {appointmentId}=req.body 
       const appointmentData=await appointmentModel.findById(appointmentId)
       // verify appointment user
       
       await appointmentModel.findByIdAndUpdate(appointmentId,{cancelled:true})
       // releasing doctor slots
       const {docId,slotDate,slotTime}=appointmentData
       const doctorData=await doctorModel.findById(docId)
       let slots_booked=doctorData.slots_booked
       slots_booked[slotDate]=slots_booked[slotDate].filter(e => e!== slotTime)
       await doctorModel.findByIdAndUpdate(docId,{slots_booked})
res.json({success:true,message:'Appointment Cancel'})
    } catch (error) {
     console.log(error)
     res.json({success:false,message:error.message})
    }
}
// API to get dashboard data for admin panel
const adminDashboard=async(req,res)=>{
 try {
    const doctors=await doctorModel.find({})
    const users=await userModel.find({})
    const appointments=await appointmentModel.find({})
    const dashData={
        doctors:doctors.length,
        appointments:appointments.length,
        patients:users.length,
        latestAppointments:appointments.reverse().slice(0,5)
    }
    res.json({success:true,dashData})
    
 } catch (error) {
     console.log(error)
     res.json({success:false,message:error.message})
    
 }   
}
module.exports={addDoctor,loginAdmin,allDoctors,appointmentsAdmin,appointmentCancel,adminDashboard}
