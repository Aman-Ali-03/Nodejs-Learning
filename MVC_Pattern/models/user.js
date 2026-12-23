const mongoose = require("mongoose");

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

module.exports = user; 