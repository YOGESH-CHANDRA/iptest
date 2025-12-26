const express = require("express");

const app = express();
app.set("trust proxy", true);
app.get("/", (req, res) => {
  console.log(req.ip);
  res.send("Welcome to the User Management API and IP is " + req.ip);
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
