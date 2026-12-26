const {v4: uuidv4} = require('uuid');
const {setUser} = require("../service/auth");
const user = require("../models/user");

async function handleLoginUser(req,res){
    const {username,email,password} = req.body;
    const User = await user.findOne({email,password});
    if(!User){
        return res.render("login",{
            error:"Invalid email or password",
        });
    }
    const sessionid = uuidv4();
    setUser(sessionid,User);
    res.cookie("uid",sessionid);
    res.render("home");
}

async function handleSingupUser(req,res){
    const {username,email,password} = req.body;
    await user.create({
        username:username,
        email:email,
        password:password,
    })
    res.render("login");
}

module.exports = {
    handleLoginUser,
    handleSingupUser,
}