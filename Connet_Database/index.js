const express = require("express");
const mongoose = require("mongoose");
const app = express();

app.use(express.json());
app.use(express.urlencoded({extended:false}))

mongoose
    .connect("mongodb://localhost:27017/First_db_creation")
    .then((err,data) => console.log("Connect Succesful."))
    .catch((err) => console.log("Error:",err));

const userscema = new mongoose.Schema({
    firstName:{
        type:String,
        required:true
    },
    lastName:{
        type:String,
        required:false
    },
    email:{
        type:String,
        required: true,
        unique:true
    },
    jobTittle:{
        type:String
    },
    gender:{
        type:String,
    }
})


const user = mongoose.model("user",userscema);

app.get("/user", async(req,res)=>{
    const allusers = await user.find({});
    const html = `
        <ul>
            ${allusers.map((use) => `<li>${use.firstName} - ${use.lastName}</li>`).join("")}
        </ul>
    `;
    res.send(html);
})


app.get("/api/user", async(req,res)=>{
    const allusers = await user.find({});
    return res.json(allusers);
})

app.post("/api/user", async(req,res)=>{
    const body = req.body;

    const result = await user.create({
        firstName:body.firstName,
        lastName:body.lastName,
        email:body.email,
        jobTittle:body.jobTittle,
        gender:body.gender,
    })
    console.log(result)
    return res.status(201).json({"status":"Created"});
})

app.patch("/api/user/:id",async (req,res)=>{
    await user.findByIdAndUpdate(req.params.id,req.body);
    return res.json({ status:"Sucessful"});
})

app.delete("/api/user/:id", async (req,res)=>{
    await user.findByIdAndDelete(req.params.id);
    return res.json({ status:"Sucessful"});
})

app.listen(8000,()=> console.log("Server has been started...."))