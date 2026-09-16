import { addTaskService, deletTaskService, getTaskService, updateTaskService } from "../service/taskService.js";

export const addTaskControler = async(req,res)=>{
    try{
        const taskdata ={
            user:req.user.id,
            todo:req.body.todo,
            status:req.body.status
        }
        const val = await addTaskService(taskdata)
        res.status(200).json(val)
    }
    catch{
        res.status(400).json({err:Task_Not_creat})
    }
}

export const getTaskControler = async(req,res)=>{
    try{
        const val = await getTaskService(req.user.id)
        res.status(200).json(val)
    }
    catch{
        res.status(400).json({err:Task_Not_get})
    }
}

export const updateTaskControler = async(req,res)=>{
    try{
        const taskdata = {
            id:req.user.id,
            todo:req.body.todo,
            status:req.body.status
        }
        const val = await updateTaskService(req.params.id,taskdata);
        res.status(200).json(val);
    }
    catch(err){
        res.status(400).json({err:Task_Not_Find})
    }
}

export const deletTaskControleat = async (req,res)=>{
    try{
       
        const val = await deletTaskService(req.params.id,req.user.id)
        res.status(200).json(val)
    }
    catch(err){
        res.status(400).json({err:Task_Not_Delet})
    }
}