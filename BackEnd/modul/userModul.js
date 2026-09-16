 import { model, Model,Schema } from "mongoose";
import bycrept from "bcrypt"

const userSchem = new Schema({
    username:{type:String,require:true,unique:true},
    password:{type:String,require:true}
})

userSchem.pre("save", async function hashPassWord(){
    if(!this.isModified('password')){
        return
    }

    this.password = await bycrept.hash(this.password,10)
})

export const userModel = model("User",userSchem);
