const mongoose = require("mongoose");

const URL = new mongoose.Schema({
    url:{
        type:String,
        required:true,
    },
    shorturl:{
        type:String,
        required:true,
        unique:true,
    },
    History:[{timestamp:{type:Number,}}],
})

const Url = mongoose.model("URL",URL);

module.exports = Url;