import Student from "../models/Student.js";


export function getStudent(req,res){
    console.log("get request received");

    Student.find().then(
        (student)=>{
            res.json(student);
        }
    );
}



export function createStudent(req,res){
    console.log(req.body);

    const student = new Student(req.body);

    student.save().then(
        ()=>{
            res.json(
                {
                    message : "saved successfully"
                }
            );
        }
    );
}


export function deleteStudent(req,res){
    console.log("good bye");
}