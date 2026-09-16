import exp from "express"
import { addTaskControler, deletTaskControleat, getTaskControler, updateTaskControler } from "../control/taskControl.js"
import { authadication } from "../medilwar/medelwar.js"

const rout = exp.Router()

rout.use(authadication)
rout.post("/add",addTaskControler)
rout.get("/get",getTaskControler)
rout.put("/update",updateTaskControler)
rout.delete("/delete",deletTaskControleat)

export default rout;