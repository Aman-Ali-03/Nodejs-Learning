const express = require("express");
const { connectMongodb } = require("./connection");
const { logReqRes } = require("./middlewares");
const userrouter = require("./routes/user");

const app = express();
connectMongodb("mongodb://localhost:27017/First_db_creation").then(()=>console.log("Mongodb Connected.."));

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(logReqRes("log.txt"));

app.use("/api/users", userrouter);

app.listen(8000, () => console.log("Server has been started...."));
