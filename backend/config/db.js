const connectDB=async()=>{
    await mongoose .connect(Process.env.MONGO_URI);
    console.log("Mongodb Connected")
}
modules.exports=connectDB;