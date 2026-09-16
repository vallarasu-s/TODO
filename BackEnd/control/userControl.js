import { loginService, registerService } from "../service/userService.js";

export const registerControler = async (req,res) =>{
    try{
        let retval = await registerService(req.body.username,req.body.password)
        res.status(200).json({msg:"User Creat Succesfully"})
    }
    catch(err){
        res.status(400).json(err)
    }
}

export const loginControler = async (req,res)=>{
    try{
        let val = await loginService(req.body.username,req.body.password);
        res.status(200).json({msg:"Login Succesfully"})
    }
    catch(err){
        res.status(400).json(err)
    }
}