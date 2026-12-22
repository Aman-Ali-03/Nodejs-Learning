const express = require("express");
const port = 8000;
const app = express();
const users = require("./MOCK_DATA");
const fs = require("fs");

app.use(express.json())
app.use(express.urlencoded({ extended: false }));

// The api that return the html documentation
app.get("/user", (req, res) => {
  const html = `
    <ul>
        ${users.map((user) => `<li>${user.first_name}</li>`).join("")}
    </ul>
    `;
  res.send(html);
});

// For the rest full api that return the json
app.get("/api/user", (req, res) => {
  res.json(users);
});

app.get("/api/user/:id", (req, res) => {
  const id = Number(req.params.id);
  const user = users.find((user) => user.id === id);
  res.send(user);
});

app.post("/api/user", (req, res) => {
  const body = req.body;
  users.push({  id: users.length + 1 ,...body});
  fs.writeFile("MOCK_DATA.json", JSON.stringify(users), (err, data) => {
    return res.json({ Status: "Succesful", user_id: users.length });
  });
});

app.listen(port, () => console.log("Your server has been started...."));