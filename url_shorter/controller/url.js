const Url = require("../models/url");

async function handlerRedirect(req, res) {
  const shortid = req.params.shortid;

  const entry = await Url.findOneAndUpdate(
    {
      shorturl: shortid,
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
    return res.status(404).send("Shorted URL not found");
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
    index:0,
  });
}

module.exports = {
  handlerRedirect,
  handleGetAllUsers,
};
