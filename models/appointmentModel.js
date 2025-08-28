const mongoose=require('mongoose')
const appointmentSchema=new mongoose.Schema({
    userId:{ type:String,required:true},
    docId:{type:String,required:true},
slotDate:{type:String,required:true},
slotTime:{type:String,required:true},
userData:{type:Object,required:true},
docData:{type:Object,required:true},
amount:{type:Number,required:true},
date:{type:Number,required:true},
cancelled:{type:Bollean,default:false},
payment:{type:Bollean,default:false},
isCompleted:{type:Bollean,default:false}
    
})
const appointmentModel=mongoose.models.appointment || mongoose.model('appointment',appointmentSchema)
module.exports=appointmentModel;