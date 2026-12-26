const mongoose = require("mongoose");

const users = new mongoose.Schema({
    username:{
        type:String,
        require:true,
    },
    email:{
        type:String,
        require:true,
        unique:true,
    },
    password:{
        type:String,
        require:true,
    }
})

const user = mongoose.model("person",users);

module.exports = user;