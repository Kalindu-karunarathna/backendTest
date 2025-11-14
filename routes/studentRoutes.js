import express from "express";
import { createStudent, deleteStudent, getStudent } from "../controllers/studentControllers.js";



const studentRoute = express.Router();



studentRoute.get("/",getStudent);


studentRoute.post("/",createStudent);


studentRoute.delete("/",deleteStudent);

export default studentRoute;
