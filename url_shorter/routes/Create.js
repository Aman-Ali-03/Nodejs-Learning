const express = require("express");
const {handleCreateShortUrl} = require("../controller/Create");

const createroute = express.Router();

createroute.get("/", (req, res) => {
    res.render("Create", { id: null });
});

createroute.post("/",handleCreateShortUrl);

module.exports = createroute;