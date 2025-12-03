const express = require("express");
const auth = require("../middleware/auth");
const permit = require("../middleware/permit");

const {
  getCommentsByPost,
  createComment,
  updateComment,
  deleteComment,
} = require("../controllers/commentController");

const router = express.Router();

//Penambahan Auth
router.get("/api/comments-post/:id", getCommentsByPost);
router.post("/api/comments", auth, createComment);
router.put("/api/comments/:id", auth, updateComment);
router.delete("/api/comments/:id", auth, deleteComment);

module.exports = router;
