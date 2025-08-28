
const express=require('express')
const app=express()
const cors=require('cors') 
const dotenv=require('dotenv')
const connectdb=require('./config/mongodb')
const connectcloudinary=require('./config/cloudinary')
const adminRouter=require('./middlewares/multer')
const doctorRouter = require('./routes/doctorRoute')
const userRouter=require('./routes/userRoute')                                                                                                                                                                                                                                                                                                                                              Router = require('./routes/userRoute')

// app config
require('dotenv').config()


const port=process.env.PORT ||4000
// middlewares

app.use(cors())
connectdb()
connectcloudinary()


//app.use('/api/login',router)
app.use(express.json())
//app.use(express.urlencoded({ extended: true }));
// api endpoints
app.use('/api/admin',adminRouter)
app.use('/api/doctor',doctorRouter)
app.use('/api/user',userRouter)
app.get('/',(req,res)=>{
    res.send('API WORKING')
})
app.listen(port,()=>console.log("Server Started",port))
