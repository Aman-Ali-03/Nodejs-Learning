const express = require("express");
const path = require("path");
const port = 8011;
const app = express();
const {connectMongoDB,connectMongoUser} = require("./connection");
const {restrictToLoginUserOnly} = require("./middleware/auth");

const urlroute = require("./routes/url");
const createurl = require("./routes/Create");
const userrouter = require("./routes/user");
const cookieparser = require("cookie-parser");

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieparser());

connectMongoDB("mongodb://localhost:27017/First_db_creation")
    .then(()=> console.log("Mongo DB Connected Sucessfully...."))

connectMongoUser("mongodb://localhost:27017/First_db_creation")
    .then(()=>{ console.log("Mongo DB Connected Users Sucessfully...")})

app.use("/url",restrictToLoginUserOnly,urlroute);
app.use("/",userrouter);
app.use("/create",createurl);

app.set("view engine","ejs");
app.set("views",path.resolve("./views"));

app.listen(port,()=> console.log("Server Start Sucessfully... At Port:",port));