import expres from "express"
import { appConfig } from "./config/config.js"
import {mongooseConction} from "./DB/mongoDB.js"
import userRouter from "./router/userRouter.js"
import taskRouter from "./router/taskRouter.js"

const app = expres()

app.use('/auth',userRouter)
app.use('/task',taskRouter)

app.listen(appConfig.port,()=>{
    dbConction()   
    console.log("server start")
})

const dbConction = async () =>{
    try{
        await mongooseConction()
    }
    catch(err){
        console.log("mongoose conction faile", err)
    }
}