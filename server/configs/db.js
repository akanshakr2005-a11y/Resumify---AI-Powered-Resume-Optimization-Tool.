import mongoose from "mongoose";

 const connectDB =  async () => {
    try {
        mongoose.connection.on("connected", ()=>{
            console.log("Database connected succesfully")})

            let mongodbURI = process.env.MONGODB_URI;
            const projectName = 'resumify'

            if(!mongodbURI){
                throw new Error("MONGODB_URI environment not set")
            }
           
            if(mongodbURI.endsWith('/')){
               mongodbURI = mongodbURI.slice(0, -1)    

            }

            console.log("Mongoose database name:", projectName);
            console.log("Mongoose connection URI:", `${mongodbURI}/${projectName}`);
            await mongoose.connect(`${mongodbURI}/${projectName}`)


    } catch (error) {
        console.error("Error connecting to mongoDB:", error)

    }
 }
 export default connectDB;