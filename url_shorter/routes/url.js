const express = require("express");
const {handleGenerateShorturl,handlerRedirect,handleGetAllUsers} = require("../controller/url");

const route = express.Router();

route.post("/",handleGenerateShorturl);

route.get("/:shortedid",handlerRedirect);

route.get("/",handleGetAllUsers);

module.exports = route;