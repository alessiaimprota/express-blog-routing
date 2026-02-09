const express = require("express");
const router = express.Router();
const listPosts = require("../data/posts");
router.get("/", function (req, res) {
  res.json({ numbers: listPosts.length, listPosts });
});
// show con id
router.get("/:id", function (req, res) {
  const id = parseInt(req.params.id);
  const post = listPosts.find((post) => post.id === id);
  if (!post) {
    res.status(404).json({ error: "Post non trovato" });
  }
  res.json(post);
});

// store
router.post("/", function (req, res) {
  res.send("Nuovo post");
});
// update
router.put("/:id", function (req, res) {
  const id = parseInt(req.params.id);
  const post = listPosts.find((post) => post.id === id);
  if (!post) {
    res.status(404).json({ error: "Post non trovato" });
  }

  res.send(`Modifica post integrale ${id}`);
});
// modify
router.patch("/:id", function (req, res) {
  const id = parseInt(req.params.id);
  const post = listPosts.find((post) => post.id === id);
  if (!post) {
    res.status(404).json({ error: "Post non trovato" });
  }

  res.send(`Modifica post parziale ${id}`);
});
// destroy
router.delete("/:id", function (req, res) {
  const id = parseInt(req.params.id);
  const post = listPosts.find((post) => post.id === id);
  if (!post) {
    res.status(404).json({ error: "Post non trovato" });
  }

  res.send(`Eliminazione post ${id}`);
});
module.exports = router;
