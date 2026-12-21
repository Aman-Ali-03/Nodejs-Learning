const http = require("http");
const fs = require("fs");
const url = require('url');

const myserver = http.createServer((req, res) => {
  if (req.url === "/favicon.ico") {
    return res.end();
  }
  const myurl = url.parse(req.url,true);
  console.log(myurl);
  const log = `${Date.now()}: ${req.url} New req Received\n`;
  fs.appendFile("log.txt", log, () => {
    switch (myurl.pathname) {
      case "/":
        res.end("Home Page....");
        break;
      case "/about":
        const name = myurl.query.myname;
        res.end(`Hello ${name}`);
        break;
      default:
        res.end("404 Not Found!");
    }
  });
});

myserver.listen(8000, () => console.log("your server has been start..!"));
