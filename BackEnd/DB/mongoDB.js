import mongos from "mongoose"
import { appConfig } from "../config/config.js"

export const mongooseConction = async () =>{
    try{
        await mongos.connect(appConfig.mongo_url)
       console.log("mongoose DB conctied succesfully")
        console.log("Connecting to:", appConfig.mongoUrl);
    }
    catch(err){
        throw new Error(err)       
    }
}