const express = require("express");
const {handlerRedirect,handleGetAllUsers} = require("../controller/url");

const route = express.Router();

route.get("/:shortid",handlerRedirect);

route.get("/",handleGetAllUsers);

module.exports = route;