const express = require("express");
const port = 8001;
const app = express();
const {connectMongoDB} = require("./connection");
const urlroute = require("./routes/url");

app.use(express.json());
app.use(express.urlencoded({extended:false}));

connectMongoDB("mongodb://localhost:27017/First_db_creation")
    .then(()=> console.log("Mongo DB Connected Sucessfully...."))

app.use("/url",urlroute)

app.listen(port,()=> console.log("Server Start Sucessfully... At Port:",port));