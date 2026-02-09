const express = require("express");
const app = express();
const port = 3000;
const postList = require("./data/posts");

app.get("/", (req, res) => {
  res.send(postList);
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
