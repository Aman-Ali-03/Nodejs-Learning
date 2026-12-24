const mongoose = require("mongoose");

const URL = new mongoose.Schema({
    url:{
        type:String,
        require:true,
    },
    shorturl:{
        type:String,
        require:true,
        unique:true,
    },
    History:[{timestamp:{type:Number,}}],
})

const Url = mongoose.model("URL",URL);

module.exports = Url;