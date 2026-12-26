const shortid = require("shortid");
const Url = require("../models/url");

async function handleCreateShortUrl(req, res) {
  const body = req.body;
  if (!body.url) return res.status(400).json({ error: "urlRequired" });
  const shortedid = shortid.generate();
  await Url.create({
    url: body.url,
    shorturl: shortedid,
    History: [],
  });
  return res.render("home", {
    id: shortedid,
    url:Url,
  });
}

module.exports = {
  handleCreateShortUrl,
};
