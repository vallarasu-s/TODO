import mongoose, { model, Model,Schema } from "mongoose";


const taskSchem = new Schema({
    todo:{type:String,required:true},
    status:{type:String,required:true},
    user:{type:mongoose.Schema.Types.ObjectId,ref:'user',requier:true}
},{timestamps:true})

export const taskModel = model("Task", taskSchem)