import { appConfig } from "../config/config.js";
import jwt from "jsonwebtoken"

export const authadication = (req,res)=>{
    let token = req.headers.authorization?.split(" ")[1];

    if(!token){
        throw new Error("Invalid Token")
    }
    try {
        const us = jwt.verify(token,appConfig.jwt_key)
        req.user = us;
    }
    catch{
        throw new Error("Invalid Token")
    }
}