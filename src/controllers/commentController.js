const Comment = require("../models/Comment");
const Post = require("../models/Post");

// Create, Update Delete, untuk Get hanya untuk single post

exports.getCommentsByPost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post tidak ditemukan" });

    const comments = await Comment.find({ post: req.params.postId })
      .populate("author", "name")
      .sort({ createdAt: -1 });
    res.json(comments);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.createComment = async (req, res) => {
  try {
    const { postId, body } = req.body;
    if (!postId || !body)
      return res.status(400).json({ message: "postId dan body dibutuhkan" });

    const post = await Post.findById(postId);
    if (!post) return res.status(404).json({ message: "Post tidak ditemukan" });

    const comment = new Comment({
      body,
      author: req.user._id,
      postId: post._id,
    });
    await comment.save();
    await comment.populate("author", "name");
    res.status(201).json(comment);
  } catch (err) {
    res.status(500).json({ message: "Server error <br>" + err });
  }
};

exports.updateComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment)
      return res.status(404).json({ message: "Komentar tidak ditemukan" });

    if (!comment.author.equals(req.user._id) && req.user.role !== "admin") {
      return res.status(403).json({ message: "Forbidden" });
    }

    const { body } = req.body;
    if (body !== undefined) comment.body = body;
    await comment.save();
    await comment.populate("author", "name");
    res.json(comment);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.id);
    if (!comment)
      return res.status(404).json({ message: "Komentar tidak ditemukan" });

    if (!comment.author.equals(req.user._id) && req.user.role !== "admin") {
      return res.status(403).json({ message: "Forbidden" });
    }

    await comment.deleteOne();

    res.json({ message: "Komentar dihapus" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
