const express = require('express'); // Import Express
const app = express();
app.use(express.json());
const jwt = require("jsonwebtoken");
const mongoose=require('mongoose');
const url='mongodb+srv://Divyadharshini:Divya@18@cluster0.ftzarqg.mongodb.net/?appName=Cluster0';
mongoose.connect(url).then(()=>{
console.log('Connected to monngodb');
}).catch((err)=>{
    console.error('Error connecting to MongoDB',err);
});
const StudentSchema=new mongoose.Schema({
    name:String,
    rollno:String,
    dept:String
});
const student=mongoose.model('Student',StudentSchema);

app.post("/insertStudent",verifyTokenMiddleware,async(req,res)=>{
     const newstudent=new student(req.body);
     await newstudent.save();
     res.send('Student inserted');

});

app.get("/getAllStudents",async(req,res)=>{
    res.send(await student.find());
});

app.get("/getAllStudentByRollNo",async(req,res)=>{
    if(!req.body.rollno){
    return res.send('rollNo is required');
    }
    let rollno=req.body.rollno;
    res.send(await student.findOne({rollno:rollno}));
});

app.delete("/deleteStudentByRollNo",async(req,res)=>{
    let rollno=req.body.rollno;
    await student.deleteOne({rollno:rollno});
    res.send('Student deleted');

});

app.put("/updateStudentRollNo",async(req,res)=>{
let rollno=req.body.rollno;
let newData=req.body;
let result=await student.updateOne({rollno:rollno},newData,{new:true});
console.log(result);
res.send(result);
});
//Jwt token create pandrathukana logic

app.post("/login",async(req,res)=>{
    let username="Divi";
    let password=req.body.password;
    let token;
    if(password=="Divi123")
    {
        token=jwt.sign({usename:username},"ABCDE",{expiresIn:'1h'});
    }
    else{
       token="Password Incorrect";
    }
    console.log(token);
    res.send({token});
});

app.post("/verifyToken",async(req,res)=>{
    let token=req.body.token;
    jwt.verify(token,"ABCDE",(err,decoded)=>{
    if(err)
    {
        res.send("Invalid Token");
    }
    else{
    console.log(decoded);
    res.send(decoded);
    }
});
});

async function verifyTokenMiddleware(req,res,next){
    let token=req.body.token;
    jwt.verify(token,"ABCDE",(err,decoded)=>{
        if(err){
            res.send("Invalid Token");
        }
        else{
            console.log(decoded);
            next();
        }
    });
}
app.listen(3000);