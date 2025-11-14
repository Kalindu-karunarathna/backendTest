import express from "express";
import mongoose from "mongoose";
import studentRoute from "./routes/studentRoutes.js";

const mongodbUrl = "mongodb+srv://admin:1234@cluster0.lzlrdvj.mongodb.net/?appName=Cluster0";

mongoose.connect(mongodbUrl).then(
    ()=>{
        console.log("connected to mongodb");
    }
);

const app = express();
const port = 3000;



app.use(express.json());

app.use("/students",studentRoute);


app.listen(port,()=>{
    console.log("port is 3000");
});