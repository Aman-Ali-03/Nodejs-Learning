const express = require("express");
const userrouter = express.Router();
const {handleLoginUser,handleSingupUser} = require("../controller/user");

userrouter.get("/singup",(req,res)=>{
    res.render("Singup");
})
userrouter.get("/login",(req,res)=>{
    res.render("login");
})

userrouter.get("/",(req,res)=>{
    res.render("home");
})
userrouter.post("/login",handleLoginUser);
userrouter.post("/singup",handleSingupUser);

module.exports = userrouter;