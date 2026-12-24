const express = require("express");
const {handleGenerateShorturl,handlerRedirect} = require("../controller/url");

const route = express.Router();

route.post("/",handleGenerateShorturl);

route.get("/:shortedid",handlerRedirect)

module.exports = route;