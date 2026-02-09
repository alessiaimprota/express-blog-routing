const express = require("express");
const router = express.Router();
const listPosts = require("../data/posts");

router.get("/", function (req, res) {
  res.send("Lista dei post");
});
// show
router.get("/posts/:id", function (req, res) {
  res.send(req.params.id);
});
module.exports = router;
