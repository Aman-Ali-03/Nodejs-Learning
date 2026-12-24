const shortid = require("shortid");
const Url = require("../models/url");
const express = require("express");
const path = require("path");
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

async function handleGenerateShorturl(req, res) {
  const body = req.body;
  if (!body.url) return res.status(400).json({ error: "urlRequired" });
  const shortedid = shortid(8);
  await Url.create({
    url: body.url,
    shorturl: shortedid,
    time: [],
  });
  return res.status(200).json({ status: "Created", shorturl: shortedid });
}

async function handlerRedirect(req, res) {
  const shortedid = req.params.shortedid;

  const entry = await Url.findOneAndUpdate(
    {
      shorturl: shortedid,
    },
    {
      $push: {
        History: {
          timestamp: Date.now(),
        },
      },
    },
  );
  if (!entry) {
    return res.status(404).send("Short URL not found");
  }
  return res.redirect(entry.url);
}

async function handleGetAllUsers(req, res) {
  const allusers = await Url.find({});
  // const html = `
  // <ol>
  //     ${allusers.map((user)=> `<li>${user.shorturl}-${user.url}-${user.History.length}</li>`).join("")}
  // </ol>
  // `;
  // res.send(html);
  return res.render("home",{
    urls:allusers,
  });
}

module.exports = {
  handleGenerateShorturl,
  handlerRedirect,
  handleGetAllUsers,
};
