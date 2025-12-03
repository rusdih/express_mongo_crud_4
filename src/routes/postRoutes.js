const express = require("express");
const auth = require("../middleware/auth");
const permit = require("../middleware/permit");

const {
  getPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
} = require("../controllers/postController");

const router = express.Router();

//Penambahan Auth
router.get("/api/posts", getPosts);
router.get("/api/posts/:id", getPostById);
router.post(
  "/api/posts",
  auth,
  permit("author", "editor", "admin"),
  createPost
);
router.put("/api/posts/:id", auth, updatePost);
router.delete("/api/posts/:id", auth, deletePost);

module.exports = router;
