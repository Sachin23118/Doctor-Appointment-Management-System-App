
const mongoose=require('mongoose')
const connectdb=async()=>{
    mongoose.connection.on('connected',()=>console.log("Database Connected"))
    await mongoose.connect(`${process.env.MONGODB_URL}/prescripto`)
}
module.exports =connectdb