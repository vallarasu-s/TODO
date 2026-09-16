import { findUserName,registerUser } from "../DAL/mongoosDAL.js";
import { appConfig } from "../config/config.js";
import jwt from "jsonwebtoken"

export const registerService = async (username,password) =>{
    let user = await findUserName(username)
    if(user){
        throw new Error("User Alredy Created")
    }
   user = registerUser(username,password)
    return  user
}

export const loginService = async(username,password)=>{
    const user = await findUserName(username);

    if(!user){
        throw new Error("User Not Find")
    }
    const token = jwt.sign({id:user._id},appConfig.jwt_key,{expiresIn:'1h'})
    return {user,token}
}