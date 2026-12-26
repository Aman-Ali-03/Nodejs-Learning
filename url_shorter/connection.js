const mongoose = require("mongoose");

async function connectMongoDB(url){
    mongoose.connect(url);
}
async function connectMongoUser(url){
    mongoose.connect(url);
}

module.exports = {
    connectMongoDB,
    connectMongoUser,
}