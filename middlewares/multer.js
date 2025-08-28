const multer =require('multer')
const express=require('express')
const { loginAdmin, addDoctor, allDoctors,appointmentsAdmin ,appointmentCancel, adminDashboard} = require('../controllers/adminController');
const Router = express.router()
//const loginAdmin=require('../controllers/adminController')
const adminRouter=express.Router()
//const addDoctor=require('../controllers/adminController')
const authAdmin=require('../middlewares/authAdmin');
const changeAvailablity = require('../controllers/doctorController');
//const allDoctors = require('../controllers/adminController')

const storage=multer.diskStorage({
    destination:function(req, file, callback){
  return  callback(null, './uploads');
  },
  
    filename:function(req,file,callback){
      return callback(null,`${Date.now()}-${file.originalname}`);
    },
})
const upload=multer({storage:storage})
adminRouter.post('/add-doctor',authAdmin,upload.single('image'),addDoctor)
adminRouter.post('/login',loginAdmin)


adminRouter.post('/all-doctors',authAdmin,allDoctors)
adminRouter.post('/change-availability',authAdmin,changeAvailablity)
adminRouter.get('/appointments',authAdmin,appointmentsAdmin)
adminRouter.post('/cancel-appointment',authAdmin,appointmentCancel)
adminRouter.get('/dashboard',authAdmin,adminDashboard)


 module.exports=adminRouter;


