import { addTask, deletTask, findById, getTask, updateTask } from "../DAL/mongoosDAL.js";

export const addTaskService = async(taskdata)=>{
    return await addTask(taskdata)
}

export const getTaskService = async(userId)=>{
    return await getTask(userId)
}

export const updateTaskService = async(taskid,taskdata)=>{
    const task = await findById(taskid)
    if(task.user.toString() != taskdata.user){
        throw new Error("Invaled User")   
    }

    return await updateTask(task,taskdata);
}

export const deletTaskService = async (taskid,user)=>{
    const task = await findById(taskid)
    if(!task){
        throw new Error("Invaled Task")
    }
    if(task.user.toString() != user){
        throw new Error("Invalid User")
    }
    return await deletTask(task)
}