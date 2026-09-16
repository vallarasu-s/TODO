import { loginControler, registerControler } from "../control/userControl.js";
import exp from "express"

const rout = exp.Router()

rout.post("/register",registerControler)
rout.post("/login",loginControler)

export default rout