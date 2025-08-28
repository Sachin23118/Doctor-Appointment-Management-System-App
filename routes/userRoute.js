
const express=require('express')
const multer =require('multer')
const storage=multer.diskStorage({
    destination:function(req, file, callback){
  return  callback(null, './uploads');
  },
  filename:function(req,file,callback){
      return callback(null,`${Date.now()}-${file.originalname}`);
    },
})
  const upload=multer({storage:storage})

const registerUser=require('../controllers/userController')
const loginUser=require('../controllers/userController')
const updateProfile=require('../controllers/userController')
//const upload=require('../middlewares/multer')
const getProfile = require('../controllers/userController')
const authUser=require('../middlewares/authUser')
const updateProfile=require('../controllers/userController');
const bookAppointment = require('../controllers/userController');
const listAppointment=require('../controllers/userController')
const cancelAppointment=require('../controllers/userController')
const paymentRazorpay=require('../controllers/userController')
const verifyRazorpay=require('../controllers/userController')
const Router = express.router()
const userRouter=express.Router()
userRouter.post('/register',registerUser)
userRouter.post('/login',loginUser)
userRouter.get('/get-profile',authUser,getProfile)
userRouter.post('/update-profile',upload.single('image'),authUser,updateProfile)
userRouter.post('/book-aapointment',authUser,bookAppointment)
userRouter.post('/appointments',authUser,listAppointment)
userRouter.post('/cancel-appointment',authUser,cancelAppointment)
userRouter.post('/payment-razorpay',authUser,paymentRazorpay)
userRouter.post('/verifyRazorpay',authUser,verifyRazorpay)
module.exports=userRouter