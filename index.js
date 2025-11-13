import express from "express";
import mongoose from "mongoose";
import Student from "./models/Student.js";

const mongodbUrl = "mongodb+srv://admin:1234@cluster0.lzlrdvj.mongodb.net/?appName=Cluster0";

mongoose.connect(mongodbUrl).then(
    ()=>{
        console.log("connected to mongodb");
    }
);

const app = express();
const port = 3000;



app.use(express.json());

app.get("/",(req,res)=>{
   
    console.log("get request received");

    Student.find().then(

        (students)=>{

            res.json(students)
        }
    )
    
});

app.post("/",(req,res)=>{
    console.log(req.body);

    const student = new Student(req.body);
    student.save().then(
        ()=>{
            res.json(
                {
                    message:"saved successfully"
                }
            )
        }
    )
});

app.listen(port,()=>{
    console.log("port is 3000");
});