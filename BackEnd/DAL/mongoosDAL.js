import { userModel } from "../modul/userModul.js";
import { taskModel } from "../modul/taskModel.js";


export const findUserName = (username)=>{
    return userModel.findOne({username});
}

export const registerUser = (username)=>{
    return userModel.create(username)
}

export const addTask = (taskdata)=>{
    return taskModel.create(taskdata)
}

export const getTask = (userId)=>{
    return taskModel.find({user:userId})
}

export const updateTask = (id,taskdata)=>{
    return taskModel.findByIdAndUpdate(id,taskdata,{new:true})
}

export const deletTask = (id)=>{
    return taskModel.findByIdAndDelete(id)
}

export const findById = (id)=>{
    return taskModel.findById(id)
}